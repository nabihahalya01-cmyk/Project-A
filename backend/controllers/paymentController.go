package controllers

import (
	"net/http"

	"backend/initializers" // Sesuaikan dengan path project kamu
	"backend/models"

	"github.com/gin-gonic/gin"
)

// GetActivePaymentMethods mengambil semua metode pembayaran yang aktif
func GetActivePaymentMethods(c *gin.Context) {
	var paymentMethods []models.PaymentMethod

	// Query ke database: Ambil semua data di mana is_active = true
	// Menggunakan Find() karena kita mengharapkan balasan berupa array/slice
	if err := initializers.DB.Where("is_active = ?", true).Find(&paymentMethods).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"status":  "error",
			"message": "Gagal mengambil daftar metode pembayaran",
		})
		return
	}

	// Kembalikan respons sukses beserta datanya
	c.JSON(http.StatusOK, gin.H{
		"status": "success",
		"data":   paymentMethods,
	})
}