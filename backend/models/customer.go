package models

import (
	"time"

	"gorm.io/gorm"
)

type Customer struct {
	ID            uint      `gorm:"primaryKey"`
	UserID        uint      `gorm:"uniqueIndex;not null"` // Relasi 1-to-1 ke User
	
	// Data Pelanggan
	LoyaltyPoints int       `gorm:"default:0"`   // Contoh: Poin dari setiap booking
	Membership    string    `gorm:"default:regular"` // regular, silver, gold
	FavoriteSport string    // Category favorit (Futsal/Badminton)
	
	// Relasi
	Bookings      []Booking `gorm:"foreignKey:UserID;references:UserID"`

	CreatedAt     time.Time
	UpdatedAt     time.Time
	DeletedAt     gorm.DeletedAt `gorm:"index"`
}