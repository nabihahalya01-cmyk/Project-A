package middleware

import (
	"backend/initializers"
	"backend/models"
	"log"
	"net/http"
	"os"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

type MyCustomClaims struct {
	Foo string `json:"foo"`
	jwt.RegisteredClaims
}

// func RequireAuth(c *gin.Context) {
// 	tokenString, err := c.Cookie("Authorization")

// 	if err != nil {
// 		c.AbortWithStatus(http.StatusUnauthorized)
// 	}

// 	token, err := jwt.ParseWithClaims(tokenString, &MyCustomClaims{}, func(token *jwt.Token) (any, error) {
// 		return []byte(os.Getenv("SECRET")), nil
// 	}, jwt.WithLeeway(5*time.Second))
	
// 	if err != nil {
// 		log.Fatal(err)
// 	} else if claims, ok := token.Claims.(*MyCustomClaims); ok {
// 		if claims.ExpiresAt != nil && claims.ExpiresAt.Time.Before(time.Now()) {
// 			c.AbortWithStatus(http.StatusUnauthorized)
// 			return
// 		}

// 		var user models.User
// 		initializers.DB.First(&user, claims.Subject)
// 		if user.ID == 0 {
// 			c.AbortWithStatus(http.StatusUnauthorized)
// 			return
// 		}

// 		c.Set("user", user)


// 		c.Next()
// 	} else {
// 		c.AbortWithStatus(http.StatusUnauthorized)
// 	}
// }

func RequireAuth(c *gin.Context) {
	tokenString, err := c.Cookie("Authorization")
	if err != nil {
		c.AbortWithStatus(http.StatusUnauthorized)
		return
	}

	secret := os.Getenv("SECRET")
	if secret == "" {
		c.AbortWithStatus(http.StatusInternalServerError)
		return
	}

	token, err := jwt.ParseWithClaims(tokenString, &MyCustomClaims{}, func(token *jwt.Token) (any, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, jwt.ErrSignatureInvalid
		}
		return []byte(secret), nil
	})

	if err != nil || !token.Valid {
		log.Println("JWT error:", err)
		c.AbortWithStatus(http.StatusUnauthorized)
		return
	}

	claims, ok := token.Claims.(*MyCustomClaims)
	if !ok {
		c.AbortWithStatus(http.StatusUnauthorized)
		return
	}

	// ambil user
	var user models.User
	result := initializers.DB.First(&user, claims.Subject)

	if result.Error != nil || user.ID == 0 {
		c.AbortWithStatus(http.StatusUnauthorized)
		return
	}
	
	c.Set("user", user)
	c.Next()
}