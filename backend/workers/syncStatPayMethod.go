package workers

import (
	"backend/models"
	"log"

	"github.com/robfig/cron/v3"
	"gorm.io/gorm"
)

// Jalankan fungsi ini saat aplikasi Golang pertama kali start (di main.go)
func StartPaymentSyncJob(db *gorm.DB) {
	// Buat instance cron baru
	c := cron.New()

	// Jadwalkan setiap 15 menit ("@every 15m")
	c.AddFunc("@every 15m", func() {
		log.Println("[CRON] Mulai mengecek status Payment Channel ke Xendit...")

		// 1. Panggil API Xendit untuk mendapatkan daftar channel yang AKTIF saat ini
		// activeChannelsFromXendit, err := xenditClient.PaymentChannels.List(...)
		
		// Simulasi respons dari Xendit: Ternyata BCA sudah aktif lagi
		activeChannelsMock := []string{"QRIS", "BCA", "MANDIRI", "OVO"} 

		// 2. Kita update database. Jika Code ada di daftar Xendit, set IsActive = true
		for _, code := range activeChannelsMock {
			result := db.Model(&models.PaymentMethod{}).
				Where("code = ?", code).
				Update("is_active", true)

			if result.RowsAffected > 0 {
				log.Printf("[CRON] Berhasil menghidupkan kembali channel: %s", code)
			}
		}

		log.Println("[CRON] Pengecekan selesai.")
	})

	// Mulai cron job di background
	c.Start()
}