package models

// Permission menyimpan daftar hak akses (contoh: "create_post", "delete_user")
type Permission struct {
	ID   uint   `gorm:"primaryKey"`
	Name string `gorm:"uniqueIndex;not null"`
}