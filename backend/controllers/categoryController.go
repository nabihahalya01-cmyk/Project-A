package controllers

import (
	"backend/dto"
	"backend/initializers"
	"backend/models"
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/gosimple/slug"
)

func mapCategoryResponse(category models.Category) dto.CategoryResponse {

	var iconResponse *dto.CategoryIconResponse

	if category.Icon != nil {
		iconResponse = &dto.CategoryIconResponse{
			Key: category.Icon.IconKey,
		}
	}

	return dto.CategoryResponse{
		ID:   category.ID,
		Name: category.Name,
		Slug: category.Slug,

		TypeCategory: dto.TypeCategoryResponse{
			ID:   category.TypeCategory.ID,
			Name: category.TypeCategory.Name,
			Slug: category.TypeCategory.Slug,
		},

		Icon: iconResponse,
	}
}

func GetCategories(c *gin.Context) {

	var categories []models.Category

	err := initializers.DB.
		Preload("Icon").
		Preload("TypeCategory").
		Find(&categories).Error

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal mengambil data kategori",
		})
		return
	}

	var response []dto.CategoryResponse

	for _, category := range categories {
		response = append(response, mapCategoryResponse(category))
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil data kategori",
		"data":    response,
	})
}

func GetTypeCategories(c *gin.Context) {
	var typeCategories []models.TypeCategory

	if err := initializers.DB.
		Find(&typeCategories).Error; err != nil {

		c.JSON(http.StatusInternalServerError, gin.H{
			"message": "Gagal mengambil data tipe kategori",
		})
		return
	}

	var response []dto.TypeCategoryResponse

	for _, typeCategory := range typeCategories {
		response = append(response, dto.TypeCategoryResponse{
			ID:   typeCategory.ID,
			Name: typeCategory.Name,
			Slug: typeCategory.Slug,
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"data":    response,
		"message": "Berhasil mengambil data tipe kategori",
	})
}

func CreateCategory(c *gin.Context) {

	var body struct {
		Name           string `json:"name"`
		TypeCategoryID uint   `json:"type_category_id"`
		IconID         *uint  `json:"icon_id"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Data tidak valid",
		})
		return
	}

	category := models.Category{
		Name:           body.Name,
		Slug:           slug.Make(body.Name),
		TypeCategoryID: body.TypeCategoryID,
		IconID:         body.IconID,
	}

	if err := initializers.DB.Create(&category).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal membuat kategori",
		})
		return
	}

	initializers.DB.
		Preload("Icon").
		Preload("TypeCategory").
		First(&category, category.ID)

	c.JSON(http.StatusCreated, gin.H{
		"message": "Kategori berhasil dibuat",
		"data":    mapCategoryResponse(category),
	})
}

func UpdateCategory(c *gin.Context) {

	id := c.Param("id")

	var category models.Category

	if err := initializers.DB.First(&category, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Kategori tidak ditemukan",
		})
		return
	}

	var body struct {
		Name           string `json:"name"`
		TypeCategoryID uint   `json:"type_category_id"`
		IconID         *uint  `json:"icon_id"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Data tidak valid",
		})
		return
	}

	category.Name = body.Name
	category.Slug = slug.Make(body.Name)
	category.TypeCategoryID = body.TypeCategoryID
	category.IconID = body.IconID

	if err := initializers.DB.Save(&category).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal update kategori",
		})
		return
	}

	initializers.DB.
		Preload("Icon").
		Preload("TypeCategory").
		First(&category, category.ID)

	c.JSON(http.StatusOK, gin.H{
		"message": "Kategori berhasil diupdate",
		"data":    mapCategoryResponse(category),
	})
}

func DeleteCategory(c *gin.Context) {

	id := c.Param("id")

	var category models.Category

	if err := initializers.DB.First(&category, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Kategori tidak ditemukan",
		})
		return
	}

	if err := initializers.DB.Delete(&category).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal menghapus kategori",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Kategori berhasil dihapus",
	})
}