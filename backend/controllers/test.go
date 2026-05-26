package controllers

import (
	"backend/services"
	"net/http"

	"github.com/gin-gonic/gin"
)

func UploadTest(c *gin.Context) {

	fileHeader, err := c.FormFile("image")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "image required",
		})
		return
	}

	cloudinaryService, err := services.NewCloudinaryService()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": err.Error(),
		})
		return
	}

	url, publicID, err := cloudinaryService.UploadImage(
		fileHeader,
		"venues",
	)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message":   "upload success",
		"url":       url,
		"public_id": publicID,
	})
}