package controllers

import (
	"backend/initializers"
	"backend/models"
	"backend/utils"
	"context"
	"encoding/json"
	"net/http"

	"github.com/gin-gonic/gin"
	"golang.org/x/oauth2" // Pastikan ini di-import
)

func GoogleLogin(c *gin.Context) {
	if initializers.GoogleOauthConfig == nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Konfigurasi Google OAuth belum disiapkan"})
		return
	}

	// Tambahkan AccessTypeOffline & ApprovalForce agar Google mereturn Refresh Token
	url := initializers.GoogleOauthConfig.AuthCodeURL(
		"state-token",
		oauth2.AccessTypeOffline,
		oauth2.ApprovalForce,
	)

	c.Redirect(http.StatusTemporaryRedirect, url)
}

func GoogleCallback(c *gin.Context) {
	// 1. Tangkap jika user menekan tombol "Cancel/Batal" di halaman persetujuan Google
	if errMsg := c.Query("error"); errMsg != "" {
		// Lempar kembali ke Next.js dengan pesan error di URL
		c.Redirect(http.StatusTemporaryRedirect, "http://localhost:3000/login?error=access_denied")
		return
	}

	code := c.Query("code")
	if code == "" {
		c.Redirect(http.StatusTemporaryRedirect, "http://localhost:3000/login?error=missing_code")
		return
	}

	// 2. Tukar code dengan token dari Google
	googleToken, err := initializers.GoogleOauthConfig.Exchange(context.Background(), code)
	if err != nil {
		c.Redirect(http.StatusTemporaryRedirect, "http://localhost:3000/login?error=failed_exchange_token")
		return
	}

	// 3. Ambil data profil dari Google
	resp, err := http.Get("https://www.googleapis.com/oauth2/v2/userinfo?access_token=" + googleToken.AccessToken)
	if err != nil {
		c.Redirect(http.StatusTemporaryRedirect, "http://localhost:3000/login?error=failed_get_userinfo")
		return
	}
	defer resp.Body.Close()

	var googleUser struct {
		ID    string `json:"id"`
		Email string `json:"email"`
		Name  string `json:"name"`
	}
	if err := json.NewDecoder(resp.Body).Decode(&googleUser); err != nil {
		c.Redirect(http.StatusTemporaryRedirect, "http://localhost:3000/login?error=failed_parse_user")
		return
	}

	// 4. Logika Database (Auto-Create atau Update)
	var user models.User
	result := initializers.DB.Where("email = ?", googleUser.Email).First(&user)

	if result.Error != nil {
		// User baru: Buat akun otomatis
		user = models.User{
			Email:        googleUser.Email,
			Name:         googleUser.Name,
			GoogleID:     googleUser.ID,
			RefreshToken: googleToken.RefreshToken, // Disimpan ke DB
		}

		if err := initializers.DB.Create(&user).Error; err != nil {
			c.Redirect(http.StatusTemporaryRedirect, "http://localhost:3000/login?error=failed_create_user")
			return
		}
	} else {
		// User lama: Update data terbaru
		updates := map[string]interface{}{
			"name":      googleUser.Name,
			"google_id": googleUser.ID,
		}

		// Update RefreshToken hanya jika Google mengirimkan yang baru
		if googleToken.RefreshToken != "" {
			updates["refresh_token"] = googleToken.RefreshToken
		}

		initializers.DB.Model(&user).Updates(updates)
	}

	// 5. Generate JWT Internal & Set Cookies
	err = utils.GenerateTokensAndSetCookies(c, user)
	if err != nil {
		c.Redirect(http.StatusTemporaryRedirect, "http://localhost:3000/login?error=failed_generate_token")
		return
	}

	// 6. Jika semua sukses, lempar ke halaman validate Next.js
	c.Redirect(http.StatusTemporaryRedirect, "http://localhost:3000/validate")
}