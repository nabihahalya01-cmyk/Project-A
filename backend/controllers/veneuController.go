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

// helper logic untuk mencari slot kosong (dipisahkan agar bisa dipakai ulang)
func calculateSlots(venueID uint, courtID uint, targetDate time.Time) []string {
	namaHari := hariIndo[targetDate.Weekday().String()]
	var availableSlots []string

	// 1. Ambil Jam Operasional
	var opTime models.OperationalTime
	if err := initializers.DB.Where("venue_id = ? AND day = ?", venueID, namaHari).First(&opTime).Error; err != nil {
		return availableSlots // Kosong (Tutup)
	}
	if opTime.IsClosed {
		return availableSlots // Kosong (Tutup)
	}

	// 2. Ambil Booking + BookingSlots
	var bookings []models.Booking

	initializers.DB.
		Preload("BookingSlots").
		Where(
			"court_id = ? AND schedule_date = ? AND status IN ?",
			courtID,
			targetDate.Format("2006-01-02"),
			[]string{"PENDING", "PAID", "COMPLETED"},
		).
		Find(&bookings)

	// 3. Kalkulasi Slot
	openHour, _ := time.Parse("15:04", opTime.OpenTime)
	closeHour, _ := time.Parse("15:04", opTime.CloseTime)

	for t := openHour; t.Before(closeHour); t = t.Add(time.Hour) {
		slotStr := t.Format("15:04")
		isBooked := false

		// Cek apakah slotStr ini ada di dalam daftar booking
		for _, b := range bookings {
			for _, bookingSlot := range b.BookingSlots {
				if bookingSlot.StartTime.Format("15:04") == slotStr {
					isBooked = true
					break
				}
			}

			// Jika sudah ketahuan booked di booking yang ini, tidak perlu cek booking orang lain lagi
			if isBooked {
				break
			}
		}

		// 4. (Tambahan) Jika hari yang dicek adalah hari ini, jangan tampilkan jam yang sudah lewat
		if targetDate.Format("2006-01-02") == time.Now().Format("2006-01-02") {
			currentTime := time.Now().Format("15:04")
			if slotStr <= currentTime {
				isBooked = true // Anggap sudah "lewat" / tidak bisa dibooking
			}
		}

		// 5. Jika tidak dibooking dan belum lewat, masukkan ke daftar tersedia
		if !isBooked {
			availableSlots = append(availableSlots, slotStr)
		}
	}

	return availableSlots
}

// GetAvailableSlots mencari jam yang kosong (Dipanggil saat user ganti tanggal/lapangan di Frontend)
func GetAvailableSlots(c *gin.Context) {
	venueID := c.Param("id")
	courtID := c.Query("court_id")
	dateStr := c.Query("date")

	parsedDate, err := time.Parse("2006-01-02", dateStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Format tanggal salah, gunakan YYYY-MM-DD"})
		return
	}

	// Konversi ID ke uint
	var vID, cID uint
	initializers.DB.Model(&models.Venue{}).Select("id").Where("id = ?", venueID).Scan(&vID)
	initializers.DB.Model(&models.Court{}).Select("id").Where("id = ?", courtID).Scan(&cID)

	slots := calculateSlots(vID, cID, parsedDate)

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil slot",
		"data":    slots,
	})
}

// GetVenueDetail merespons dengan data lengkap untuk UI Detail Venue
func GetVenueDetail(c *gin.Context) {
	venueID := c.Param("id")
	var venue models.Venue

	err := initializers.DB.
		Preload("Address").
		Preload("Photos").
		Preload("Facilities").
		Preload("Facilities.Icon").
		Preload("Policies").
		Preload("Policies.Icon").
		Preload("Courts").
		Preload("OperationalTimes").
		Preload("Addons").
		First(&venue, venueID).Error

	if err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{"error": "Venue tidak ditemukan"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Terjadi kesalahan saat mengambil data venue"})
		return
	}

	// ============================================================
	// LOGIKA BARU: Menyuntikkan Default Available Slots (Hari ini)
	// ============================================================
	var defaultSlots []string
	if len(venue.Courts) > 0 {
		// Asumsikan user melihat jadwal hari ini untuk lapangan pertama
		today := time.Now()
		firstCourtID := venue.Courts[0].ID
		defaultSlots = calculateSlots(venue.ID, firstCourtID, today)
	}

	// Buat custom response structure agar bisa menampung defaultSlots
	response := gin.H{
		"ID":           venue.ID,
		"Name":         venue.Name,
		"Price":        venue.Price,
		"Rating":       venue.Rating,
		"Description":  venue.Description,
		"Address":      venue.Address,
		"Photos":       venue.Photos,
		"Facilities":   venue.Facilities,
		"Policies":     venue.Policies,
		"Courts":       venue.Courts,
		"DefaultSlots": defaultSlots, // <--- INI TAMBAHANNYA
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil data venue",
		"data":    response,
	})
}

