package models

import (
	"time"
)

type Withdrawal struct {
	ID             uint      `gorm:"primaryKey"`
	OwnerID        uint      `gorm:"not null;index"`
	
	// Detail Dana
	Amount         float64   `gorm:"not null"` // Nominal yang diminta
	AdminFee       float64   `gorm:"not null"` // Biaya (Manual 2.500 / Otomatis 7.500)
	TotalDeduction float64   `gorm:"not null"` // Amount + AdminFee
	
	// Teknis
	Method         string    `gorm:"size:20;not null"`          // AUTOMATIC / MANUAL
	Status         string    `gorm:"size:20;default:'PENDING'"` // PENDING, SUCCESS, FAILED
	ReferenceID    string    `gorm:"size:255"`                  // ID dari Xendit Payout
	ProofImage     string    `gorm:"type:text"`                 // Bukti TF (Cloudinary)
	
	// Rekening Tujuan (Snapshot saat permintaan)
	BankName       string    `gorm:"size:100"`
	BankAccount    string    `gorm:"size:100"`
	AccountName    string    `gorm:"size:255"`

	CreatedAt      time.Time
	UpdatedAt      time.Time
}

type PlatformConfig struct {
	ID         uint    `gorm:"primaryKey"`
	ServiceFee float64 `gorm:"default:3000"` // Biaya layanan global
	UpdatedAt  time.Time
}