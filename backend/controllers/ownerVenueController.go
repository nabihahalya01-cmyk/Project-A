package controllers

import (
	"backend/initializers"
	"backend/models"
	"net/http"
	"backend/dto"

	"github.com/gin-gonic/gin"
)

func getOwnerBrand(userID uint) (*models.Brand, error) {

	var owner models.Owner

	if err := initializers.DB.
		Where("user_id = ?", userID).
		First(&owner).Error; err != nil {

		return nil, err
	}

	var brand models.Brand

	if err := initializers.DB.
		Where("owner_id = ?", owner.ID).
		First(&brand).Error; err != nil {

		return nil, err
	}

	return &brand, nil
}

// =====================================================
// GET OWNER VENUES
// =====================================================

func GetOwnerVenues(c *gin.Context) {
	userData, _ := c.Get("user")
	user := userData.(models.User)

	brand, err := getOwnerBrand(user.ID)
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Brand owner tidak ditemukan",
		})
		return
	}

	var venues []models.Venue

	err = initializers.DB.
		Preload("Category").
		Preload("Address").
		Preload("Photos").
		Where("brand_id = ?", brand.ID).
		Order("created_at DESC").
		Find(&venues).Error

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal mengambil venue",
		})
		return
	}

	// === MAPPING DATA KE DTO ===
	var responseData []dto.VenueOwnerResponse

	// Inisialisasi empty slice agar jika kosong return-nya `[]` bukan `null`
	if len(venues) == 0 {
		responseData = []dto.VenueOwnerResponse{}
	}

	for _, v := range venues {
		thumbnail := ""
		if len(v.Photos) > 0 {
			thumbnail = v.Photos[0].Link
		}

		categoryName := v.Category.Name 

		// === MAPPING ADDRESS ===
		city := ""
		District := ""
		province := ""
		if v.Address != nil { // Cek apakah data address ada (tidak nil)
			city = v.Address.City
			District = v.Address.District
			province = v.Address.Province
		}

		responseData = append(responseData, dto.VenueOwnerResponse{
			ID:          v.ID,
			Name:        v.Name,
			Price:       v.Price,
			BookingType: v.BookingType,
			Rating:      v.Rating,
			Category:    categoryName,
			Status:      v.Status,
			Thumbnail:   thumbnail,
			City:        city,    
			District:    District,
			Province:    province,
		})
	}

	// Kirim response menggunakan DTO
	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil venue owner",
		"data":    responseData,
	})
}

// =====================================================
// GET DETAIL VENUE
// =====================================================

func GetOwnerVenueDetail(c *gin.Context) {

	userData, _ := c.Get("user")
	user := userData.(models.User)

	brand, err := getOwnerBrand(user.ID)

	if err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"error": "Brand owner tidak ditemukan",
		})
		return
	}

	id := c.Param("id")

	var venue models.Venue

	err = initializers.DB.
		Preload("Category").
		Preload("Photos").
		Preload("Courts").
		Preload("Facilities").
		Preload("Policies").
		Preload("OperationalTimes").
		Where("id = ?", id).
		Where("brand_id = ?", brand.ID).
		First(&venue).Error

	if err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"error": "Venue tidak ditemukan",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil detail venue",
		"data":    venue,
	})
}

// =====================================================
// CREATE VENUE
// =====================================================

func CreateOwnerVenue(c *gin.Context) {

	userData, _ := c.Get("user")
	user := userData.(models.User)

	brand, err := getOwnerBrand(user.ID)

	if err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"error": "Brand owner tidak ditemukan",
		})
		return
	}

	var body struct {
		CategoryID      uint    `json:"category_id"`
		Name            string  `json:"name"`
		Slug            string  `json:"slug"`
		BookingType     string  `json:"booking_type"`
		PhoneNumber     *string `json:"phone_number"`
		Instagram       *string `json:"instagram"`
		Whatsapp        *string `json:"whatsapp"`
		Description     string  `json:"description"`
		CapacityPeople  int     `json:"capacity_people"`

		Province        string  `json:"province"`
		City            string  `json:"city"`
		District        string  `json:"district"`
		Detail          string  `json:"detail"`
		Latitude        *float64 `json:"latitude"`
		Longitude       *float64 `json:"longitude"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {

		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Data request tidak valid",
		})
		return
	}

	// =========================
	// CREATE ADDRESS
	// =========================

	address := models.Address{
		Province: body.Province,
		City:     body.City,
		District: body.District,
		Detail:   body.Detail,
		Latitude: body.Latitude,
		Longitude: body.Longitude,
	}

	if err := initializers.DB.Create(&address).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal membuat address",
		})
		return
	}

	// =========================
	// CREATE VENUE
	// =========================

	venue := models.Venue{
		BrandID:         brand.ID,
		AddressID:       &address.ID,
		CategoryID:      body.CategoryID,
		Name:            body.Name,
		Slug:            body.Slug,
		BookingType:     body.BookingType,
		PhoneNumber:     body.PhoneNumber,
		Instagram:       body.Instagram,
		Whatsapp:        body.Whatsapp,
		Description:     body.Description,
		CapacityPeople:  body.CapacityPeople,
		Status:          "active",
	}

	if err := initializers.DB.Create(&venue).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal membuat venue",
		})
		return
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Venue berhasil dibuat",
		"data":    venue,
	})
}

// =====================================================
// UPDATE VENUE
// =====================================================

func UpdateOwnerVenue(c *gin.Context) {

	userData, _ := c.Get("user")
	user := userData.(models.User)

	brand, err := getOwnerBrand(user.ID)

	if err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"error": "Brand owner tidak ditemukan",
		})
		return
	}

	id := c.Param("id")

	var venue models.Venue

	err = initializers.DB.
		Where("id = ?", id).
		Where("brand_id = ?", brand.ID).
		First(&venue).Error

	if err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"error": "Venue tidak ditemukan",
		})
		return
	}

	var body struct {
		Name           string  `json:"name"`
		BookingType    string  `json:"booking_type"`
		Description    string  `json:"description"`
		CapacityPeople int     `json:"capacity_people"`
		Status         string  `json:"status"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {

		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Data request tidak valid",
		})
		return
	}

	venue.Name = body.Name
	venue.BookingType = body.BookingType
	venue.Description = body.Description
	venue.CapacityPeople = body.CapacityPeople
	venue.Status = body.Status

	if err := initializers.DB.Save(&venue).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal update venue",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Venue berhasil diupdate",
		"data":    venue,
	})
}

// =====================================================
// DELETE VENUE
// =====================================================

func DeleteOwnerVenue(c *gin.Context) {

	userData, _ := c.Get("user")
	user := userData.(models.User)

	brand, err := getOwnerBrand(user.ID)

	if err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"error": "Brand owner tidak ditemukan",
		})
		return
	}

	id := c.Param("id")

	var venue models.Venue

	err = initializers.DB.
		Where("id = ?", id).
		Where("brand_id = ?", brand.ID).
		First(&venue).Error

	if err != nil {

		c.JSON(http.StatusNotFound, gin.H{
			"error": "Venue tidak ditemukan",
		})
		return
	}

	if err := initializers.DB.Delete(&venue).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal menghapus venue",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Venue berhasil dihapus",
	})
}