package controllers

import (
	"backend/initializers"
	"backend/models"
	"backend/dto"
	"net/http"
	"math"
	"strconv"
	"strings"
	"time"
	"fmt"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

var hariIndo = map[string]string{
	"Sunday":    "Minggu",
	"Monday":    "Senin",
	"Tuesday":   "Selasa",
	"Wednesday": "Rabu",
	"Thursday":  "Kamis",
	"Friday":    "Jumat",
	"Saturday":  "Sabtu",
}

// helper logic untuk mencari slot kosong
func calculateSlots(venueID uint, court models.Court, targetDate time.Time) []string {
	var availableSlots []string

	// Ambil hari sebagai int (0 = Sunday, 1 = Monday, dst)
	dayOfWeek := int(targetDate.Weekday())

	// 1. Ambil Jam Operasional
	var opTime models.OperationalTime
	opQuery := initializers.DB.Where("day_of_week = ?", dayOfWeek)

	// Cek apakah court ini bagian dari SharedCourt
	if court.SharedCourtID != nil {
		err := opQuery.Where("shared_court_id = ?", court.SharedCourtID).First(&opTime).Error
		if err != nil {
			// Fallback: Jika SharedCourt tidak punya jam spesifik, ambil dari Venue
			err = initializers.DB.Where("day_of_week = ? AND venue_id = ?", dayOfWeek, venueID).First(&opTime).Error
			if err != nil {
				return availableSlots // Tidak ada jam operasional (Tutup)
			}
		}
	} else {
		// Jika bukan SharedCourt, langsung ambil dari Venue
		err := opQuery.Where("venue_id = ?", venueID).First(&opTime).Error
		if err != nil {
			return availableSlots // Tidak ada jam operasional (Tutup)
		}
	}

	if opTime.IsClosed {
		return availableSlots
	}

	// 2. Ambil Booking
	var bookings []models.Booking // Pastikan model Booking sudah sesuai
	initializers.DB.
		Preload("BookingSlots").
		Where(
			"court_id = ? AND schedule_date = ? AND status IN ?",
			court.ID,
			targetDate.Format("2006-01-02"),
			[]string{"PENDING", "PAID", "COMPLETED"},
		).
		Find(&bookings)

	// 3. Kalkulasi slot
	openHour, err := time.Parse("15:04", opTime.OpenTime)
	if err != nil {
		fmt.Println("open parse error", err)
		return availableSlots
	}

	closeHour, err := time.Parse("15:04", opTime.CloseTime)
	if err != nil {
		fmt.Println("close parse error", err)
		return availableSlots
	}

	// Atur Zona Waktu Server (Sangat Penting untuk Production)
	loc, _ := time.LoadLocation("Asia/Jakarta") // Set ke WIB
	now := time.Now().In(loc)

	for t := openHour; t.Before(closeHour); t = t.Add(time.Hour) {
		slotStr := t.Format("15:04")
		isBooked := false

		for _, b := range bookings {
			for _, bookingSlot := range b.BookingSlots {
				if bookingSlot.StartTime.Format("15:04") == slotStr {
					isBooked = true
					break
				}
			}
			if isBooked {
				break
			}
		}

		// Jika tanggal yang dicek adalah hari ini, hilangkan jam yang sudah lewat
		if targetDate.Format("2006-01-02") == now.Format("2006-01-02") {
			currentTime := now.Format("15:04")
			if slotStr <= currentTime {
				isBooked = true
			}
		}

		// Jika target date di masa lalu, blokir semua slot
		// (Opsional, tapi bagus untuk mencegah bug user memilih tanggal kemarin)
		if targetDate.Before(time.Date(now.Year(), now.Month(), now.Day(), 0, 0, 0, 0, loc)) {
			isBooked = true
		}

		if !isBooked {
			availableSlots = append(availableSlots, slotStr)
		}
	}

	// Jika kosong kembalikan array kosong (bukan null)
	if availableSlots == nil {
		availableSlots = []string{}
	}

	return availableSlots
}

// GetAvailableSlots mencari jam yang kosong
func GetAvailableSlots(c *gin.Context) {
	slug := c.Param("slug")
	courtID := c.Query("court_id")
	dateStr := c.Query("date")

	parsedDate, err := time.Parse("2006-01-02", dateStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Format tanggal salah, gunakan YYYY-MM-DD",
		})
		return
	}

	// 1. Cari venue dari slug
	var venue models.Venue
	err = initializers.DB.
		Select("id").
		Where("slug = ?", slug).
		First(&venue).Error

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Venue tidak ditemukan",
		})
		return
	}

	// 2. Cari court DAN PASTIKAN court ini milik venue yang dicari
	var court models.Court
	err = initializers.DB.
		Where("id = ? AND venue_id = ?", courtID, venue.ID).
		First(&court).Error

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Court tidak ditemukan atau bukan bagian dari venue ini",
		})
		return
	}

	// 3. Panggil Helper dengan mengirimkan Struct Court utuh (BUKAN court.ID)
	slots := calculateSlots(
		venue.ID,
		court, // <-- PERBAIKAN: Kirim 'court' utuh, bukan 'court.ID'
		parsedDate,
	)

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil slot",
		"data":    slots,
	})
}

