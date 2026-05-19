package models

import (
	"time"
)

type Cabor struct {
	ID uint `gorm:"primaryKey"`

	Name string `gorm:"uniqueIndex;not null"`

	IconID *uint
	Icon   *Icon `gorm:"foreignKey:IconID"`

	CreatedAt time.Time
	UpdatedAt time.Time
}