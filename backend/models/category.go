package models

import (
	"time"
)

type Category struct {
	ID uint `gorm:"primaryKey"`

	TypeCategoryID uint
	TypeCategory   TypeCategory `gorm:"foreignKey:TypeCategoryID"`

	Name string `gorm:"uniqueIndex;not null"`
	Slug string `gorm:"uniqueIndex"`

	IconID *uint
	Icon   *Icon `gorm:"foreignKey:IconID"`

	IsActive bool `gorm:"default:true"`

	CreatedAt time.Time
	UpdatedAt time.Time
}


type TypeCategory struct {
	ID uint `gorm:"primaryKey"`

	Name string `gorm:"uniqueIndex;not null"`
	Slug string `gorm:"uniqueIndex"`

	IconID *uint
	Icon   *Icon `gorm:"foreignKey:IconID"`

	IsActive bool `gorm:"default:true"`

	Categories []Category `gorm:"foreignKey:TypeCategoryID"`

	CreatedAt time.Time
	UpdatedAt time.Time
}