package controllers

import (
	"backend/initializers"
	"backend/models"
	"encoding/json"
	"net/http"
	"time"

	"github.com/gin-gonic/gin"
	"gorm.io/gorm"
)

var hariIndo = map[string]string{
	"Sunday":    "Minggu",
	"Monday":    "Senin",
	"Tuesday":   "Selasa",
	"Wednesday": "Rabu",
	"Thursday":  "Kamis",
	"Friday":    "Jumat",
	"Saturday":  "Sabtu",
}

// helper logic untuk mencari slot kosong (dipisahkan agar bisa dipakai ulang)
func calculateSlots(venueID uint, courtID uint, targetDate time.Time) []string {
	namaHari := hariIndo[targetDate.Weekday().String()]
	var availableSlots []string

	// 1. Ambil Jam Operasional
	var opTime models.OperationalTime
	if err := initializers.DB.Where("venue_id = ? AND day = ?", venueID, namaHari).First(&opTime).Error; err != nil {
		return availableSlots // Kosong (Tutup)
	}
	if opTime.IsClosed {
		return availableSlots // Kosong (Tutup)
	}

	// 2. Ambil Booking
	var bookings []models.Booking
	initializers.DB.Where(
		"court_id = ? AND schedule_date = ? AND status IN ?",
		courtID, targetDate.Format("2006-01-02"), []string{"PENDING", "PAID", "COMPLETED"},
	).Find(&bookings)

	// 3. Kalkulasi Slot
	openHour, _ := time.Parse("15:04", opTime.OpenTime)
	closeHour, _ := time.Parse("15:04", opTime.CloseTime)

	for t := openHour; t.Before(closeHour); t = t.Add(time.Hour) {
		slotStr := t.Format("15:04")
		isBooked := false

		// Cek apakah slotStr ini ada di dalam daftar booking
		for _, b := range bookings {
			var bookedJam []string
			
			// Ubah string JSON '["08:00", "09:00"]' kembali menjadi array Golang
			err := json.Unmarshal([]byte(b.Slots), &bookedJam)
			if err != nil {
				continue // abaikan jika error parse
			}

			// Cek setiap jam di dalam array yang sudah dibooking
			for _, jam := range bookedJam {
				// MENGGUNAKAN VARIABEL JAM: Cek apakah jam ini sama dengan slot yang sedang dievaluasi
				if jam == slotStr {
					isBooked = true
					break // Langsung keluar dari loop karena sudah ketahuan bentrok
				}
			}

			// Jika sudah ketahuan booked di booking yang ini, tidak perlu cek booking orang lain lagi
			if isBooked {
				break
			}
		}

		// 4. (Tambahan) Jika hari yang dicek adalah hari ini, jangan tampilkan jam yang sudah lewat
		if targetDate.Format("2006-01-02") == time.Now().Format("2006-01-02") {
			currentTime := time.Now().Format("15:04")
			if slotStr <= currentTime {
				isBooked = true // Anggap sudah "lewat" / tidak bisa dibooking
			}
		}

		// 5. Jika tidak dibooking dan belum lewat, masukkan ke daftar tersedia
		if !isBooked {
			availableSlots = append(availableSlots, slotStr)
		}
	}
	
	return availableSlots
}

// GetAvailableSlots mencari jam yang kosong (Dipanggil saat user ganti tanggal/lapangan di Frontend)
func GetAvailableSlots(c *gin.Context) {
	venueID := c.Param("id")
	courtID := c.Query("court_id")
	dateStr := c.Query("date") 

	parsedDate, err := time.Parse("2006-01-02", dateStr)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Format tanggal salah, gunakan YYYY-MM-DD"})
		return
	}

	// Konversi ID ke uint
	var vID, cID uint
	initializers.DB.Model(&models.Venue{}).Select("id").Where("id = ?", venueID).Scan(&vID)
	initializers.DB.Model(&models.Court{}).Select("id").Where("id = ?", courtID).Scan(&cID)

	slots := calculateSlots(vID, cID, parsedDate)

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil slot",
		"data":    slots,
	})
}

// GetVenueDetail merespons dengan data lengkap untuk UI Detail Venue
func GetVenueDetail(c *gin.Context) {
	venueID := c.Param("id")
	var venue models.Venue

	err := initializers.DB.
		Preload("Address").
		Preload("Photos").
		Preload("Facilities").
		Preload("Facilities.Icon").
		Preload("Policies").
		Preload("Policies.Icon").
		Preload("Courts").
		Preload("OperationalTimes").
		Preload("Addons").
		First(&venue, venueID).Error

	if err != nil {
		if err == gorm.ErrRecordNotFound {
			c.JSON(http.StatusNotFound, gin.H{"error": "Venue tidak ditemukan"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Terjadi kesalahan saat mengambil data venue"})
		return
	}

	// ============================================================
	// LOGIKA BARU: Menyuntikkan Default Available Slots (Hari ini)
	// ============================================================
	var defaultSlots []string
	if len(venue.Courts) > 0 {
		// Asumsikan user melihat jadwal hari ini untuk lapangan pertama
		today := time.Now()
		firstCourtID := venue.Courts[0].ID
		defaultSlots = calculateSlots(venue.ID, firstCourtID, today)
	}

	// Buat custom response structure agar bisa menampung defaultSlots
	response := gin.H{
		"ID":               venue.ID,
		"Name":             venue.Name,
		"Price":            venue.Price,
		"Rating":           venue.Rating,
		"Description":      venue.Description,
		"Address":          venue.Address,
		"Photos":           venue.Photos,
		"Facilities":       venue.Facilities,
		"Policies":         venue.Policies,
		"Courts":           venue.Courts,
		"DefaultSlots":     defaultSlots, // <--- INI TAMBAHANNYA
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil data venue",
		"data":    response,
	})
}

// GetVenues untuk halaman Home/Katalog
func GetVenues(c *gin.Context) {
	var venues []models.Venue

	err := initializers.DB.
		Preload("Address").
		Preload("Photos"). 
		Find(&venues).Error

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal mengambil daftar venue"})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil mengambil daftar venue",
		"data":    venues,
	})
}