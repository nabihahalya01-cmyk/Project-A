package models

// Icon digunakan bersama oleh Facility dan Policy
type Icon struct {
	ID   uint   `gorm:"primaryKey"`
	Name string `gorm:"size:100;not null"` // Contoh: "wifi-icon", "parking-icon"
	Link string `gorm:"type:text;not null"` // URL Icon dari Cloudinary/Lucide
}

type Facility struct {
	ID     uint   `gorm:"primaryKey"`
	IconID uint   `gorm:"not null"`
	Icon   Icon   `gorm:"foreignKey:IconID"`
	Name   string `gorm:"size:100;not null"` // Contoh: "Free WiFi", "Shower Room"
}

type Policy struct {
	ID          uint   `gorm:"primaryKey"`
	IconID      uint   `gorm:"not null"`
	Icon        Icon   `gorm:"foreignKey:IconID"`
	Title       string `gorm:"size:255;not null"` // Contoh: "No Smoking", "Cancellation Policy"
	Description string `gorm:"type:text"`         // Penjelasan detail kebijakannya
}