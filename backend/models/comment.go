package models

import (
	"errors"
	"time"

	"gorm.io/gorm"
)

type Comment struct {
	ID      uint `gorm:"primaryKey"`
	UserID  uint `gorm:"not null;index"` // Siapa yang komen
	VenueID uint `gorm:"not null;index"` // Lapangan mana

	// Validasi: 1 Booking hanya boleh 1 kali Review.
	// Ini mencegah spam rating dari user yang sama.
	BookingID uint `gorm:"uniqueIndex;not null"`

	Text   string  `gorm:"type:text"`
	Rating float32 `gorm:"not null"` // Skala 1 - 5

	Photos []PhotoComment `gorm:"foreignKey:CommentID"`
	User   User           `gorm:"foreignKey:UserID"`

	IsVisible    bool `gorm:"default:true"`
	OwnerReply   *string
	OwnerReplyAt *time.Time

	CreatedAt time.Time
}

type PhotoComment struct {
	ID        uint   `gorm:"primaryKey"`
	CommentID uint   `gorm:"not null;index"`
	Link      string `gorm:"type:text;not null"` // URL Cloudinary
}

// ==========================================
// LOGIKA OTOMATIS (GORM HOOKS)
// ==========================================

// 1. Hook BeforeCreate: Cek apakah Booking sudah sukses (PAID/COMPLETED)
func (c *Comment) BeforeCreate(tx *gorm.DB) (err error) {
	var booking Booking
	// Cek status booking tersebut di database
	err = tx.Where("id = ? AND user_id = ?", c.BookingID, c.UserID).First(&booking).Error
	if err != nil {
		return errors.New("data booking tidak ditemukan")
	}

	// Hanya boleh komen jika sudah bayar atau selesai main
	if booking.Status != "PAID" && booking.Status != "COMPLETED" {
		return errors.New("anda belum bisa memberikan ulasan sebelum melakukan pembayaran")
	}

	return nil
}

// 2. Hook AfterCreate: Update rata-rata rating di tabel Venue secara otomatis
func (c *Comment) AfterCreate(tx *gorm.DB) (err error) {
	var avgRating float32

	// Hitung rata-rata rating baru untuk Venue tersebut
	err = tx.Model(&Comment{}).
		Where("venue_id = ?", c.VenueID).
		Select("AVG(rating)").
		Scan(&avgRating).Error

	if err != nil {
		return err
	}

	// Update kolom Rating di tabel Venue
	err = tx.Model(&Venue{}).
		Where("id = ?", c.VenueID).
		Update("rating", avgRating).Error

	return err
}

// 3. Hook BeforeCreate untuk PhotoComment: Maksimal 3 foto
func (p *PhotoComment) BeforeCreate(tx *gorm.DB) (err error) {
	var count int64
	tx.Model(&PhotoComment{}).Where("comment_id = ?", p.CommentID).Count(&count)
	if count >= 3 {
		return errors.New("maksimal 3 foto untuk setiap ulasan")
	}
	return nil
}