// GetVenueDetail merespons dengan data lengkap untuk UI Detail Venue
func GetVenueDetail(c *gin.Context) {

	slug := c.Param("slug")

	var venue models.Venue

	err := initializers.DB.
		Preload("Address").       // PERBAIKAN: Preload Address untuk Normal Venue
		Preload("Brand").         // PERBAIKAN: Preload Brand untuk Normal Venue
		Preload("Field.Address"). // Untuk Shared Venue
		Preload("Field.Brand").   // Untuk Shared Venue
		Preload("Category").
		Preload("Category.Icon").
		Preload("Photos", func(db *gorm.DB) *gorm.DB {
			return db.
				Order("is_primary DESC").
				Order("sort_order ASC")
		}).
		Preload("Facilities.Icon").
		Preload("Policies.Icon").
		Preload("Courts").
		Preload("OperationalTimes").
		Preload("VenueAddons").
		Where("slug = ?", slug).
		Where("status = ?", "active").
		Take(&venue).Error

	if err != nil {

		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{
				"error": "Venue tidak ditemukan",
			})
			return
		}

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal mengambil detail venue",
		})
		return
	}

	// =========================
	// Thumbnail
	// =========================

	thumbnail := ""

	if len(venue.Photos) > 0 {
		thumbnail = venue.Photos[0].Link
	}

	// =========================
	// Photos
	// =========================

	var photos []dto.VenuePhotoResponse

	for _, photo := range venue.Photos {

		photos = append(photos, dto.VenuePhotoResponse{
			ID:        photo.ID,
			Link:      photo.Link,
			IsPrimary: photo.IsPrimary,
			SortOrder: photo.SortOrder,
		})
	}

	// =========================
	// Facilities
	// =========================

	var facilities []dto.FacilityResponse

	for _, facility := range venue.Facilities {

		icon := ""

		if facility.Icon.WebName != nil {
			icon = *facility.Icon.WebName
		}

		facilities = append(facilities, dto.FacilityResponse{
			ID:   facility.ID,
			Name: facility.Name,
			Icon: icon,
		})
	}

	// =========================
	// Policies
	// =========================

	var policies []dto.PolicyResponse

	for _, policy := range venue.Policies {

		icon := ""

		if policy.Icon.WebName != nil {
			icon = *policy.Icon.WebName
		}

		policies = append(policies, dto.PolicyResponse{
			ID:   policy.ID,
			Name: policy.Title,
			Icon: icon,
		})
	}

	// =========================
	// Courts
	// =========================

	var courts []dto.CourtDetailResponse

	for _, court := range venue.Courts {

		availableSlots := calculateSlots(
			venue.ID,
			court,
			time.Now(),
		)

		courts = append(courts, dto.CourtDetailResponse{
			ID:             court.ID,
			Name:           court.Name,
			Price:          court.Price,
			AvailableSlots: availableSlots,
		})
	}

	// =========================
	// Operational Times
	// =========================

	days := map[int]string{
		0: "Minggu",
		1: "Senin",
		2: "Selasa",
		3: "Rabu",
		4: "Kamis",
		5: "Jumat",
		6: "Sabtu",
	}

	var operationalTimes []dto.OperationalTimeResponse

	for _, op := range venue.OperationalTimes {

		operationalTimes = append(operationalTimes, dto.OperationalTimeResponse{
			Day:       days[op.DayOfWeek],
			OpenTime:  op.OpenTime,
			CloseTime: op.CloseTime,
			IsClosed:  op.IsClosed,
		})
	}

	// =========================
	// Addons
	// =========================

	var addons []dto.VenueAddonResponse

	for _, addon := range venue.VenueAddons {

		addons = append(addons, dto.VenueAddonResponse{
			ID:    addon.ID,
			Name:  addon.Name,
			Price: addon.Price,
		})
	}

	// =========================
	// Address & Brand (SAFE CHECK)
	// =========================

	address := dto.VenueAddressResponse{}
	var activeBrand *models.Brand // Pointer untuk menyimpan brand yang aktif

	// Cek apakah ini Shared Venue (punya Field)
	if venue.Field != nil {
		// Set Brand dari Field
		activeBrand = &venue.Field.Brand

		// Set Address dari Field
		latitude := 0.0
		longitude := 0.0

		if venue.Field.Address.Latitude != nil {
			latitude = *venue.Field.Address.Latitude
		}

		if venue.Field.Address.Longitude != nil {
			longitude = *venue.Field.Address.Longitude
		}

		address = dto.VenueAddressResponse{
			Province:  venue.Field.Address.Province,
			City:      venue.Field.Address.City,
			District:  venue.Field.Address.District,
			Address:   venue.Field.Address.Detail,
			Latitude:  latitude,
			Longitude: longitude,
		}
	} else {
		// Jika ini Normal Venue (tidak punya Field)
		// Set Brand dari Venue
		activeBrand = &venue.Brand

		// Set Address dari Venue
		if venue.Address != nil {
			latitude := 0.0
			longitude := 0.0

			if venue.Address.Latitude != nil {
				latitude = *venue.Address.Latitude
			}

			if venue.Address.Longitude != nil {
				longitude = *venue.Address.Longitude
			}

			address = dto.VenueAddressResponse{
				Province:  venue.Address.Province,
				City:      venue.Address.City,
				District:  venue.Address.District,
				Address:   venue.Address.Detail,
				Latitude:  latitude,
				Longitude: longitude,
			}
		}
	}

	// =========================
	// Brand Logo Mapping
	// =========================

	brandLogo := ""
	var brandID uint
	var brandName string

	if activeBrand != nil {
		brandID = activeBrand.ID
		brandName = activeBrand.Name
		if activeBrand.Logo != nil {
			brandLogo = *activeBrand.Logo
		}
	}

	// =========================
	// Response
	// =========================

	response := dto.VenueDetailResponse{
		ID:               venue.ID,
		Slug:             venue.Slug,
		Name:             venue.Name,
		Description:      venue.Description,
		Rating:           venue.Rating,
		StartingPrice:    venue.Price,
		BookingType:      venue.BookingType,
		CapacityPeople:   venue.CapacityPeople,
		Status:           venue.Status,
		Thumbnail:        thumbnail,
		Photos:           photos,
		Facilities:       facilities,
		Policies:         policies,
		Courts:           courts,
		OperationalTimes: operationalTimes,
		Addons:           addons,
		Address:          address,

		Category: dto.CategoryMiniResponse{
			ID:   venue.Category.ID,
			Name: venue.Category.Name,
		},

		Brand: dto.BrandMiniResponse{
			ID:   brandID,
			Name: brandName,
			Logo: brandLogo,
		},
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil detail venue",
		"data":    response,
	})
}


