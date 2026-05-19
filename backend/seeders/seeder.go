package seeders

import (
	"backend/models"
	"fmt"
	"log"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

func RunSeeder(db *gorm.DB) {
	log.Println("Menjalankan seeder...")

	seedRoles(db)
	seedUsers(db)
	seedVenue(db)
	seedPaymentMethods(db)
	log.Println("Seeder selesai dijalankan!")
}

// func seedPermissions(db *gorm.DB) {
// 	permissions := []models.Permission{
// 		{Name: "create_article"},
// 		{Name: "edit_article"},
// 		{Name: "delete_article"},
// 		{Name: "manage_users"},
// 	}

// 	for _, p := range permissions {
// 		db.Where(models.Permission{Name: p.Name}).FirstOrCreate(&p)
// 	}
// }

func seedRoles(db *gorm.DB) {
	roles := []models.Role{
		{Name: "super-admin"},
		{Name: "admin"}, //adminnya super-admin
		{Name: "owner"},
		{Name: "staff"}, //adminnya owner
		{Name: "customer"},
	}

	for i, r := range roles {
		db.Where(models.Role{Name: r.Name}).FirstOrCreate(&roles[i])
	}

	// Assign Permissions ke Role Admin (Sebagai contoh, Admin punya semua akses)
	// var adminRole models.Role
	// db.Where("name = ?", "admin").First(&adminRole)

	// var allPermissions []models.Permission
	// db.Find(&allPermissions)

	// GORM Association untuk many2many: Replace semua permission admin dengan allPermissions
	// (Replace lebih aman karena akan sinkronisasi ulang tanpa duplikat)
	// err := db.Model(&adminRole).Association("Permissions").Replace(&allPermissions)
	// if err != nil {
	// 	log.Printf("Gagal assign permission ke admin: %v\n", err)
	// }
}

func seedUsers(db *gorm.DB) {
	password := "12345678"
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(password), bcrypt.DefaultCost)
	if err != nil {
		log.Printf("Gagal hash password: %v\n", err)
		return
	}

	// 1. Tambahkan kolom Phone di struct temporary seeder jika ingin memberikan data HP
	usersToSeed := []struct {
		RoleName string
		Email    string
		Name     string
		GoogleID string
		Phone    string // Tambahkan ini
	}{
		{RoleName: "super-admin", Email: "superadmin@example.com", Name: "Super Admin", GoogleID: "dummy-superadmin", Phone: "081111111111"},
		{RoleName: "admin", Email: "admin@example.com", Name: "Admin", GoogleID: "dummy-admin", Phone: "082222222222"},
		{RoleName: "owner", Email: "owner@example.com", Name: "Owner", GoogleID: "dummy-owner", Phone: ""},
		{RoleName: "staff", Email: "staff@example.com", Name: "Staff", GoogleID: "dummy-staff", Phone: ""},
		{RoleName: "customer", Email: "customer@example.com", Name: "Customer", GoogleID: "dummy-customer", Phone: ""},
	}

	for _, userData := range usersToSeed {
		var role models.Role
		if err := db.Where("name = ?", userData.RoleName).First(&role).Error; err != nil {
			log.Printf("Gagal mengambil role %s: %v\n", userData.RoleName, err)
			continue
		}

		newUser := models.User{
			Email:    userData.Email,
			Password: string(hashedPassword),
			Name:     userData.Name,
			RoleID:   role.ID,
			GoogleID: userData.GoogleID,
		}

		// 2. Logika untuk mengisi pointer Phone
		// Jika Phone di userData tidak kosong, ambil alamat memorinya
		if userData.Phone != "" {
			p := userData.Phone 
			newUser.Phone = &p
		} else {
			newUser.Phone = nil
		}

		err := db.Where(models.User{Email: userData.Email}).FirstOrCreate(&newUser).Error
		if err != nil {
			log.Printf("Gagal membuat user %s: %v\n", userData.RoleName, err)
		} else {
			log.Printf("User %s berhasil di-seed!\n", userData.RoleName)
		}
	}
}


