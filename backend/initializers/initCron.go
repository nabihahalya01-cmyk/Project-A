package initializers

import (
	"log"
	"time"

	"backend/workers"

	"github.com/robfig/cron/v3"
)

var Cron *cron.Cron

// InitCron adalah initializer yang akan dipanggil di main.go
func InitCron() {
	// 1. Setup Timezone (Penting! Sesuaikan dengan lokasimu, misal WIB)
	location, err := time.LoadLocation("Asia/Jakarta")
	if err != nil {
		log.Fatalf("[CRON] Gagal memuat timezone: %v", err)
	}

	// 2. Inisialisasi Cron dengan Timezone
	Cron = cron.New(cron.WithLocation(location))

	// 3. Daftarkan Task / Job
	// Menggunakan "@every 15m" (setiap 15 menit)
	_, err = Cron.AddFunc("@every 15m", func() {
		workers.StartPaymentSyncJob(DB)
	})

	if err != nil {
		log.Fatalf("[CRON] Gagal mendaftarkan task SyncPaymentMethods: %v", err)
	}

	// 4. Mulai Cron di background
	Cron.Start()
	log.Println("[CRON] Berhasil diinisialisasi dan sedang berjalan...")
}