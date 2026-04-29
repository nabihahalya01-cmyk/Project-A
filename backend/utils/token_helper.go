package utils

import (
	"backend/models"
	"fmt"
	"net/http"
	"os"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
)

func GenerateTokensAndSetCookies(c *gin.Context, user models.User) error {
	secret := os.Getenv("SECRET")
	
	// Tambahkan default value jika env tidak ditemukan/error
	accessExpInt, err := strconv.Atoi(os.Getenv("ACCESS_TOKEN"))
	if err != nil {
		accessExpInt = 30 // default 30 menit
	}
	
	refreshExpInt, err := strconv.Atoi(os.Getenv("REFRESH_TOKEN"))
	if err != nil {
		refreshExpInt = 10080 // default 7 hari
	}

	// 1. Buat Claims
	accessClaims := jwt.RegisteredClaims{
		Subject:   fmt.Sprint(user.ID),
		ExpiresAt: jwt.NewNumericDate(time.Now().Add(time.Duration(accessExpInt) * time.Minute)),
		IssuedAt:  jwt.NewNumericDate(time.Now()),
	}

	refreshClaims := jwt.RegisteredClaims{
		Subject:   fmt.Sprint(user.ID),
		ExpiresAt: jwt.NewNumericDate(time.Now().Add(time.Duration(refreshExpInt) * time.Minute)),
		IssuedAt:  jwt.NewNumericDate(time.Now()),
	}

	// 2. Generate Token Strings
	accessTokenString, err := jwt.NewWithClaims(jwt.SigningMethodHS256, accessClaims).SignedString([]byte(secret))
	if err != nil {
		return err // Kembalikan error agar ditangani Controller
	}

	refreshTokenString, err := jwt.NewWithClaims(jwt.SigningMethodHS256, refreshClaims).SignedString([]byte(secret))
	if err != nil {
		return err
	}

	// 3. Konfigurasi Cookie
	isProd := os.Getenv("APP_ENV") == "production"
	
	c.SetSameSite(http.SameSiteLaxMode)
	
	// Parameter: Name, Value, MaxAge (detik), Path, Domain, Secure, HttpOnly
	c.SetCookie("Authorization", accessTokenString, accessExpInt*60, "/", "", isProd, true)
	c.SetCookie("RefreshT", refreshTokenString, refreshExpInt*60, "/", "", isProd, true)

	return nil // Wajib ada karena fungsi return error
}