func GetVenueListings(c *gin.Context) {

	var venues []models.Venue
	// =========================
	// QUERY PARAMS
	// =========================
	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "10"))

	if page < 1 {
		page = 1
	}

	if limit < 1 {
		limit = 10
	}

	offset := (page - 1) * limit

	search := c.Query("search")
	city := c.Query("city")
	district := c.Query("district")
	category := c.Query("category")
	categoryID := c.Query("category_id")
	sort := c.DefaultQuery("sort", "popular")

	// =========================
	// BASE QUERY
	// =========================

	query := initializers.DB.
		Model(&models.Venue{}).
		Preload("Address").       // Untuk Normal Venue
		Preload("Field").         // Tambahan: Untuk Shared Venue
		Preload("Field.Address"). // Tambahan: Preload Address di dalam Field
		Preload("Brand").
		Preload("Category.Icon").
		Preload("Photos", func(db *gorm.DB) *gorm.DB {
			return db.
				Order("is_primary DESC").
				Order("sort_order ASC")
		}).
		Preload("OperationalTimes").
		Where("venues.status = ?", "active")

	// =========================
	// FILTERS
	// =========================

	if search != "" {
		query = query.Where(`
			LOWER(venues.name) LIKE ?
		`,
			"%"+strings.ToLower(search)+"%",
		)
	}

	// Flag untuk mencegah duplikasi Raw JOIN jika city & district diisi bersamaan
	addressJoined := false

	if city != "" {
		if !addressJoined {
			// PERBAIKAN JOIN: Ambil address_id dari venues ATAU fields menggunakan COALESCE
			query = query.
				Joins("LEFT JOIN fields ON fields.id = venues.field_id").
				Joins("JOIN addresses ON addresses.id = COALESCE(venues.address_id, fields.address_id)")
			addressJoined = true
		}
		query = query.Where("LOWER(addresses.city) = ?", strings.ToLower(city))
	}

	if district != "" {
		if !addressJoined {
			// PERBAIKAN JOIN: Ambil address_id dari venues ATAU fields menggunakan COALESCE
			query = query.
				Joins("LEFT JOIN fields ON fields.id = venues.field_id").
				Joins("JOIN addresses ON addresses.id = COALESCE(venues.address_id, fields.address_id)")
			addressJoined = true
		}
		query = query.Where("LOWER(addresses.district) = ?", strings.ToLower(district))
	}

	if category != "" {
		query = query.Where("category = ?", category)
	}

	if categoryID != "" {
		query = query.Where("venues.category_id = ?", categoryID)
	}

	// =========================
	// SORTING
	// =========================

	switch sort {
	case "rating":
		query = query.Order("venues.rating DESC")
	case "lowest_price":
		query = query.Order("venues.price ASC")
	case "highest_price":
		query = query.Order("venues.price DESC")
	case "newest":
		query = query.Order("venues.created_at DESC")
	default:
		query = query.
			Order("venues.is_featured DESC").
			Order("venues.popular_score DESC").
			Order("venues.rating DESC")
	}

	// =========================
	// TOTAL DATA
	// =========================

	var total int64
	query.Count(&total)

	// =========================
	// EXECUTE QUERY
	// =========================

	err := query.
		Limit(limit).
		Offset(offset).
		Find(&venues).Error

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal mengambil venue",
		})
		return
	}

	// =========================
	// MAPPING DTO
	// =========================

	var response []dto.VenueCardResponse

	for _, venue := range venues {

		thumbnail := ""
		if len(venue.Photos) > 0 {
			thumbnail = venue.Photos[0].Link
		}

		openTime := ""
		closeTime := ""
		if len(venue.OperationalTimes) > 0 {
			openTime = venue.OperationalTimes[0].OpenTime
			closeTime = venue.OperationalTimes[0].CloseTime
		}

		brandLogo := ""
		if venue.Brand.Logo != nil {
			brandLogo = *venue.Brand.Logo
		}

		// PERBAIKAN: Safe check untuk Normal & Shared Venue
		cityName := ""
		districtName := ""

		// 1. Prioritaskan cek Shared Venue (Address ada di dalam Field)
		if venue.Field != nil {
			cityName = venue.Field.Address.City
			districtName = venue.Field.Address.District
		} else if venue.Address != nil {
			// 2. Jika bukan Shared, ambil dari Normal Venue (Address langsung di Venue)
			cityName = venue.Address.City
			districtName = venue.Address.District
		}

		response = append(response, dto.VenueCardResponse{
			ID:             venue.ID,
			Slug:           venue.Slug,
			Name:           venue.Name,
			Thumbnail:      thumbnail,
			Rating:         venue.Rating,
			StartingPrice:  venue.Price,
			PriceUnit:      venue.BookingType,
			City:           cityName,     // Nilai sudah di-handle dengan aman
			District:       districtName, // Nilai sudah di-handle dengan aman
			CapacityPeople: venue.CapacityPeople,
			IsAvailable:    true,
			OpenTime:       openTime,
			CloseTime:      closeTime,

			Category: dto.CategoryMiniResponse{
				ID:   venue.Category.ID,
				Name: venue.Category.Name,
			},

			Brand: dto.BrandMiniResponse{
				ID:   venue.Brand.ID,
				Name: venue.Brand.Name,
				Logo: brandLogo,
			},
		})
	}

	if response == nil {
		response = []dto.VenueCardResponse{}
	}

	// =========================
	// RESPONSE
	// =========================
	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil venue",
		"data":    response,
		"meta": gin.H{
			"page":      page,
			"limit":     limit,
			"total":     total,
			"last_page": int(math.Ceil(float64(total) / float64(limit))),
		},
	})
}

