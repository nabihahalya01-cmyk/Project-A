package controllers

import (
	"backend/initializers"
	"backend/models"
	"backend/services/payment"
	"errors"
	"fmt"
	"net/http"
	"os"
	"strconv"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
	"gorm.io/gorm/clause" // TAMBAHKAN IMPORT INI UNTUK LOCKING
)

func CreateBooking(c *gin.Context) {
	// =========================
	// GET USER DARI MIDDLEWARE
	// =========================
	userData, exists := c.Get("user")
	if !exists {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "Anda harus login untuk melakukan booking"})
		return
	}
	user := userData.(models.User)

	// =========================
	// VERIFIKASI DATA CUSTOMER
	// =========================
	var customer models.Customer
	if err := initializers.DB.Where("user_id = ?", user.ID).First(&customer).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			c.JSON(http.StatusBadRequest, gin.H{
				"error": "Profil pelanggan tidak ditemukan. Silakan lengkapi data profil Anda terlebih dahulu.",
			})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memverifikasi data pelanggan"})
		return
	}

	// =========================
	// FIX 1: CEK TRANSAKSI PENDING (1 USER 1 TRANSAKSI AKTIF)
	// =========================
	var pendingBooking models.Booking
	errPending := initializers.DB.Where("user_id = ? AND status = ?", customer.UserID, "PENDING").First(&pendingBooking).Error
	
	if errPending == nil {
		// Jika ditemukan, tolak request baru dan kirimkan order_id-nya
		c.JSON(http.StatusForbidden, gin.H{
			"error":      "Anda masih memiliki transaksi yang belum dibayar. Selesaikan atau batalkan terlebih dahulu.",
			"booking_id": pendingBooking.OrderID, // Kirimkan ID agar FE bisa melakukan redirect
		})
		return
	}
	
	var req models.BookingRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Data request tidak valid"})
		return
	}
	if len(req.SelectedSlots) == 0 {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Minimal pilih 1 slot"})
		return
	}

	// =========================
	// GET PAYMENT METHOD
	// =========================
	var paymentMethod models.PaymentMethod
	if err := initializers.DB.Where("code = ?", req.PaymentMethod).First(&paymentMethod).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Metode pembayaran tidak valid"})
		return
	}

	// Persiapan variabel yang akan diisi di dalam transaksi
	var newBooking models.Booking
	var grandTotal float64

	// =========================
	// FIX 2: DATABASE TRANSACTION & LOCKING
	// =========================
	// Kita bungkus pengecekan slot dan pembuatan booking di dalam satu Transaksi (tx).
	errTx := initializers.DB.Transaction(func(tx *gorm.DB) error {

		// 1. LOCK COURT (Mencegah Race Condition)
		// Request dari user lain yang mengarah ke Lapangan ini akan antre (menunggu) sampai transaksi ini selesai.
		var court models.Court
		if err := tx.Clauses(clause.Locking{Strength: "UPDATE"}).First(&court, req.CourtID).Error; err != nil {
			c.JSON(http.StatusNotFound, gin.H{"error": "Lapangan tidak ditemukan"})
			return err
		}

		// 2. KALKULASI HARGA
		slotsCount := float64(len(req.SelectedSlots))
		basePrice := float64(court.Price) * slotsCount
		subTotal := basePrice + paymentMethod.PlatformFee
		var xenditFee float64

		if paymentMethod.FeeType == "FLAT" {
			xenditFee = paymentMethod.FeeAmount
		} else if paymentMethod.FeeType == "PERCENTAGE" {
			totalWithFee := subTotal / (1 - paymentMethod.FeeAmount)
			xenditFee = totalWithFee - subTotal
		}
		grandTotal = subTotal + xenditFee

		// 3. GET EXPIRY
		expiryStr := os.Getenv("BOOKING_EXPIRY_MINUTES")
		expiryMinutes, err := strconv.Atoi(expiryStr)
		if err != nil {
			expiryMinutes = 15
		}
		paymentExpiry := time.Now().Add(time.Duration(expiryMinutes) * time.Minute)

		// 4. PENGECEKAN SLOT WAKTU (Gunakan 'tx', bukan 'initializers.DB')
		var bookingSlots []models.BookingSlot
		layout := "2006-01-02 15:04"

		for _, slot := range req.SelectedSlots {

			startAt, err := time.Parse(
				layout,
				req.SelectedDate+" "+strings.TrimSpace(slot.StartTime),
			)

			if err != nil {
				c.JSON(http.StatusBadRequest, gin.H{
					"error": "Format jam mulai tidak valid",
				})
				return err
			}

			endAt := startAt.Add(time.Hour)

			var existingSlot models.BookingSlot

			err = tx.
				Joins("JOIN bookings ON bookings.id = booking_slots.booking_id").
				Where("booking_slots.court_id = ?", req.CourtID).
				Where("bookings.schedule_date = ?", req.SelectedDate).
				Where("bookings.status IN ?", []string{
					"PENDING",
					"CONFIRMED",
					"COMPLETED",
				}).
				Where("booking_slots.start_time = ?", startAt).
				First(&existingSlot).Error

			if err == nil {

				c.JSON(http.StatusConflict, gin.H{
					"error": "Slot " + slot.StartTime + " sudah dibooking oleh pengguna lain.",
				})

				return errors.New("slot_conflict")
			}

			if err != nil && !errors.Is(err, gorm.ErrRecordNotFound) {

				c.JSON(http.StatusInternalServerError, gin.H{
					"error": "Gagal mengecek slot booking",
				})

				return err
			}

			bookingSlots = append(bookingSlots, models.BookingSlot{
				CourtID:   &req.CourtID,
				StartTime: startAt,
				EndTime:   endAt,
			})
		}
		// 5. CREATE BOOKING DI DALAM TRANSAKSI
		externalID := fmt.Sprintf("BKG-%d", time.Now().UnixNano())
		scheduleDate, _ := time.Parse("2006-01-02", req.SelectedDate)

		paymentType := "VA"
		if req.PaymentMethod == "QRIS" {
			paymentType = "QRIS"
		}

		newBooking = models.Booking{
			OrderID:         externalID,
			BookingCode:     externalID,
			UserID:          &customer.UserID,
			VenueID:         req.VenueID,
			CourtID:         req.CourtID,
			ScheduleDate:    scheduleDate,
			BookingSlots:    bookingSlots,
			BasePrice:       basePrice,
			ServiceFee:      paymentMethod.PlatformFee,
			PaymentFee:      xenditFee,
			TotalAmount:     grandTotal,
			PlatformProfit:  paymentMethod.PlatformFee,
			OwnerNetIncome:  basePrice,
			Status:          "PENDING",
			PaymentType:     paymentType,
			PaymentChannel:  req.PaymentMethod,
			PaymentProvider: "XENDIT",
			PaymentStatus:   "PENDING",
			PaymentExpiry:   paymentExpiry,
		}

		if err := tx.Create(&newBooking).Error; err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan booking ke database"})
			return err
		}

		return nil // Transaksi sukses di-commit, lock dilepas.
	})

	// Jika ada error di dalam blok transaksi (sudah dikirim response JSON-nya), hentikan fungsi
	if errTx != nil {
		return
	}

	// =========================
	// CREATE VIRTUAL ACCOUNT DI LUAR TRANSAKSI
	// =========================
	// Panggilan ke API Eksternal (Xendit) memakan waktu jaringan.
	// Jika ditaruh di dalam transaksi, tabel akan terkunci terlalu lama.
	vaResponse, err := payment.CreateVirtualAccount(
		newBooking.OrderID,
		req.PaymentMethod,
		user.Name,
		grandTotal,
	)

	if err != nil {
		// Jika Xendit gagal, kita hapus / batalkan booking yang tadi sudah terlanjur di-insert
		initializers.DB.Delete(&newBooking)
		fmt.Println("XENDIT VA ERROR:", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Sistem pembayaran sedang gangguan, silakan coba lagi."})
		return
	}

	// Update VA Number
	initializers.DB.Model(&newBooking).Updates(map[string]interface{}{
		"va_number": vaResponse.AccountNumber,
	})

	c.JSON(http.StatusOK, gin.H{
		"message": "Booking berhasil dibuat",
		"data": gin.H{
			"booking_id": newBooking.OrderID,
			"status":     newBooking.Status,
			"amount":     grandTotal,
			"payment": gin.H{
				"type":       "VA",
				"bank_code":  vaResponse.BankCode,
				"va_number":  vaResponse.AccountNumber,
				"expired_at": newBooking.PaymentExpiry,
			},
		},
	})
}