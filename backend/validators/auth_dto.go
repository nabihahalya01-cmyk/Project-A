package validators

type SignUpInput struct {
	Name     string `json:"name" binding:"required,min=3"`
	Phone    string `json:"phone" binding:"omitempty,numeric,min=10,max=14"`
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required,min=8"`
}

type LoginInput struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required,min=6"`
}