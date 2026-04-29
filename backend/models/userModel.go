package models

type User struct {
	ID           uint   `gorm:"primaryKey"`
	Email        string `gorm:"uniqueIndex;not null"`
	Password     string
	Name         string
	GoogleID     string `gorm:"uniqueIndex"` // Tipe string (bukan pointer)
	RefreshToken string
}