func seedVenue(db *gorm.DB) {

	// =========================================================
	// USER OWNER
	// =========================================================
	var ownerUser models.User

	if err := db.Where("email = ?", "owner@example.com").
		First(&ownerUser).Error; err != nil {
		log.Println("User owner belum ada, lewati seeder venue")
		return
	}

	// =========================================================
	// OWNER PROFILE
	// =========================================================
	ownerProfile := models.Owner{
		UserID:         ownerUser.ID,
		CommissionRate: 0.10,
		Balance:        0,
		BankName:       "BCA",
		BankAccount:    "1234567890",
	}

	db.Where(models.Owner{
		UserID: ownerUser.ID,
	}).FirstOrCreate(&ownerProfile)

	// =========================================================
	// ICONS
	// =========================================================
	wifiWeb := "Wifi"
	parkingWeb := "SquareParking"
	noSmokingWeb := "CigaretteOff"
	futsalWeb := "Goal"

	icons := []models.Icon{
		{
			Key:      "wifi",
			WebName:  &wifiWeb,
		},
		{
			Key:      "parking",
			WebName:  &parkingWeb,
		},
		{
			Key:      "no-smoking",
			WebName:  &noSmokingWeb,
		},
		{
			Key:      "futsal",
			WebName:  &futsalWeb,
		},
	}

	for _, icon := range icons {
		db.Where(models.Icon{
			Key: icon.Key,
		}).FirstOrCreate(&icon)
	}

	// =========================================================
	// GET ICONS
	// =========================================================
	var wifiIcon models.Icon
	var parkingIcon models.Icon
	var noSmokingIcon models.Icon
	var futsalIcon models.Icon

	db.Where("key = ?", "wifi").First(&wifiIcon)
	db.Where("key = ?", "parking").First(&parkingIcon)
	db.Where("key = ?", "no-smoking").First(&noSmokingIcon)
	db.Where("key = ?", "futsal").First(&futsalIcon)

	// =========================================================
	// CABOR
	// =========================================================
	cabor := models.Cabor{
		Name:   "Futsal",
		IconID: &futsalIcon.ID,
	}

	db.Where(models.Cabor{
		Name: "Futsal",
	}).FirstOrCreate(&cabor)

	// =========================================================
	// FACILITIES
	// =========================================================
	facilities := []models.Facility{
		{
			IconID: wifiIcon.ID,
			Name:   "Free WiFi",
		},
		{
			IconID: parkingIcon.ID,
			Name:   "Area Parkir",
		},
	}

	for _, facility := range facilities {
		db.Where(models.Facility{
			Name: facility.Name,
		}).FirstOrCreate(&facility)
	}

	// =========================================================
	// POLICIES
	// =========================================================
	policies := []models.Policy{
		{
			IconID:      noSmokingIcon.ID,
			Title:       "Dilarang Merokok",
			Description: "Tidak diperbolehkan merokok di area lapangan",
		},
	}

	for _, policy := range policies {
		db.Where(models.Policy{
			Title: policy.Title,
		}).FirstOrCreate(&policy)
	}

	// =========================================================
	// ADDRESS
	// =========================================================
	lat := -7.983908
	long := 112.621391

	address := models.Address{
		Province: "Jawa Timur",
		City:     "Malang",
		District: "Lowokwaru",
		Detail:   "Jl. Soekarno Hatta No. 9",
		Latitude: &lat,
		Longitude: &long,
	}

	db.Where(models.Address{
		Detail: address.Detail,
	}).FirstOrCreate(&address)

	// =========================================================
	// VENUE
	// =========================================================
	gmaps := "https://maps.google.com/?q=-7.983908,112.621391"
	phone := "081234567890"
	instagram := "@luminousfutsal"

	venue := models.Venue{
		OwnerID:          ownerProfile.ID,
		CaborID:          cabor.ID,
		AddressID:        address.ID,
		Name:             "Luminous Futsal Arena",
		Slug:             "luminous-futsal-arena",
		Category:         "perjam",
		IsFeatured:       true,
		TotalReview:      0,
		ViewCount:        0,
		PhoneNumber:      &phone,
		Instagram:        &instagram,
		Price:            150000,
		CapacityPeople:   15,
		Description:      "Lapangan futsal standar internasional dengan rumput sintetis premium.",
		GmapsLink:        &gmaps,
		Status:           "active",
	}

	db.Where(models.Venue{
		Slug: venue.Slug,
	}).FirstOrCreate(&venue)

	// =========================================================
	// VENUE PHOTOS
	// =========================================================
	photos := []models.PhotoVenue{
		{
			VenueID:  venue.ID,
			Link:     "https://images.unsplash.com/photo-1517466787929-bc90951d0974",
			IsPrimary: true,
			SortOrder: 1,
		},
		{
			VenueID:  venue.ID,
			Link:     "https://images.unsplash.com/photo-1574629810360-7efbbe195018",
			IsPrimary: false,
			SortOrder: 2,
		},
	}

	for _, photo := range photos {
		db.Where(models.PhotoVenue{
			VenueID: photo.VenueID,
			Link:    photo.Link,
		}).FirstOrCreate(&photo)
	}

	// =========================================================
	// GET FACILITIES
	// =========================================================
	var wifiFacility models.Facility
	var parkingFacility models.Facility

	db.Where("name = ?", "Free WiFi").First(&wifiFacility)
	db.Where("name = ?", "Area Parkir").First(&parkingFacility)

	// =========================================================
	// GET POLICIES
	// =========================================================
	var noSmokingPolicy models.Policy

	db.Where("title = ?", "Dilarang Merokok").
		First(&noSmokingPolicy)

	// =========================================================
	// ATTACH MANY TO MANY
	// =========================================================
	db.Model(&venue).Association("Facilities").
		Replace([]models.Facility{
			wifiFacility,
			parkingFacility,
		})

	db.Model(&venue).Association("Policies").
		Replace([]models.Policy{
			noSmokingPolicy,
		})

	// =========================================================
	// COURTS
	// =========================================================
	courts := []models.Court{
		{
			VenueID:    venue.ID,
			Name:       "Lapangan A",
			Price:      150000,
			IsActive:   true,
		},
		{
			VenueID:    venue.ID,
			Name:       "Lapangan B",
			Price:      170000,
			IsActive:   true,
		},
	}

	for _, court := range courts {
		db.Where(models.Court{
			Name: court.Name,
			VenueID: venue.ID,
		}).FirstOrCreate(&court)
	}

	// =========================================================
	// OPERATIONAL TIMES
	// 0 = Minggu
	// 1 = Senin
	// =========================================================
	for day := 0; day <= 6; day++ {

		opTime := models.OperationalTime{
			VenueID:  venue.ID,
			DayOfWeek: day,
			OpenTime: "08:00",
			CloseTime: "23:00",
			IsClosed: false,
		}

		db.Where(models.OperationalTime{
			VenueID: venue.ID,
			DayOfWeek: day,
		}).FirstOrCreate(&opTime)
	}

	// =========================================================
	// VENUE ADDONS
	// =========================================================
	addons := []models.VenueAddon{
		{
			VenueID:   venue.ID,
			Name:      "Sewa Bola Futsal",
			Description: "Bola futsal standar pertandingan",
			Price:     15000,
			Stock:     5,
		},
		{
			VenueID:   venue.ID,
			Name:      "Sewa Rompi Tim",
			Description: "1 set isi 12 pcs",
			Price:     20000,
			Stock:     3,
		},
		{
			VenueID:   venue.ID,
			Name:      "Air Mineral",
			Description: "1 dus isi 48 cup",
			Price:     35000,
			Stock:     10,
		},
	}

	for _, addon := range addons {
		db.Where(models.VenueAddon{
			Name: addon.Name,
			VenueID: venue.ID,
		}).FirstOrCreate(&addon)
	}

	log.Println("Data Venue dan dependensinya berhasil di-seed!")
}

