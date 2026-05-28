package dto

type UserProfileResponse struct {
	Id			 uint    `json:"id"`
	Name           string  `json:"name"`
	ProfilePicture *string `json:"profilePicture"` // Pointer string agar bisa bernilai null
}