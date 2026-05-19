package models

import (
	"time"

	"gorm.io/gorm"
)

type VenueAddon struct {
	ID               uint           `gorm:"primaryKey"`
	VenueID          uint           `gorm:"not null;index"` // Milik venue mana
	Name             string         `gorm:"size:255;not null"`
	Description      string         `gorm:"type:text"`      // Deskripsi singkat item
	Price            float64        `gorm:"not null"`       // Harga sewa/beli per item
	Stock 			 int 			`gorm:"default:0"`
	IsAvailable      bool           `gorm:"default:true"`   // Stok ada atau tidak
	
	CreatedAt        time.Time
	UpdatedAt        time.Time
	DeletedAt        gorm.DeletedAt `gorm:"index"`
}