func GetPopularVenues(c *gin.Context) {

	var venues []models.Venue

	err := initializers.DB.
		Preload("Category").
		Preload("Address").
		Preload("Field").
		Preload("Field.Address").
		Preload("Photos", func(db *gorm.DB) *gorm.DB {
			return db.
				Order("is_primary DESC").
				Order("sort_order ASC")
		}).
		Where("status = ?", "active").
		Order("is_featured DESC").
		Order("popular_score DESC").
		Order("rating DESC").
		Limit(10).
		Find(&venues).Error

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal mengambil venue populer",
		})
		return
	}

	var response []dto.PopularVenueResponse

	for _, venue := range venues {

		photo := ""

		if len(venue.Photos) > 0 {
			photo = venue.Photos[0].Link
		}

		// =====================================================
		// SUPPORT NORMAL & SHARED VENUE
		// =====================================================

		city := ""
		district := ""

		// SHARED VENUE
		if venue.Field != nil {

			city = venue.Field.Address.City
			district = venue.Field.Address.District

		} else if venue.Address != nil {
			// NORMAL VENUE

			city = venue.Address.City
			district = venue.Address.District
		}

		response = append(response, dto.PopularVenueResponse{
			ID:           venue.ID,
			Name:         venue.Name,
			Price:        venue.Price,
			Rating:       venue.Rating,
			BookingType:  venue.BookingType,
			City:         city,
			District:     district,
			Photo:        photo,
			Slug:         venue.Slug,
			Category: dto.CategoryMiniResponse{
				ID:   venue.Category.ID,
				Name: venue.Category.Name,
			},
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil venue populer",
		"data":    response,
	})
}