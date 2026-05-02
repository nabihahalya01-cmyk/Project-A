package models

import (
	"time"
)

type Cabor struct {
	ID        uint      `gorm:"primaryKey"`
	Name      string    `gorm:"uniqueIndex;not null"` // Contoh: Futsal, Badminton, Tennis
	Icon      string    `gorm:"type:text"`           // URL icon Cabor (Opsional)
	CreatedAt time.Time
	UpdatedAt time.Time
}