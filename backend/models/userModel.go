package models

type User struct {
	ID           uint   `gorm:"primaryKey"`
	Email        string `gorm:"uniqueIndex;not null"`
	Password     string
	Name         string
	Phone        *string
	GoogleID     string `gorm:"uniqueIndex"`
	RefreshToken string

	RoleID uint `gorm:"not null"`
	Role   Role

	Permissions []Permission `gorm:"many2many:model_has_permissions;"`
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