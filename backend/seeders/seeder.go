package seeders

import (
	"backend/models"
	"errors"
	"fmt"
	"log"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

func RunSeeder(db *gorm.DB) {

	log.Println("Menjalankan seeder...")

	err := db.Transaction(func(tx *gorm.DB) error {

		seedRoles(tx)
		seedUsers(tx)
		seedOwners(tx)
		seedCustomers(tx) // PERBAIKAN 1: Panggil seeder customer di sini

		seedTypeCategories(tx)
		seedCategories(tx)

		seedBrands(tx)
		seedVenue(tx)
		seedCourts(tx)

		seedPaymentMethods(tx)

		return nil
	})

	if err != nil {
		log.Println("Seeder gagal:", err)
		return
	}

	log.Println("Seeder selesai dijalankan!")
}

// ======================================================
// ROLES
// ======================================================

func seedRoles(db *gorm.DB) {

	roles := []models.Role{
		{Name: "super-admin"},
		{Name: "admin"},
		{Name: "owner"},
		{Name: "staff"},
		{Name: "customer"},
	}

	for _, role := range roles {

		var existing models.Role

		err := db.
			Where("name = ?", role.Name).
			First(&existing).Error

		if errors.Is(err, gorm.ErrRecordNotFound) {

			if err := db.Create(&role).Error; err != nil {
				log.Println("Gagal create role:", err)
				continue
			}

			log.Println("Role berhasil dibuat:", role.Name)
		}
	}
}

// ======================================================
// USERS
// ======================================================

func seedUsers(db *gorm.DB) {

	password := "12345678"

	hashedPassword, err := bcrypt.GenerateFromPassword(
		[]byte(password),
		bcrypt.DefaultCost,
	)

	if err != nil {
		log.Println("Gagal hash password:", err)
		return
	}

	users := []struct {
		RoleName string
		Email    string
		Name     string
		GoogleID string
		Phone    string
	}{
		{
			RoleName: "super-admin",
			Email:    "superadmin@example.com",
			Name:     "Super Admin",
			GoogleID: "dummy-superadmin",
			Phone:    "081111111111",
		},
		{
			RoleName: "admin",
			Email:    "admin@example.com",
			Name:     "Admin",
			GoogleID: "dummy-admin",
			Phone:    "082222222222",
		},
		{
			RoleName: "owner",
			Email:    "owner@example.com",
			Name:     "Owner",
			GoogleID: "dummy-owner",
			Phone:    "083333333333",
		},
		{
			RoleName: "staff",
			Email:    "staff@example.com",
			Name:     "Staff",
			GoogleID: "dummy-staff",
			Phone:    "084444444444",
		},
		{
			RoleName: "customer",
			Email:    "customer@example.com",
			Name:     "Customer",
			GoogleID: "dummy-customer",
			Phone:    "085555555555",
		},
	}

	for _, u := range users {

		var role models.Role

		if err := db.
			Where("name = ?", u.RoleName).
			First(&role).Error; err != nil {

			log.Println("Role tidak ditemukan:", u.RoleName)
			continue
		}

		var existing models.User

		err := db.
			Where("email = ?", u.Email).
			First(&existing).Error

		if err == nil {
			continue
		}

		user := models.User{
			Email:    u.Email,
			Password: string(hashedPassword),
			Name:     u.Name,
			RoleID:   role.ID,
			GoogleID: u.GoogleID,
		}

		if u.Phone != "" {
			phone := u.Phone
			user.Phone = &phone
		}

		if err := db.Create(&user).Error; err != nil {
			log.Println("Gagal create user:", err)
			continue
		}

		log.Printf("User %s berhasil di-seed!\n", u.Email)
	}
}

// ======================================================
// OWNERS
// ======================================================

func seedOwners(db *gorm.DB) {

	var ownerUser models.User

	if err := db.
		Where("email = ?", "owner@example.com").
		First(&ownerUser).Error; err != nil {

		log.Println("Owner user tidak ditemukan")
		return
	}

	var existing models.Owner

	err := db.
		Where("user_id = ?", ownerUser.ID).
		First(&existing).Error

	if err == nil {
		log.Println("Owner sudah ada")
		return
	}

	owner := models.Owner{
		UserID:         ownerUser.ID,
		CommissionRate: 0.10,
		Balance:        0,
		BankName:       "BCA",
		BankAccount:    "1234567890",
	}

	if err := db.Create(&owner).Error; err != nil {
		log.Println("Gagal create owner:", err)
		return
	}

	log.Println("Seeder owner berhasil dijalankan!")
}

// ======================================================
// FIX: SEED CUSTOMERS
// ======================================================
func seedCustomers(db *gorm.DB) {
	var customerUser models.User

	// 1. Cari user dengan email customer@example.com yang dibuat di seedUsers
	if err := db.
		Where("email = ?", "customer@example.com").
		First(&customerUser).Error; err != nil {
		log.Println("Customer user tidak ditemukan")
		return
	}

	var existing models.Customer

	// 2. Cek apakah record profile customer untuk user ini sudah ada
	err := db.
		Where("user_id = ?", customerUser.ID).
		First(&existing).Error

	if err == nil {
		log.Println("Customer profile sudah ada")
		return
	}

	// 3. Jika belum ada, buat data barunya
	customer := models.Customer{
		UserID:        customerUser.ID,
		LoyaltyPoints: 100, // Berikan poin awal (opsional)
		Membership:    "regular",
		FavoriteSport: "Badminton",
	}

	if err := db.Create(&customer).Error; err != nil {
		log.Println("Gagal create customer profile:", err)
		return
	}

	log.Println("Seeder customer profile berhasil dijalankan!")
}

// ======================================================
// TYPE CATEGORY
// ======================================================

func seedTypeCategories(db *gorm.DB) {

	typeCategories := []models.TypeCategory{
		{
			Name: "Aktivitas & Olahraga",
			Slug: "olahraga",
		},
		{
			Name: "Pertemuan & Acara",
			Slug: "gedung",
		},
	}

	for _, item := range typeCategories {

		var existing models.TypeCategory

		err := db.
			Where("slug = ?", item.Slug).
			First(&existing).Error

		if errors.Is(err, gorm.ErrRecordNotFound) {

			if err := db.Create(&item).Error; err != nil {
				log.Println("Gagal create type category:", err)
				continue
			}

			log.Println("Type category dibuat:", item.Name)
		}
	}

	log.Println("Seeder type category berhasil dijalankan!")
}

// ======================================================
// CATEGORIES
// ======================================================

func seedCategories(db *gorm.DB) {

	var olahragaType models.TypeCategory

	if err := db.
		Where("slug = ?", "olahraga").
		First(&olahragaType).Error; err != nil {

		log.Println("Type category olahraga tidak ditemukan")
		return
	}

	// =========================
	// ICONS
	// =========================

	futsalWeb := "Goal"
	badmintonWeb := "Shuttlecock"
	basketWeb := "Basketball"
	tennisWeb := "TennisBall"

	icons := []models.Icon{
		{
			IconKey: "futsal",
			WebName: &futsalWeb,
		},
		{
			IconKey: "badminton",
			WebName: &badmintonWeb,
		},
		{
			IconKey: "basket",
			WebName: &basketWeb,
		},
		{
			IconKey: "tennis",
			WebName: &tennisWeb,
		},
	}

	for _, icon := range icons {

		var existing models.Icon

		err := db.
			Where("icon_key = ?", icon.IconKey).
			First(&existing).Error

		if errors.Is(err, gorm.ErrRecordNotFound) {

			if err := db.Create(&icon).Error; err != nil {
				log.Println("Gagal create icon:", err)
			}
		}
	}

	var futsalIcon models.Icon
	var badmintonIcon models.Icon
	var basketIcon models.Icon
	var tennisIcon models.Icon

	db.Where("icon_key = ?", "futsal").First(&futsalIcon)
	db.Where("icon_key = ?", "badminton").First(&badmintonIcon)
	db.Where("icon_key = ?", "basket").First(&basketIcon)
	db.Where("icon_key = ?", "tennis").First(&tennisIcon)

	categories := []models.Category{
		{
			Name:           "Futsal",
			Slug:           "futsal",
			TypeCategoryID: olahragaType.ID,
			IconID:         &futsalIcon.ID,
			IsActive:       true,
		},
		{
			Name:           "Badminton",
			Slug:           "badminton",
			TypeCategoryID: olahragaType.ID,
			IconID:         &badmintonIcon.ID,
			IsActive:       true,
		},
		{
			Name:           "Basket",
			Slug:           "basket",
			TypeCategoryID: olahragaType.ID,
			IconID:         &basketIcon.ID,
			IsActive:       true,
		},
		{
			Name:           "Tennis",
			Slug:           "tennis",
			TypeCategoryID: olahragaType.ID,
			IconID:         &tennisIcon.ID,
			IsActive:       true,
		},
	}

	for _, category := range categories {

		var existing models.Category

		err := db.
			Where("slug = ?", category.Slug).
			First(&existing).Error

		if errors.Is(err, gorm.ErrRecordNotFound) {

			if err := db.Create(&category).Error; err != nil {
				log.Println("Gagal create category:", err)
				continue
			}

			log.Println("Category dibuat:", category.Name)
		}
	}

	log.Println("Seeder category berhasil dijalankan!")
}

// ======================================================
// BRANDS
// ======================================================

func seedBrands(db *gorm.DB) {

	var ownerUser models.User

	if err := db.
		Where("email = ?", "owner@example.com").
		First(&ownerUser).Error; err != nil {

		log.Println("Owner user tidak ditemukan")
		return
	}

	var owner models.Owner

	if err := db.
		Where("user_id = ?", ownerUser.ID).
		First(&owner).Error; err != nil {

		log.Println("Owner profile tidak ditemukan")
		return
	}

	description := "Pusat olahraga modern untuk futsal, badminton, dan olahraga indoor lainnya"

	brand := models.Brand{
		OwnerID:     owner.ID,
		Name:        "Luminous Sport Center",
		Slug:        "luminous-sport-center",
		Description: &description,
		IsVerified:  true,
	}

	var existing models.Brand

	err := db.
		Where("slug = ?", brand.Slug).
		First(&existing).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {

		if err := db.Create(&brand).Error; err != nil {
			log.Println("Gagal create brand:", err)
			return
		}
	}

	log.Println("Seeder brand berhasil dijalankan!")
}

func seedVenue(db *gorm.DB) {

	wifiWeb := "Wifi"
	parkingWeb := "SquareParking"
	noSmokingWeb := "CigaretteOff"

	icons := []models.Icon{
		{
			IconKey: "wifi",
			WebName: &wifiWeb,
		},
		{
			IconKey: "parking",
			WebName: &parkingWeb,
		},
		{
			IconKey: "no-smoking",
			WebName: &noSmokingWeb,
		},
	}

	for _, icon := range icons {

		var existing models.Icon

		err := db.
			Where("icon_key = ?", icon.IconKey).
			First(&existing).Error

		if errors.Is(err, gorm.ErrRecordNotFound) {

			if err := db.Create(&icon).Error; err != nil {
				log.Println("Gagal create icon:", err)
			}
		}
	}

	var wifiIcon models.Icon
	var parkingIcon models.Icon
	var noSmokingIcon models.Icon

	db.Where("icon_key = ?", "wifi").First(&wifiIcon)
	db.Where("icon_key = ?", "parking").First(&parkingIcon)
	db.Where("icon_key = ?", "no-smoking").First(&noSmokingIcon)

	var futsalCategory models.Category
	var badmintonCategory models.Category
	var basketCategory models.Category

	db.Where("slug = ?", "futsal").First(&futsalCategory)
	db.Where("slug = ?", "badminton").First(&badmintonCategory)
	db.Where("slug = ?", "basket").First(&basketCategory)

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

		var existing models.Facility

		err := db.
			Where("name = ?", facility.Name).
			First(&existing).Error

		if errors.Is(err, gorm.ErrRecordNotFound) {

			if err := db.Create(&facility).Error; err != nil {
				log.Println("Gagal create facility:", err)
			}
		}
	}

	policy := models.Policy{
		IconID:      noSmokingIcon.ID,
		Title:       "Dilarang Merokok",
		Description: "Tidak diperbolehkan merokok di area lapangan",
	}

	var existingPolicy models.Policy

	err := db.
		Where("title = ?", policy.Title).
		First(&existingPolicy).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {

		if err := db.Create(&policy).Error; err != nil {
			log.Println("Gagal create policy:", err)
		}
	}

	// =====================================================
	// BRAND
	// =====================================================

	var brand models.Brand

	if err := db.
		Where("slug = ?", "luminous-sport-center").
		First(&brand).Error; err != nil {

		log.Println("Brand tidak ditemukan")
		return
	}

	// =====================================================
	// ADDRESS SHARED FIELD
	// =====================================================

	lat := -7.983908
	long := 112.621391

	address := models.Address{
		Province:  "Jawa Timur",
		City:      "Malang",
		District:  "Lowokwaru",
		Detail:    "Jl. Soekarno Hatta No. 9",
		Latitude:  &lat,
		Longitude: &long,
	}

	var existingAddress models.Address

	err = db.
		Where("detail = ?", address.Detail).
		First(&existingAddress).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {

		if err := db.Create(&address).Error; err != nil {
			log.Println("Gagal create address:", err)
			return
		}

		existingAddress = address
	}

	// =====================================================
	// ADDRESS NORMAL VENUE
	// =====================================================

	normalLat := -7.981200
	normalLong := 112.625100

	normalAddress := models.Address{
		Province:  "Jawa Timur",
		City:      "Malang",
		District:  "Klojen",
		Detail:    "Jl. Ijen No. 25",
		Latitude:  &normalLat,
		Longitude: &normalLong,
	}

	var existingNormalAddress models.Address

	err = db.
		Where("detail = ?", normalAddress.Detail).
		First(&existingNormalAddress).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {

		if err := db.Create(&normalAddress).Error; err != nil {
			log.Println("Gagal create normal address:", err)
			return
		}

		existingNormalAddress = normalAddress
	}

	// =====================================================
	// FIELD (SHARED VENUE)
	// =====================================================

	fieldDescription := "Lapangan indoor utama multi olahraga"

	field := models.Field{
		BrandID:     brand.ID,
		AddressID:   existingAddress.ID,
		Name:        "Luminous Indoor Center",
		Slug:        "luminous-indoor-center",
		Description: &fieldDescription,
		IsActive:    true,
	}

	var existingField models.Field

	err = db.
		Where("slug = ?", field.Slug).
		First(&existingField).Error

	if errors.Is(err, gorm.ErrRecordNotFound) {

		if err := db.Create(&field).Error; err != nil {
			log.Println("Gagal create field:", err)
			return
		}

		existingField = field
	}

	gmaps := "https://maps.google.com/?q=-7.983908,112.621391"
	phone := "081234567890"
	instagram := "@luminoussport"

	// =====================================================
	// SHARED VENUES
	// =====================================================

	sharedVenues := []models.Venue{
		{
			BrandID:        brand.ID,
			FieldID:        &existingField.ID,
			CategoryID:     futsalCategory.ID,
			Name:           "Luminous Futsal Arena",
			Slug:           "luminous-futsal-arena",
			BookingType:    "perjam",
			IsFeatured:     true,
			PhoneNumber:    &phone,
			Instagram:      &instagram,
			Price:          150000,
			CapacityPeople: 15,
			Description:    "Lapangan futsal indoor",
			GmapsLink:      &gmaps,
			Status:         "active",
		},
		{
			BrandID:        brand.ID,
			FieldID:        &existingField.ID,
			CategoryID:     basketCategory.ID,
			Name:           "Luminous Basket Arena",
			Slug:           "luminous-basket-arena",
			BookingType:    "perjam",
			IsFeatured:     true,
			PhoneNumber:    &phone,
			Instagram:      &instagram,
			Price:          180000,
			CapacityPeople: 10,
			Description:    "Lapangan basket indoor",
			GmapsLink:      &gmaps,
			Status:         "active",
		},
	}

	// =====================================================
	// NORMAL VENUE
	// =====================================================

	normalVenue := models.Venue{
		BrandID:        brand.ID,
		AddressID:       &existingNormalAddress.ID,
		CategoryID:      badmintonCategory.ID,
		Name:            "Luminous Badminton Hall",
		Slug:            "luminous-badminton-hall",
		BookingType:     "perjam",
		IsFeatured:      false,
		PhoneNumber:     &phone,
		Instagram:       &instagram,
		Price:           60000,
		CapacityPeople:  4,
		Description:     "Lapangan badminton vinyl",
		GmapsLink:       &gmaps,
		Status:          "active",
	}

	allVenues := append(sharedVenues, normalVenue)

	for _, v := range allVenues {

		var existingVenue models.Venue

		err := db.
			Where("slug = ?", v.Slug).
			First(&existingVenue).Error

		if errors.Is(err, gorm.ErrRecordNotFound) {

			if err := db.Create(&v).Error; err != nil {
				log.Println("Gagal create venue:", err)
				continue
			}

			existingVenue = v
		}

		// =====================================================
		// FACILITIES
		// =====================================================

		var wifiFacility models.Facility
		var parkingFacility models.Facility

		db.Where("name = ?", "Free WiFi").First(&wifiFacility)
		db.Where("name = ?", "Area Parkir").First(&parkingFacility)

		db.Model(&existingVenue).Association("Facilities").Append(
			[]models.Facility{
				wifiFacility,
				parkingFacility,
			},
		)

		// =====================================================
		// POLICIES
		// =====================================================

		db.Model(&existingVenue).Association("Policies").Append(
			[]models.Policy{
				existingPolicy,
			},
		)

		// =====================================================
		// PHOTOS
		// =====================================================

		var photoLinks []string

		switch existingVenue.Slug {

		case "luminous-futsal-arena":

			photoLinks = []string{
				"https://res.cloudinary.com/dvucwwunm/image/upload/v1779978040/venues/sv39cz6lkn9gud5jhazz.jpg",
				"https://res.cloudinary.com/dvucwwunm/image/upload/v1779991178/venues/y2an3jgxy5i8peaivr5m.png",
			}

		case "luminous-basket-arena":

			photoLinks = []string{
				"https://res.cloudinary.com/dvucwwunm/image/upload/v1779991354/venues/ibn6jals1k4lm52mvxad.jpg",
				"https://res.cloudinary.com/dvucwwunm/image/upload/v1779991393/venues/vvr682eomrqnr6jgp4fq.jpg",
			}

		case "luminous-badminton-hall":

			photoLinks = []string{
				"https://res.cloudinary.com/dvucwwunm/image/upload/v1779991449/venues/hdya2ri6cvpltmeneg6n.jpg",
			}
		}

		for i, link := range photoLinks {

			var existingPhoto models.PhotoVenue

			err := db.
				Where("venue_id = ?", existingVenue.ID).
				Where("link = ?", link).
				First(&existingPhoto).Error

			if errors.Is(err, gorm.ErrRecordNotFound) {

				photo := models.PhotoVenue{
					VenueID:   existingVenue.ID,
					Link:      link,
					IsPrimary: i == 0,
					SortOrder: i + 1,
				}

				if err := db.Create(&photo).Error; err != nil {
					log.Println("Gagal create photo venue:", err)
				}
			}
		}

		// =====================================================
		// NORMAL VENUE OPERATIONAL TIME
		// =====================================================

		if existingVenue.FieldID == nil {

			for day := 0; day <= 6; day++ {

				op := models.OperationalTime{
					VenueID:   &existingVenue.ID,
					DayOfWeek: day,
					OpenTime:  "08:00",
					CloseTime: "23:00",
					IsClosed:  false,
				}

				var existingOp models.OperationalTime

				err := db.
					Where("venue_id = ?", existingVenue.ID).
					Where("day_of_week = ?", day).
					First(&existingOp).Error

				if errors.Is(err, gorm.ErrRecordNotFound) {

					db.Create(&op)
				}
			}
		}
	}

	log.Println("Seeder venue berhasil dijalankan!")
}

