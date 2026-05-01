package seeders

import (
	"backend/models"
	"log"

	"golang.org/x/crypto/bcrypt"
	"gorm.io/gorm"
)

func RunSeeder(db *gorm.DB) {
	log.Println("Menjalankan seeder...")

	seedRoles(db)
	seedUsers(db)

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