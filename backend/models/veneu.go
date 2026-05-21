package models

import (
	"errors" // Ditambahkan untuk error handling di Hook
	"time"

	"gorm.io/gorm"
)

type Venue struct {
	ID      uint `gorm:"primaryKey"`
	BrandID uint  `gorm:"not null;index"`
	Brand   Brand `gorm:"foreignKey:BrandID"`
	CaborID uint `gorm:"not null;index"`
	Cabor   Cabor `gorm:"foreignKey:CaborID"`

	// PERBAIKAN: Menambahkan relasi objek Address
	AddressID uint    `gorm:"not null"`
	Address   Address // <--- INI SANGAT PENTING UNTUK PRELOAD GORM

	Name        string `gorm:"size:255;not null"`
	Slug        string `gorm:"uniqueIndex;not null"`
	Category    string `gorm:"type:varchar(50);default:'perjam'"` // perjam / peranak
	IsFeatured  bool   `gorm:"default:false"`
	TotalReview int    `gorm:"default:0"`
	ViewCount   int    `gorm:"default:0"`
	PopularScore float64 `gorm:"default:0"`

	PhoneNumber *string
	Instagram   *string
	Whatsapp    *string

	Price          float64 `gorm:"not null"`
	Discount       float64 `gorm:"default:0"`
	CapacityPeople int     `gorm:"default:0"`
	Rating         float32 `gorm:"default:0"`
	Description    string  `gorm:"type:text"`
	GmapsLink      *string `gorm:"type:text"`
	Status         string  `gorm:"type:varchar(20);default:'active'"` // active / inactive

	// Relasi
	Courts           []Court           `gorm:"foreignKey:VenueID"`
	OperationalTimes []OperationalTime `gorm:"foreignKey:VenueID"`
	Photos           []PhotoVenue      `gorm:"foreignKey:VenueID"`
	Addons           []VenueAddon      `gorm:"foreignKey:VenueID"`
	Facilities       []Facility        `gorm:"many2many:venue_facilities;"`
	Policies         []Policy          `gorm:"many2many:venue_policies;"`
	Comments         []Comment         `gorm:"foreignKey:VenueID"`

	CreatedAt time.Time
	UpdatedAt time.Time
	DeletedAt gorm.DeletedAt `gorm:"index"`
}

type Address struct {
	ID        uint     `gorm:"primaryKey"`
	Province  string   `gorm:"size:100;not null"`
	City      string   `gorm:"size:100;not null"`
	District  string   `gorm:"size:100;not null"`
	Detail    string   `gorm:"type:text"`
	Latitude  *float64 `gorm:"type:decimal(10,8)"` // Untuk fitur cari lapangan terdekat didapat jika gmaps link diisi
	Longitude *float64 `gorm:"type:decimal(11,8)"` // Untuk fitur cari lapangan terdekat didapat jika gmaps link diisi
}

type Court struct {
	ID          uint    `gorm:"primaryKey"`
	VenueID     uint    `gorm:"not null;index"`
	Name        string  `gorm:"size:100;not null"` // Contoh: Lapangan A, Lapangan B
	Price       float64 `gorm:"not null"`
	Description *string
	IsActive    bool `gorm:"default:true"`
}

type OperationalTime struct {
	ID        uint   `gorm:"primaryKey"`
	VenueID   uint   `gorm:"not null;index"`
	DayOfWeek int    `gorm:"not null"`
	OpenTime  string `gorm:"size:10"`
	CloseTime string `gorm:"size:10"`
	IsClosed  bool   `gorm:"default:false"`
}

type PhotoVenue struct {
	ID        uint   `gorm:"primaryKey"`
	VenueID   uint   `gorm:"not null;index"`
	Link      string `gorm:"type:text;not null"`
	IsPrimary bool   `gorm:"default:false"`
	SortOrder int    `gorm:"default:0"`
}

// ==========================================
// GORM HOOKS
// ==========================================

// Hook BeforeCreate untuk PhotoVenue: Maksimal 10 foto per Venue
func (p *PhotoVenue) BeforeCreate(tx *gorm.DB) (err error) {
	var count int64
	tx.Model(&PhotoVenue{}).Where("venue_id = ?", p.VenueID).Count(&count)
	if count >= 10 {
		return errors.New("maksimal 10 foto untuk setiap lapangan")
	}
	return nil
}

// Hook di models/veneu.go
func (c *Court) AfterSave(tx *gorm.DB) (err error) {
	var minPrice float64

	// 1. Cari harga terendah dari semua court di venue yang sama
	err = tx.Model(&Court{}).
		Where("venue_id = ?", c.VenueID).
		Select("MIN(price)").
		Scan(&minPrice).Error

	if err != nil {
		return err
	}

	// 2. Update starting price di tabel Venue
	return tx.Model(&Venue{}).
		Where("id = ?", c.VenueID).
		Update("price", minPrice).Error
}
