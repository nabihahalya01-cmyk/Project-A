package models

import (
	"time"

	"gorm.io/gorm"
)

type Brand struct {
	ID uint `gorm:"primaryKey"`

	OwnerID uint
	Owner   Owner `gorm:"foreignKey:OwnerID"`

	Name        string
	Slug        string `gorm:"unique"`
	Logo        *string
	Banner      *string
	Description *string
	IsVerified  bool

	// RELATION
	Fields []Field `gorm:"foreignKey:BrandID"`

	CreatedAt time.Time
	UpdatedAt time.Time
	DeletedAt gorm.DeletedAt `gorm:"index"`
}