func seedPaymentMethods(db *gorm.DB) {
	// 1. Data yang akan dimasukkan ke database
	paymentMethods := []models.PaymentMethod{
		{
			Code:        "QRIS",
			Name:        "QRIS (Gopay, OVO, Dana, LinkAja)",
			Type:        "QRIS",
			FeeType:     "PERCENTAGE",
			FeeAmount:   0.007, // 0.7% (Tarif standar Xendit)
			PlatformFee: 2000,  // Biaya layanan aplikasi kamu
			IsActive:    true,
		},
		{
			Code:        "BCA",
			Name:        "BCA Virtual Account",
			Type:        "VA",
			FeeType:     "FLAT",
			FeeAmount:   4440, // Rp 4.000 + PPN 11%
			PlatformFee: 2000,
			IsActive:    true,
		},
		{
			Code:        "MANDIRI",
			Name:        "Mandiri Virtual Account",
			Type:        "VA",
			FeeType:     "FLAT",
			FeeAmount:   4440, // Rp 4.000 + PPN 11%
			PlatformFee: 2000,
			IsActive:    true,
		},
		{
			Code:        "BNI",
			Name:        "BNI Virtual Account",
			Type:        "VA",
			FeeType:     "FLAT",
			FeeAmount:   4440,
			PlatformFee: 2000,
			IsActive:    true,
		},
		{
			Code:        "OVO",
			Name:        "OVO (E-Wallet)",
			Type:        "EWALLET",
			FeeType:     "PERCENTAGE",
			FeeAmount:   0.015, // 1.5% (Tergantung kebijakan Xendit)
			PlatformFee: 2000,
			IsActive:    true,
		},
		{
			Code:        "SHOPEEPAY",
			Name:        "ShopeePay",
			Type:        "EWALLET",
			FeeType:     "PERCENTAGE",
			FeeAmount:   0.02,
			PlatformFee: 2000,
			IsActive:    true,
		},
	}

	// 2. Logika pengecekan agar tidak duplikat
	for _, method := range paymentMethods {
		var existingMethod models.PaymentMethod
		// Cek apakah data dengan Code tersebut sudah ada
		err := db.Where("code = ?", method.Code).First(&existingMethod).Error

		if err != nil {
			// Jika error (artinya tidak ditemukan), maka buat data baru
			if err == gorm.ErrRecordNotFound {
				db.Create(&method)
				fmt.Printf("Seeder: Berhasil menambahkan metode %s\n", method.Code)
			}
		} else {
			// Jika sudah ada, kita lewati saja
			fmt.Printf("Seeder: Metode %s sudah ada, melewati...\n", method.Code)
		}
	}
}