func seedCourts(db *gorm.DB) {

	venueSlugs := []string{
		"luminous-futsal-arena",
		"luminous-basket-arena",
		"luminous-badminton-hall",
	}

	for _, slug := range venueSlugs {

		var venue models.Venue

		if err := db.
			Where("slug = ?", slug).
			First(&venue).Error; err != nil {

			log.Println("Venue tidak ditemukan:", slug)
			continue
		}

		var sharedCourt *models.SharedCourt

		// =====================================================
		// SHARED COURT
		// =====================================================

		if venue.FieldID != nil {

			name := "Indoor Arena A"

			var existingShared models.SharedCourt

			err := db.
				Where("field_id = ?", *venue.FieldID).
				Where("name = ?", name).
				First(&existingShared).Error

			if errors.Is(err, gorm.ErrRecordNotFound) {

				newShared := models.SharedCourt{
					FieldID: *venue.FieldID,
					Name:    name,
					Status:  "active",
				}

				if err := db.Create(&newShared).Error; err != nil {
					log.Println("Gagal create shared court:", err)
					continue
				}

				existingShared = newShared
			}

			sharedCourt = &existingShared

			// operational shared
			for day := 0; day <= 6; day++ {

				var existingOp models.OperationalTime

				err := db.
					Where("shared_court_id = ?", sharedCourt.ID).
					Where("day_of_week = ?", day).
					First(&existingOp).Error

				if errors.Is(err, gorm.ErrRecordNotFound) {

					op := models.OperationalTime{
						SharedCourtID: &sharedCourt.ID,
						DayOfWeek:     day,
						OpenTime:      "08:00",
						CloseTime:     "23:00",
						IsClosed:      false,
					}

					db.Create(&op)
				}
			}
		}

		// =====================================================
		// COURTS
		// =====================================================

		var courts []models.Court

		switch slug {

		case "luminous-futsal-arena":

			courts = []models.Court{
				{
					VenueID:      venue.ID,
					SharedCourtID: &sharedCourt.ID,
					Name:         "Lapangan Futsal A",
					Price:        150000,
					Status:       "active",
				},
			}

		case "luminous-basket-arena":

			courts = []models.Court{
				{
					VenueID:      venue.ID,
					SharedCourtID: &sharedCourt.ID,
					Name:         "Lapangan Basket A",
					Price:        180000,
					Status:       "active",
				},
			}

		case "luminous-badminton-hall":

			courts = []models.Court{
				{
					VenueID: venue.ID,
					Name:    "Lapangan Badminton 1",
					Price:   60000,
					Status:  "active",
				},
				{
					VenueID: venue.ID,
					Name:    "Lapangan Badminton 2",
					Price:   60000,
					Status:  "active",
				},
			}
		}

		for _, court := range courts {

			var existing models.Court

			err := db.
				Where("venue_id = ?", court.VenueID).
				Where("name = ?", court.Name).
				First(&existing).Error

			if errors.Is(err, gorm.ErrRecordNotFound) {

				if err := db.Create(&court).Error; err != nil {
					log.Println("Gagal create court:", err)
					continue
				}

				log.Println("Court berhasil dibuat:", court.Name)
			}
		}
	}

	log.Println("Seeder court selesai!")
}

// ======================================================
// PAYMENT METHODS
// ======================================================

func seedPaymentMethods(db *gorm.DB) {

	methods := []models.PaymentMethod{
		{
			Code:        "QRIS",
			Name:        "QRIS",
			Type:        "QRIS",
			FeeType:     "PERCENTAGE",
			FeeAmount:   0.007,
			PlatformFee: 2000,
			IsActive:    true,
		},
		{
			Code:        "BCA",
			Name:        "BCA VA",
			Type:        "VA",
			FeeType:     "FLAT",
			FeeAmount:   4440,
			PlatformFee: 2000,
			IsActive:    true,
		},
	}

	for _, method := range methods {

		var existing models.PaymentMethod

		err := db.
			Where("code = ?", method.Code).
			First(&existing).Error

		if errors.Is(err, gorm.ErrRecordNotFound) {

			if err := db.Create(&method).Error; err != nil {
				log.Println("Gagal create payment method:", err)
				continue
			}

			fmt.Printf(
				"Seeder: Berhasil menambahkan metode %s\n",
				method.Code,
			)
		}
	}
}