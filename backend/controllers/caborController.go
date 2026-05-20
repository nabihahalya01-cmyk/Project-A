package controllers

import (
	"backend/dto"
	"backend/initializers"
	"backend/models"
	"net/http"

	"github.com/gin-gonic/gin"
)

func GetCabors(c *gin.Context) {

	var cabors []models.Cabor

	err := initializers.DB.
		Preload("Icon").
		Find(&cabors).Error

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal mengambil data cabor",
		})
		return
	}

	var response []dto.CaborResponse

	for _, cabor := range cabors {

		var iconResponse *dto.CaborIconResponse

		if cabor.Icon != nil {
			iconResponse = &dto.CaborIconResponse{
				Key: cabor.Icon.IconKey,
			}
		}

		response = append(response, dto.CaborResponse{
			ID:   cabor.ID,
			Name: cabor.Name,
			Icon: iconResponse,
		})
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil data cabor",
		"data":    response,
	})
}

func CreateCabor(c *gin.Context) {

	var body struct {
		Name   string `json:"name"`
		IconID *uint  `json:"icon_id"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Data tidak valid",
		})
		return
	}

	cabor := models.Cabor{
		Name:   body.Name,
		IconID: body.IconID,
	}

	if err := initializers.DB.Create(&cabor).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal membuat cabor",
		})
		return
	}

	initializers.DB.Preload("Icon").First(&cabor, cabor.ID)

	var iconResponse *dto.CaborIconResponse

	if cabor.Icon != nil {
		iconResponse = &dto.CaborIconResponse{
			Key: cabor.Icon.IconKey,
		}
	}

	response := dto.CaborResponse{
		ID:   cabor.ID,
		Name: cabor.Name,
		Icon: iconResponse,
	}

	c.JSON(http.StatusCreated, gin.H{
		"message": "Cabor berhasil dibuat",
		"data":    response,
	})
}

func UpdateCabor(c *gin.Context) {

	id := c.Param("id")

	var cabor models.Cabor

	if err := initializers.DB.First(&cabor, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Cabor tidak ditemukan",
		})
		return
	}

	var body struct {
		Name   string `json:"name"`
		IconID *uint  `json:"icon_id"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Data tidak valid",
		})
		return
	}

	cabor.Name = body.Name
	cabor.IconID = body.IconID

	if err := initializers.DB.Save(&cabor).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal update cabor",
		})
		return
	}

	initializers.DB.Preload("Icon").First(&cabor, cabor.ID)

	var iconResponse *dto.CaborIconResponse

	if cabor.Icon != nil {
		iconResponse = &dto.CaborIconResponse{
			Key: cabor.Icon.IconKey,
		}
	}

	response := dto.CaborResponse{
		ID:   cabor.ID,
		Name: cabor.Name,
		Icon: iconResponse,
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Cabor berhasil diupdate",
		"data":    response,
	})
}

func DeleteCabor(c *gin.Context) {

	id := c.Param("id")

	var cabor models.Cabor

	if err := initializers.DB.First(&cabor, id).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Cabor tidak ditemukan",
		})
		return
	}

	if err := initializers.DB.Delete(&cabor).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Gagal menghapus cabor",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Cabor berhasil dihapus",
	})
}