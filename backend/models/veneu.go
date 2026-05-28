package models

import (
	"errors" // Ditambahkan untuk error handling di Hook
	"time"

	"gorm.io/gorm"
)

type Venue struct {
	ID uint `gorm:"primaryKey"`

	BrandID uint
	Brand   Brand `gorm:"foreignKey:BrandID"`

	// FK ke Field
	FieldID *uint
	Field   *Field `gorm:"foreignKey:FieldID"`

	AddressID *uint
    Address   *Address `gorm:"foreignKey:AddressID"`

	CategoryID uint
	Category   Category `gorm:"foreignKey:CategoryID"`

	Name string
	Slug string `gorm:"unique"`

	BookingType string
	IsFeatured  bool

	TotalReview uint
	ViewCount   uint
	PopularScore float64

	PhoneNumber *string
	Instagram   *string
	Whatsapp    *string

	Price          int
	Discount       int
	CapacityPeople int
	Rating         float64
	Description    string

	GmapsLink *string
	Status string `gorm:"default:ACTIVE"`

	// RELATIONS
	Courts           []Court           `gorm:"foreignKey:VenueID"`
	OperationalTimes []OperationalTime `gorm:"foreignKey:VenueID"`
	Photos           []PhotoVenue      `gorm:"foreignKey:VenueID"`
	VenueAddons      []VenueAddon      `gorm:"foreignKey:VenueID"`

	Facilities []Facility `gorm:"many2many:venue_facilities;"`
	Policies   []Policy   `gorm:"many2many:venue_policies;"`

	Comments []Comment `gorm:"foreignKey:VenueID"`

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

	CreatedAt time.Time
	UpdatedAt time.Time
	DeletedAt gorm.DeletedAt `gorm:"index"`
}

type Court struct {
	ID uint `gorm:"primaryKey"`

	VenueID uint
	Venue   Venue `gorm:"foreignKey:VenueID"`

	SharedCourtID *uint
    SharedCourt *SharedCourt `gorm:"foreignKey:SharedCourtID"`

	Name  string
	Price int
	Status string `gorm:"default:ACTIVE"`

	CreatedAt time.Time
	UpdatedAt time.Time
	DeletedAt gorm.DeletedAt `gorm:"index"`
}

type SharedCourt struct {
    ID uint `gorm:"primaryKey"`

    FieldID uint
    Field Field `gorm:"foreignKey:FieldID"`

    Name string

    Courts []Court `gorm:"foreignKey:SharedCourtID"`

    OperationalTimes []OperationalTime `gorm:"foreignKey:SharedCourtID"`

	Status string `gorm:"default:ACTIVE"`

    CreatedAt time.Time
    UpdatedAt time.Time
    DeletedAt gorm.DeletedAt `gorm:"index"`
}

type OperationalTime struct {
	ID        uint   `gorm:"primaryKey"`
	SharedCourtID *uint
    SharedCourt *SharedCourt `gorm:"foreignKey:SharedCourtID"`

    VenueID *uint
    Venue *Venue `gorm:"foreignKey:VenueID"`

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

type Field struct {
	ID uint `gorm:"primaryKey"`

	BrandID uint
	Brand   Brand `gorm:"foreignKey:BrandID"`

	Name string
	Slug string `gorm:"unique"`

	AddressID uint
	Address   Address `gorm:"foreignKey:AddressID"`

	Description *string
	IsActive    bool

	// RELATION
	Venues []Venue `gorm:"foreignKey:FieldID"`

	SharedCourts []SharedCourt `gorm:"foreignKey:FieldID"`

	CreatedAt time.Time
	UpdatedAt time.Time
	DeletedAt gorm.DeletedAt `gorm:"index"`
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
	var minPrice int

	// cari harga court termurah dalam venue yang sama
	err = tx.Model(&Court{}).
		Where("venue_id = ?", c.VenueID).
		Select("MIN(price)").
		Scan(&minPrice).Error

	if err != nil {
		return err
	}

	// update starting price di tabel venues
	return tx.Model(&Venue{}).
		Where("id = ?", c.VenueID).
		Update("price", minPrice).Error
}