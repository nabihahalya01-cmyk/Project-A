package models

import (
	"time"

	"gorm.io/gorm"
)

type Owner struct {
	ID             uint      `gorm:"primaryKey"`
	UserID         uint      `gorm:"uniqueIndex;not null"` // Relasi 1-to-1 ke User
	
	// Data Bisnis
	CommissionRate float64   `gorm:"type:decimal(5,2);default:0.10"` // Persentase komisi (10%)
	Balance        float64   `gorm:"default:0"`                      // Saldo pendapatan owner
	BankName       string    `gorm:"size:100"`                       // Untuk keperluan withdraw
	BankAccount    string    `gorm:"size:100"`                       // Nomor rekening
	
	// Relasi
	Venues         []Venue      `gorm:"foreignKey:OwnerID"`
	Withdrawals    []Withdrawal `gorm:"foreignKey:OwnerID"`

	CreatedAt      time.Time
	UpdatedAt      time.Time
	DeletedAt      gorm.DeletedAt `gorm:"index"`
}