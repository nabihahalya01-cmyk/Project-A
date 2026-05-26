package controllers

import (
	"backend/initializers"
	"backend/models"
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
	"strings" // TAMBAHAN IMPORT: Digunakan untuk pengecekan string error
	"time"

	"github.com/gin-gonic/gin"
)

func CreateBooking(c *gin.Context) {
	var req models.BookingRequest

	// 1. Tangkap data dari Frontend
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Data request tidak valid"})
		return
	}

	// 2. Ambil harga Lapangan dari DB
	var court models.Court
	if err := initializers.DB.First(&court, req.CourtID).Error; err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Lapangan tidak ditemukan"})
		return
	}

	// 3. Ambil data Metode Pembayaran dari DB (untuk hitung Fee)
	var paymentMethod models.PaymentMethod
	if err := initializers.DB.Where("code = ?", req.PaymentMethod).First(&paymentMethod).Error; err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Metode pembayaran tidak valid"})
		return
	}

	// 4. Kalkulasi Harga Final
	slotsCount := float64(len(req.SelectedSlots))
	basePrice := float64(court.Price) * slotsCount
	subTotal := basePrice + paymentMethod.PlatformFee

	var xenditFee float64
	if paymentMethod.FeeType == "FLAT" {
		xenditFee = paymentMethod.FeeAmount
	} else if paymentMethod.FeeType == "PERCENTAGE" {
		// Gross-up rumus persentase
		totalWithFee := subTotal / (1 - paymentMethod.FeeAmount)
		xenditFee = totalWithFee - subTotal
	}

	grandTotal := subTotal + xenditFee
	var bookingSlots []models.BookingSlot

	layout := "2006-01-02 15:04"

	for _, slot := range req.SelectedSlots {

		parts := strings.Split(slot, "-")

		if len(parts) != 2 {
			c.JSON(http.StatusBadRequest, gin.H{
				"error": "Format slot tidak valid",
			})
			return
		}

		startAt, err := time.Parse(
			layout,
			req.SelectedDate+" "+strings.TrimSpace(parts[0]),
		)

		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{
				"error": "Format jam mulai tidak valid",
			})
			return
		}

		endAt, err := time.Parse(
			layout,
			req.SelectedDate+" "+strings.TrimSpace(parts[1]),
		)

		if err != nil {
			c.JSON(http.StatusBadRequest, gin.H{
				"error": "Format jam selesai tidak valid",
			})
			return
		}

		bookingSlots = append(bookingSlots, models.BookingSlot{
			StartTime: startAt,
			EndTime:   endAt,
		})
	}

	// 5. Simpan ke Database dengan status PENDING
	externalID := fmt.Sprintf("BKG-%d", time.Now().Unix()) // Generate ID Unik

	// PERBAIKAN: Penyesuaian dengan model Booking yang baru
	newBooking := models.Booking{
		OrderID:        externalID, // Diubah dari ExternalID
		UserID:         1,          // SEMENTARA: Hardcode User ID 1 karena belum ada sistem Login JWT
		VenueID:        req.VenueID,
		CourtID:        req.CourtID,
		ScheduleDate:   req.SelectedDate, // Diubah dari BookingDate
		BookingSlots:   bookingSlots,
		BasePrice:      basePrice,                 // Harga murni lapangan
		ServiceFee:     paymentMethod.PlatformFee, // Biaya platform
		XenditFee:      xenditFee,                 // Potongan gateway
		TotalAmount:    grandTotal,                // Total bayar user
		PlatformProfit: paymentMethod.PlatformFee, // Keuntungan aplikasi
		OwnerNetIncome: basePrice,                 // Uang yang masuk ke pemilik lapangan
		PaymentMethod:  req.PaymentMethod,
		Status:         "PENDING",
		PaymentExpiry:  time.Now().Add(15 * time.Minute), // Expired 15 menit
	}

	if err := initializers.DB.Create(&newBooking).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menyimpan data pesanan ke database"})
		return
	}

	// ==========================================
	// 6. TEMBAK API XENDIT UNTUK BUAT TAGIHAN
	// ==========================================

	// Siapkan data untuk dikirim ke Xendit
	xenditPayload := map[string]interface{}{
		"external_id":      externalID,
		"amount":           grandTotal,
		"description":      fmt.Sprintf("Sewa %s untuk %d Jam", court.Name, int(slotsCount)),
		"invoice_duration": 900,                         // Kadaluarsa dalam 15 menit (900 detik)
		"payment_methods":  []string{req.PaymentMethod}, // Kunci hanya untuk metode yang dipilih user
	}

	payloadBytes, _ := json.Marshal(xenditPayload)
	reqXendit, _ := http.NewRequest("POST", "https://api.xendit.co/v2/invoices", bytes.NewBuffer(payloadBytes))

	// Setup Headers & API Key
	apiKey := os.Getenv("XENDIT_SECRET_KEY")
	auth := base64.StdEncoding.EncodeToString([]byte(apiKey + ":"))

	reqXendit.Header.Add("Authorization", "Basic "+auth)
	reqXendit.Header.Add("Content-Type", "application/json")

	// Eksekusi Request ke Xendit
	client := &http.Client{}
	resp, err := client.Do(reqXendit)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal menghubungi API Xendit"})
		return
	}
	defer resp.Body.Close()

	// ---------------------------------------------------------------------
	// PERBAIKAN: PENDEKATAN REAKTIF (REACTIVE ERROR HANDLING XENDIT)
	// ---------------------------------------------------------------------
	if resp.StatusCode != 200 {
		var errResp map[string]interface{}
		json.NewDecoder(resp.Body).Decode(&errResp)

		// Gabungkan error_code dan message dari Xendit untuk bahan pengecekan
		errCode := fmt.Sprintf("%v", errResp["error_code"])
		errMsg := fmt.Sprintf("%v", errResp["message"])
		fullErrorStr := strings.ToUpper(errCode + " " + errMsg)

		// Cek apakah transakasi ditolak karena gangguan channel/bank dari pusat
		if strings.Contains(fullErrorStr, "CHANNEL_UNAVAILABLE") ||
			strings.Contains(fullErrorStr, "MAINTENANCE") ||
			strings.Contains(fullErrorStr, "UNAVAILABLE") {

			// 1. Matikan otomatis metode pembayaran ini di database (is_active = false)
			initializers.DB.Model(&models.PaymentMethod{}).
				Where("code = ?", req.PaymentMethod).
				Update("is_active", false)

			// 2. Beri tahu frontend dengan response khusus agar me-refresh pilihan metode bayar
			c.JSON(http.StatusServiceUnavailable, gin.H{
				"status":  "error",
				"message": "Maaf, layanan " + req.PaymentMethod + " sedang mengalami gangguan dari pusat. Silakan pilih metode pembayaran lain.",
				"action":  "REFRESH_PAYMENT_METHODS",
			})
			return
		}

		// Jika error Xendit bersifat umum (selain karena channel down)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat tagihan di Xendit"})
		return
	}
	// ---------------------------------------------------------------------

	// 7. Ambil Balasan (Invoice URL) dari Xendit
	var xenditResponse map[string]interface{}
	json.NewDecoder(resp.Body).Decode(&xenditResponse)

	invoiceURL := xenditResponse["invoice_url"].(string)

	// PERBAIKAN: Update nama kolom URL di DB menjadi payment_url sesuai model
	initializers.DB.Model(&newBooking).Update("payment_url", invoiceURL)

	// 8. Kirim URL ini kembali ke Next.js
	c.JSON(http.StatusOK, gin.H{
		"message":     "Pemesanan berhasil dibuat",
		"booking_id":  newBooking.OrderID, // Diubah dari ExternalID
		"invoice_url": invoiceURL,
	})
}
