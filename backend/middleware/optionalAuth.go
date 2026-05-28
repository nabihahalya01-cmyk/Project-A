package middleware

import (
	"backend/initializers"
	"backend/models"
	"log"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

// OptionalAuth mengecek token, jika valid memasukkan user ke context.
// Jika tidak valid/tidak ada, request tetap dilanjutkan tanpa user di context.
func OptionalAuth(c *gin.Context) {
	tokenString, err := c.Cookie("Authorization")
	// Jika tidak ada cookie, biarkan lewat (jangan Abort)
	if err != nil || tokenString == "" {
		c.Next()
		return
	}

	secret := os.Getenv("SECRET")
	if secret == "" {
		c.Next()
		return
	}

	token, err := jwt.ParseWithClaims(tokenString, &MyCustomClaims{}, func(token *jwt.Token) (any, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, jwt.ErrSignatureInvalid
		}
		return []byte(secret), nil
	})

	// Jika token tidak valid / expired, biarkan lewat
	if err != nil || !token.Valid {
		log.Println("JWT OptionalAuth error:", err)
		c.Next()
		return
	}

	claims, ok := token.Claims.(*MyCustomClaims)
	if !ok {
		c.Next()
		return
	}

	// Ambil user
	var user models.User
	result := initializers.DB.
		Preload("Role").
		First(&user, claims.Subject)

	// Jika user di database tidak ketemu, biarkan lewat
	if result.Error != nil || user.ID == 0 {
		c.Next()
		return
	}

	// Jika SEMUA BERHASIL, set user ke context
	c.Set("user", user)
	c.Next()
}