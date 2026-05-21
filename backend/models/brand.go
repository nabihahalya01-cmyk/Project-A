package models

import (
	"time"

	"gorm.io/gorm"
)

type Brand struct {
	ID uint `gorm:"primaryKey"`

	OwnerID uint  `gorm:"not null;index"`
	Owner   Owner `gorm:"foreignKey:OwnerID"`

	Name string `gorm:"size:255;not null"`
	Slug string `gorm:"uniqueIndex;not null"`

	Logo       *string
	Banner     *string
	Description *string

	IsVerified bool `gorm:"default:false"`

	Venues []Venue `gorm:"foreignKey:BrandID"`

	CreatedAt time.Time
	UpdatedAt time.Time
	DeletedAt gorm.DeletedAt `gorm:"index"`
}