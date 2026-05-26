package initializers

import (
	"backend/models"
	"log"
)

func SyncDatabase() {
	err := DB.AutoMigrate(
		// ==========================================
		// 1. BASE & METADATA (Independen)
		// ==========================================
		&models.Permission{},
		&models.Role{},
		&models.Category{},
		&models.Icon{},
		&models.PlatformConfig{},

		// ==========================================
		// 2. USER & PROFILES (Bergantung pada Role)
		// ==========================================
		&models.User{},
		&models.Owner{},
		&models.Customer{},

		// ==========================================
		// 3. VENUE DEPENDENCIES (Komponen Lapangan)
		// ==========================================
		&models.Address{},
		&models.Facility{},
		&models.Policy{},

		// ==========================================
		// 4. CORE VENUE (Tabel Utama Lapangan)
		// ==========================================
		// Venue diletakkan di sini agar GORM bisa merangkai
		// relasinya dengan User, Category, dan Address.
		&models.Field{},
		&models.Venue{},

		// ==========================================
		// 5. VENUE DETAILS (Bergantung pada Venue)
		// ==========================================
		&models.Court{},
		&models.OperationalTime{},
		&models.PhotoVenue{},
		&models.Venue{},
		&models.VenueAddon{},
		

		// ==========================================
		// 6. TRANSAKSI (Bergantung pada User, Venue, Court, dll)
		// ==========================================
		&models.Booking{},
		&models.BookingSlot{},
		&models.BookingItem{},

		// ==========================================
		// 7. POST-TRANSACTION & KEUANGAN
		// ==========================================
		&models.Comment{},
		&models.PhotoComment{},
		&models.Withdrawal{},
		&models.PaymentMethod{},
	)

	if err != nil {
		log.Fatal("Gagal melakukan sinkronisasi database: ", err)
	} else {
		log.Println("Database 'The Luminous Court' berhasil disinkronisasi dengan sempurna! 🚀")
	}
}
