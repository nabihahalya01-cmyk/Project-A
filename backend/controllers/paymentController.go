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


func GetBookingPayment(c *gin.Context) {
	bookingID := c.Param("bookingId")
	var booking models.Booking

	err := initializers.DB.
		Where("order_id = ?", bookingID).
		First(&booking).Error

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"error": "Booking tidak ditemukan",
		})

		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil pembayaran",
		"data": gin.H{
			"booking_id": booking.OrderID,
			"booking_status": booking.Status,
			"payment_status": booking.PaymentStatus,
			"amount": booking.TotalAmount,
			"payment": gin.H{
				"provider": booking.PaymentProvider,
				"channel": booking.PaymentChannel,
				"va_number": booking.VANumber,
				"qr_string": booking.QRString,
				"checkout_url": booking.CheckoutURL,
				"expired_at": booking.PaymentExpiry,
			},
		},
	})
}