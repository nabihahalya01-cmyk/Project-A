package models

import "time"

type Icon struct {
	ID uint `gorm:"primaryKey"`

	IconKey     string  `gorm:"unique;not null"`

	WebName     *string
	AndroidName *string
	IOSName     *string

	CreatedAt time.Time
	UpdatedAt time.Time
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