// GetVenues untuk halaman Home/Katalog
func GetVenues(c *gin.Context) {
	var venues []models.Venue

	err := initializers.DB.
		Preload("Address").
		Preload("Photos").
		Find(&venues).Error

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil daftar venue"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil daftar venue",
		"data":    venues,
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
	caborID := c.Query("cabor_id")
	sort := c.DefaultQuery("sort", "popular")

	// =========================
	// BASE QUERY
	// =========================

	query := initializers.DB.
		Model(&models.Venue{}).
		Preload("Address").
		Preload("Brand").
		Preload("Cabor.Icon").
		Preload("Photos", func(db *gorm.DB) *gorm.DB {
			return db.
				Order("is_primary DESC").
				Order("sort_order ASC")
		}).
		Preload("OperationalTimes").
		Where("status = ?", "active")

	// =========================
	// FILTERS
	// =========================

	if search != "" {

		query = query.Where(`
			LOWER(name) LIKE ?
		`,
			"%"+strings.ToLower(search)+"%",
		)
	}

	if city != "" {

		query = query.Joins(`
			JOIN addresses
			ON addresses.id = venues.address_id
		`).Where(`
			LOWER(addresses.city) = ?
		`,
			strings.ToLower(city),
		)
	}

	if district != "" {

		query = query.Joins(`
			JOIN addresses
			ON addresses.id = venues.address_id
		`).Where(`
			LOWER(addresses.district) = ?
		`,
			strings.ToLower(district),
		)
	}

	if category != "" {

		query = query.Where(
			"category = ?",
			category,
		)
	}

	if caborID != "" {

		query = query.Where(
			"cabor_id = ?",
			caborID,
		)
	}

	// =========================
	// SORTING
	// =========================

	switch sort {

	case "rating":
		query = query.Order("rating DESC")

	case "lowest_price":
		query = query.Order("price ASC")

	case "highest_price":
		query = query.Order("price DESC")

	case "newest":
		query = query.Order("created_at DESC")

	default:
		query = query.
			Order("is_featured DESC").
			Order("popular_score DESC").
			Order("rating DESC")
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

		response = append(response, dto.VenueCardResponse{
			ID:            venue.ID,
			Slug:          venue.Slug,
			Name:          venue.Name,
			Thumbnail:     thumbnail,
			Rating:        venue.Rating,
			StartingPrice: venue.Price,
			PriceUnit:     venue.Category,
			City:          venue.Address.City,
			District:      venue.Address.District,
			CapacityPeople: venue.CapacityPeople,
			IsAvailable:   true,
			OpenTime:      openTime,
			CloseTime:     closeTime,
			Category:      venue.Category,

			Cabor: dto.CaborMiniResponse{
				ID:   venue.Cabor.ID,
				Name: venue.Cabor.Name,
			},

			Brand: dto.BrandMiniResponse{
				ID:   venue.Brand.ID,
				Name: venue.Brand.Name,
				Logo: venue.Brand.Logo,
			},
		})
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
		Preload("Address").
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

		response = append(response, dto.PopularVenueResponse{
			ID:       venue.ID,
			Name:     venue.Name,
			Price:    venue.Price,
			Rating:   venue.Rating,
			Category: venue.Category,
			City:     venue.Address.City,
			District: venue.Address.District,
			Photo:    photo,
			Slug:     venue.Slug,
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil venue populer",
		"data":    response,
	})
}