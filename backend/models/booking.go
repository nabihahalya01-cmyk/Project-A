package models

import (
	"time"

	"gorm.io/gorm"
)

// =====================================================
// BOOKING
// =====================================================

type Booking struct {
	ID uint `gorm:"primaryKey" json:"id"`

	// =====================================================
	// IDENTITAS BOOKING
	// =====================================================

	OrderID string `gorm:"size:100;uniqueIndex;not null" json:"order_id"`

	BookingCode string `gorm:"size:100;uniqueIndex" json:"booking_code"`

	// nullable sementara sebelum JWT/login
	UserID *uint `gorm:"index" json:"user_id"`
	User    User  `gorm:"foreignKey:UserID"`

	VenueID uint `gorm:"not null;index" json:"venue_id"`

	CourtID uint `gorm:"not null;index" json:"court_id"`

	// =====================================================
	// JADWAL BOOKING
	// =====================================================

	ScheduleDate time.Time `gorm:"type:date;not null;index" json:"schedule_date"`

	BookingSlots []BookingSlot `gorm:"foreignKey:BookingID" json:"booking_slots"`

	// =====================================================
	// FINANCIAL
	// =====================================================

	BasePrice float64 `gorm:"not null;default:0" json:"base_price"`

	ServiceFee float64 `gorm:"not null;default:0" json:"service_fee"`

	PaymentFee float64 `gorm:"not null;default:0" json:"payment_fee"`

	TotalAmount float64 `gorm:"not null;default:0" json:"total_amount"`

	PlatformProfit float64 `gorm:"not null;default:0" json:"platform_profit"`

	OwnerNetIncome float64 `gorm:"not null;default:0" json:"owner_net_income"`

	// =====================================================
	// BOOKING STATUS
	// =====================================================

	Status string `gorm:"size:30;default:'PENDING'" json:"status"`
	// PENDING
	// CONFIRMED
	// COMPLETED
	// CANCELLED
	// EXPIRED

	// =====================================================
	// PAYMENT
	// =====================================================

	PaymentType string `gorm:"size:50" json:"payment_type"`
	// VA
	// QRIS
	// EWALLET

	PaymentChannel string `gorm:"size:50" json:"payment_channel"`
	// BCA
	// BNI
	// MANDIRI
	// OVO
	// DANA
	// QRIS

	PaymentProvider string `gorm:"size:50;default:'XENDIT'" json:"payment_provider"`

	PaymentStatus string `gorm:"size:30;default:'PENDING'" json:"payment_status"`
	// PENDING
	// PAID
	// FAILED
	// EXPIRED
	// REFUNDED

	XenditPaymentID string `gorm:"size:255" json:"xendit_payment_id"`

	VANumber string `gorm:"size:100" json:"va_number"`

	QRString string `gorm:"type:text" json:"qr_string"`

	CheckoutURL string `gorm:"type:text" json:"checkout_url"`

	PaymentExpiry time.Time `json:"payment_expiry"`

	PaidAt *time.Time `json:"paid_at"`

	CancelledAt *time.Time `json:"cancelled_at"`

	// =====================================================
	// RELATIONS
	// =====================================================

	BookingItems []BookingItem `gorm:"foreignKey:BookingID" json:"booking_items"`

	// =====================================================
	// TIMESTAMPS
	// =====================================================

	CreatedAt time.Time `json:"created_at"`

	UpdatedAt time.Time `json:"updated_at"`

	DeletedAt gorm.DeletedAt `gorm:"index" json:"-"`
}

// =====================================================
// BOOKING SLOT
// =====================================================

type BookingSlot struct {
	ID uint `gorm:"primaryKey" json:"id"`

	BookingID uint `gorm:"not null;index" json:"booking_id"`

	CourtID uint `gorm:"not null;uniqueIndex:idx_court_slot" json:"court_id"`

	StartTime time.Time `gorm:"not null;uniqueIndex:idx_court_slot" json:"start_time"`

	EndTime time.Time `gorm:"not null" json:"end_time"`
}

// =====================================================
// BOOKING ITEM
// =====================================================

type BookingItem struct {
	ID uint `gorm:"primaryKey" json:"id"`

	BookingID uint `gorm:"not null;index" json:"booking_id"`

	ItemType string `gorm:"size:50" json:"item_type"`
	// COURT
	// ADDON
	// FOOD
	// RENTAL

	ItemID uint `json:"item_id"`

	// snapshot historical
	Name string `gorm:"size:255" json:"name"`

	Image string `gorm:"type:text" json:"image"`

	Category string `gorm:"size:100" json:"category"`

	Price float64 `gorm:"not null;default:0" json:"price"`

	Quantity int `gorm:"default:1" json:"quantity"`

	Subtotal float64 `gorm:"not null;default:0" json:"subtotal"`
}

// =====================================================
// BOOKING REQUEST
// =====================================================

type BookingRequest struct {
	VenueID uint `json:"venueId"`

	CourtID uint `json:"courtId"`

	SelectedDate string `json:"selectedDate"`

	SelectedSlots []string `json:"selectedSlots"`

	PaymentMethod string `json:"paymentMethod"`

	SelectedAddons []SelectedAddonRequest `json:"selectedAddons"`
}

// =====================================================
// SELECTED ADDON REQUEST
// =====================================================

type SelectedAddonRequest struct {
	AddonID uint `json:"addonId"`

	Quantity int `json:"quantity"`
}