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

	err := db.Transaction(func(tx *gorm.DB) error {

		seedRoles(tx)
		seedUsers(tx)
		seedCabors(tx)
		seedBrands(tx)
		seedVenue(tx)
		seedPaymentMethods(tx)

		return nil
	})

	if err != nil {
		log.Println("Seeder gagal:", err)
		return
	}

	log.Println("Seeder selesai dijalankan!")
}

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

		err := db.Where("name = ?", role.Name).
			First(&existing).Error

		if err == gorm.ErrRecordNotFound {
			db.Create(&role)
		}
	}
}

func seedUsers(db *gorm.DB) {

	password := "12345678"

	hashedPassword, err := bcrypt.GenerateFromPassword(
		[]byte(password),
		bcrypt.DefaultCost,
	)

	if err != nil {
		log.Println(err)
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
		},
		{
			RoleName: "staff",
			Email:    "staff@example.com",
			Name:     "Staff",
			GoogleID: "dummy-staff",
		},
		{
			RoleName: "customer",
			Email:    "customer@example.com",
			Name:     "Customer",
			GoogleID: "dummy-customer",
		},
	}

	for _, u := range users {

		var role models.Role

		if err := db.Where("name = ?", u.RoleName).
			First(&role).Error; err != nil {

			log.Println("Role tidak ditemukan:", u.RoleName)
			continue
		}

		var existing models.User

		err := db.Where("email = ?", u.Email).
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
			p := u.Phone
			user.Phone = &p
		}

		db.Create(&user)

		log.Printf("User %s berhasil di-seed!\n", u.RoleName)
	}
}

func seedCabors(db *gorm.DB) {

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

		err := db.Where("icon_key = ?", icon.IconKey).
			First(&existing).Error

		if err == gorm.ErrRecordNotFound {
			db.Create(&icon)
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

	cabors := []models.Cabor{
		{
			Name:   "Futsal",
			IconID: &futsalIcon.ID,
		},
		{
			Name:   "Badminton",
			IconID: &badmintonIcon.ID,
		},
		{
			Name:   "Basket",
			IconID: &basketIcon.ID,
		},
		{
			Name:   "Tennis",
			IconID: &tennisIcon.ID,
		},
	}

	for _, cabor := range cabors {

		var existing models.Cabor

		err := db.Where("name = ?", cabor.Name).
			First(&existing).Error

		if err == gorm.ErrRecordNotFound {
			db.Create(&cabor)
		}
	}

	log.Println("Seeder cabor berhasil dijalankan!")
}

func seedBrands(db *gorm.DB) {

	var ownerUser models.User

	if err := db.Where("email = ?", "owner@example.com").
		First(&ownerUser).Error; err != nil {

		log.Println("Owner user tidak ditemukan")
		return
	}

	var owner models.Owner

	if err := db.Where("user_id = ?", ownerUser.ID).
		First(&owner).Error; err != nil {

		log.Println("Owner profile tidak ditemukan")
		return
	}

	description := "Pusat olahraga modern untuk futsal, badminton, dan olahraga indoor lainnya"

	brand := models.Brand{
		OwnerID:    owner.ID,
		Name:       "Luminous Sport Center",
		Slug:       "luminous-sport-center",
		Description: &description,
		IsVerified: true,
	}

	db.Where("slug = ?", brand.Slug).
		FirstOrCreate(&brand)

	log.Println("Seeder brand berhasil dijalankan!")
}

func seedVenue(db *gorm.DB) {

	var ownerUser models.User

	if err := db.Where("email = ?", "owner@example.com").
		First(&ownerUser).Error; err != nil {

		log.Println("Owner user tidak ditemukan")
		return
	}

	owner := models.Owner{
		UserID:         ownerUser.ID,
		CommissionRate: 0.10,
		Balance:        0,
		BankName:       "BCA",
		BankAccount:    "1234567890",
	}

	db.Where("user_id = ?", ownerUser.ID).
		FirstOrCreate(&owner)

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

		err := db.Where("icon_key = ?", icon.IconKey).
			First(&existing).Error

		if err == gorm.ErrRecordNotFound {
			db.Create(&icon)
		}
	}

	var wifiIcon models.Icon
	var parkingIcon models.Icon
	var noSmokingIcon models.Icon

	db.Where("icon_key = ?", "wifi").First(&wifiIcon)
	db.Where("icon_key = ?", "parking").First(&parkingIcon)
	db.Where("icon_key = ?", "no-smoking").First(&noSmokingIcon)

	var futsalCabor models.Cabor

	if err := db.Where("name = ?", "Futsal").
		First(&futsalCabor).Error; err != nil {

		log.Println("Cabor futsal tidak ditemukan")
		return
	}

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
		db.Where("name = ?", facility.Name).
			FirstOrCreate(&facility)
	}

	policy := models.Policy{
		IconID:      noSmokingIcon.ID,
		Title:       "Dilarang Merokok",
		Description: "Tidak diperbolehkan merokok di area lapangan",
	}

	db.Where("title = ?", policy.Title).
		FirstOrCreate(&policy)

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

	db.Where("detail = ?", address.Detail).
		FirstOrCreate(&address)

	gmaps := "https://maps.google.com/?q=-7.983908,112.621391"
	phone := "081234567890"
	instagram := "@luminousfutsal"

	var brand models.Brand

	if err := db.Where("slug = ?", "luminous-sport-center").
		First(&brand).Error; err != nil {

		log.Println("Brand tidak ditemukan")
		return
	}

	venue := models.Venue{
		BrandID:        brand.ID,
		CaborID:        futsalCabor.ID,
		AddressID:      address.ID,
		Name:           "Luminous Futsal Arena",
		Slug:           "luminous-futsal-arena",
		Category:       "perjam",
		IsFeatured:     true,
		PhoneNumber:    &phone,
		Instagram:      &instagram,
		Price:          150000,
		CapacityPeople: 15,
		Description:    "Lapangan futsal standar internasional",
		GmapsLink:      &gmaps,
		Status:         "active",
	}

	db.Where("slug = ?", venue.Slug).
		FirstOrCreate(&venue)

	log.Println("Seeder venue berhasil dijalankan!")
}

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

		err := db.Where("code = ?", method.Code).
			First(&existing).Error

		if err == gorm.ErrRecordNotFound {

			db.Create(&method)

			fmt.Printf(
				"Seeder: Berhasil menambahkan metode %s\n",
				method.Code,
			)
		}
	}
}