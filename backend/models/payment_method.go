package models

import (
	"time"

	"gorm.io/gorm"
)

type PaymentMethod struct {
	ID          uint           `gorm:"primaryKey" json:"id"`
	Code        string         `gorm:"type:varchar(50);uniqueIndex;not null" json:"code"` // Contoh: "QRIS", "BCA", "OVO" (Harus sama dengan Xendit)
	Name        string         `gorm:"type:varchar(100);not null" json:"name"`            // Contoh: "BCA Virtual Account"
	Type        string         `gorm:"type:varchar(50);not null" json:"type"`             // Contoh: "VA", "QRIS", "EWALLET"
	FeeType     string         `gorm:"type:enum('FLAT', 'PERCENTAGE');not null" json:"fee_type"`
	FeeAmount   float64        `gorm:"not null" json:"fee_amount"`                        // Contoh: 4440 (Flat) atau 0.007 (Percentage)
	PlatformFee float64        `gorm:"not null" json:"platform_fee"`                      // Contoh: 3000 (Biaya layanan aplikasi)
	IsActive    bool           `gorm:"default:true" json:"is_active"`                     // Tombol on/off dari sisi internal kita
	CreatedAt   time.Time      `json:"created_at"`
	UpdatedAt   time.Time      `json:"updated_at"`
	DeletedAt   gorm.DeletedAt `gorm:"index" json:"-"`
}