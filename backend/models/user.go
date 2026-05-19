package models

import (
	"time"

	"gorm.io/gorm"
)

type User struct {
	ID           uint   `gorm:"primaryKey"`
	Email        string `gorm:"uniqueIndex;not null"`
	Password     string
	Name         string
	Phone        *string
	GoogleID     string `gorm:"uniqueIndex"`
	RefreshToken string
	Avatar *string
	IsActive bool `gorm:"default:true"`
	EmailVerifiedAt *time.Time

	RoleID uint `gorm:"not null"`
	Role   Role

	Permissions []Permission `gorm:"many2many:model_has_permissions;"`

	OwnerProfile    *Owner    `gorm:"foreignKey:UserID"`
	CustomerProfile *Customer `gorm:"foreignKey:UserID"`
	Bookings        []Booking `gorm:"foreignKey:UserID"`

	CreatedAt time.Time
	UpdatedAt time.Time
	DeletedAt gorm.DeletedAt `gorm:"index"`
}

func (u *User) HasPermission(permissionName string) bool {
	for _, p := range u.Permissions {
		if p.Name == permissionName {
			return true
		}
	}

	if u.Role.ID != 0 {
		return u.Role.HasPermission(permissionName)
	}

	return false
}