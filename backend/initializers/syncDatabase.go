package initializers

import (
	"backend/models"
	"log"
)

func SyncDatabase() {
	err := DB.AutoMigrate(
		&models.Permission{},
		&models.Role{},
		&models.User{},
	)

	if err != nil {
		log.Fatal("Gagal melakukan sinkronisasi database: ", err)
	} else {
		log.Println("Database berhasil disinkronisasi!")
	}
}