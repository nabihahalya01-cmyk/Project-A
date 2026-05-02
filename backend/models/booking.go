package models

import (
	"time"

	"gorm.io/gorm"
)

// Booking merepresentasikan tabel pemesanan di database
type Booking struct {
	ID             uint           `gorm:"primaryKey" json:"id"`
	OrderID        string         `gorm:"size:100;uniqueIndex;not null" json:"order_id"` // ID unik untuk Xendit (ExternalID)
	UserID         uint           `gorm:"not null;index" json:"user_id"`                 // ID Customer
	VenueID        uint           `gorm:"not null;index" json:"venue_id"`
	CourtID        uint           `gorm:"not null;index" json:"court_id"`                // Lapangan spesifik
	
	// Perubahan 1: Tanggal & Slot
	ScheduleDate   string         `gorm:"type:date;not null" json:"schedule_date"`       // Diubah ke string agar mudah mapping YYYY-MM-DD
	Slots          string         `gorm:"type:text;not null" json:"slots"`               // Menggantikan Start/EndTime. Disimpan sbg JSON: '["08:00", "09:00"]'
	
	// Detail Keuangan (Gross-up Xendit)
	BasePrice      float64        `gorm:"not null" json:"base_price"`                    // Harga sewa murni (+ Addons)
	ServiceFee     float64        `gorm:"not null" json:"service_fee"`                   // Biaya platform aplikasi
	XenditFee      float64        `gorm:"not null" json:"xendit_fee"`                    // Ditanggung User (0.7% + PPN, dll)
	TotalAmount    float64        `gorm:"not null" json:"total_amount"`                  // Grand Total yang discan user
	
	// Profit Splitting
	PlatformProfit float64        `gorm:"not null" json:"platform_profit"`               // Keuntungan bersih platform
	OwnerNetIncome float64        `gorm:"not null" json:"owner_net_income"`              // Pendapatan bersih pemilik venue

	Status         string         `gorm:"size:20;default:'PENDING'" json:"status"`       // PENDING, PAID, COMPLETED, CANCELLED
	PaymentMethod  string         `gorm:"size:50;default:'QRIS'" json:"payment_method"`  // QRIS, BCA, OVO
	PaymentExpiry  time.Time      `gorm:"not null" json:"payment_expiry"`
	
	// Perubahan 2: QRString diubah jadi PaymentURL
	PaymentURL     string         `gorm:"type:text" json:"payment_url"`                  // Link Invoice Xendit yang akan dibuka user

	// Relasi Add-ons yang disewa
	BookingItems   []BookingItem  `gorm:"foreignKey:BookingID" json:"booking_items"`
	
	CreatedAt      time.Time      `json:"created_at"`
	UpdatedAt      time.Time      `json:"updated_at"`
	DeletedAt      gorm.DeletedAt `gorm:"index" json:"-"`
}

// BookingItem untuk item tambahan
type BookingItem struct {
	ID           uint    `gorm:"primaryKey" json:"id"`
	BookingID    uint    `gorm:"not null;index" json:"booking_id"`
	OtherVenueID uint    `gorm:"not null" json:"other_venue_id"` // ID Raket/Minuman
	Name         string  `gorm:"size:255" json:"name"`           // Nama item saat dibeli (Historical)
	Price        float64 `gorm:"not null" json:"price"`          // Harga saat transaksi
	Quantity     int     `gorm:"default:1" json:"quantity"`
}

// =========================================================================
// Perubahan 3: Struct Khusus untuk Menangkap Request JSON dari Next.js
// =========================================================================
type BookingRequest struct {
	VenueID       uint     `json:"venueId"`
	CourtID       uint     `json:"courtId"`
	SelectedDate  string   `json:"selectedDate"`
	SelectedSlots []string `json:"selectedSlots"` // Diterima sbg array dari Next.js
	PaymentMethod string   `json:"paymentMethod"` // Contoh: "QRIS", "BCA"
	// Catatan: UserID nanti bisa diambil dari token JWT (Middleware), tidak perlu dikirim via JSON
}