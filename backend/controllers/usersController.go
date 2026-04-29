package controllers

import (
	"backend/initializers"
	"backend/models"
	"backend/utils"
	"backend/validators"
	"net/http"
	"os"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

// func SignUp(c *gin.Context) {
// 	var body validators.SignUpInput

// 	// Validasi input
// 	if err := c.ShouldBindJSON(&body); err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"error": utils.FormatValidationError(err),
// 		})
// 		return
// 	}

// 	// Cek email sudah dipakai
// 	var existingUser models.User
// 	initializers.DB.Where("email = ?", body.Email).First(&existingUser)

// 	if existingUser.ID != 0 {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"error": "Email sudah digunakan",
// 		})
// 		return
// 	}

// 	// Hash password
// 	hash, err := bcrypt.GenerateFromPassword([]byte(body.Password), 10)
// 	if err != nil {
// 		c.JSON(http.StatusInternalServerError, gin.H{
// 			"error": "Gagal memproses password",
// 		})
// 		return
// 	}

// 	// Simpan user
// 	user := models.User{
// 		Email:    body.Email,
// 		Password: string(hash),
// 	}

// 	result := initializers.DB.Create(&user)
// 	if result.Error != nil {
// 		c.JSON(http.StatusInternalServerError, gin.H{
// 			"error": "Gagal membuat akun",
// 		})
// 		return
// 	}

// 	// Response sukses
// 	c.JSON(http.StatusOK, gin.H{
// 		"message": "Akun berhasil dibuat",
// 	})
// }

func SignUp(c *gin.Context) {
    var body validators.SignUpInput

    if err := c.ShouldBindJSON(&body); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": utils.FormatValidationError(err)})
        return
    }

    // Cek apakah email sudah ada (Gunakan RowsAffected agar lebih efisien)
    var user models.User
    checkEmail := initializers.DB.Where("email = ?", body.Email).First(&user)
    if checkEmail.RowsAffected > 0 {
        c.JSON(http.StatusConflict, gin.H{"error": "Email sudah terdaftar"})
        return
    }

    // Hash password
    hash, err := bcrypt.GenerateFromPassword([]byte(body.Password), 10)
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memproses password"})
        return
    }

    // Simpan user
    newUser := models.User{
        Email:    body.Email,
        Password: string(hash),
        // Jika ada field Name di SignUpInput, tambahkan di sini
    }

    if err := initializers.DB.Create(&newUser).Error; err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat akun"})
        return
    }

    c.JSON(http.StatusCreated, gin.H{"message": "Registrasi berhasil"})
}

// func Login(c *gin.Context) {
// 	var body validators.SignUpInput

// 	if err := c.ShouldBindJSON(&body); err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"error": utils.FormatValidationError(err),
// 		})
// 		return
// 	}

// 	var user models.User
// 	result := initializers.DB.First(&user, "email = ?", body.Email)

// 	if result.Error != nil || user.ID == 0 {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"error": "Email atau password salah",
// 		})
// 		return
// 	}

// 	err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(body.Password))
// 	if err != nil {
// 		c.JSON(http.StatusBadRequest, gin.H{
// 			"error": "Email atau password salah",
// 		})
// 		return
// 	}

// 	secret := os.Getenv("SECRET")
// 	if secret == "" {
// 		c.JSON(http.StatusInternalServerError, gin.H{
// 			"error": "SECRET belum diset",
// 		})
// 		return
// 	}

// 	accessExpStr := os.Getenv("ACCESS_TOKEN")
// 	refreshExpStr := os.Getenv("REFRESH_TOKEN")

// 	accessExpInt, err := strconv.Atoi(accessExpStr)
// 	if err != nil {
// 		accessExpInt = 30
// 	}

// 	refreshExpInt, err := strconv.Atoi(refreshExpStr)
// 	if err != nil {
// 		refreshExpInt = 10080
// 	}

// 	accessClaims := jwt.RegisteredClaims{
// 		Subject:   fmt.Sprint(user.ID),
// 		ExpiresAt: jwt.NewNumericDate(time.Now().Add(time.Duration(accessExpInt) * time.Minute)),
// 		IssuedAt:  jwt.NewNumericDate(time.Now()),
// 	}

// 	refreshClaims := jwt.RegisteredClaims{
// 		Subject:   fmt.Sprint(user.ID),
// 		ExpiresAt: jwt.NewNumericDate(time.Now().Add(time.Duration(refreshExpInt) * time.Minute)),
// 		IssuedAt:  jwt.NewNumericDate(time.Now()),
// 	}

// 	accessToken := jwt.NewWithClaims(jwt.SigningMethodHS256, accessClaims)
// 	refreshToken := jwt.NewWithClaims(jwt.SigningMethodHS256, refreshClaims)

// 	accessTokenString, err := accessToken.SignedString([]byte(secret))
// 	if err != nil {
// 		c.JSON(http.StatusInternalServerError, gin.H{
// 			"error": "Gagal membuat token",
// 		})
// 		return
// 	}

// 	refreshTokenString, err := refreshToken.SignedString([]byte(secret))
// 	if err != nil {
// 		c.JSON(http.StatusInternalServerError, gin.H{
// 			"error": "Gagal membuat token",
// 		})
// 		return
// 	}

// 	c.SetSameSite(http.SameSiteLaxMode)
// 	c.SetCookie("Authorization", accessTokenString, accessExpInt * 60, "", "", false, true)
// 	c.SetCookie("RefreshT", refreshTokenString, refreshExpInt * 60, "", "", false, true)

// 	c.JSON(http.StatusOK, gin.H{
// 		"message": "success",
// 	})
// }

func Login(c *gin.Context) {
    var body validators.SignUpInput // Asumsi SignUpInput punya field Email & Password

    if err := c.ShouldBindJSON(&body); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": utils.FormatValidationError(err)})
        return
    }

    // Cari user
    var user models.User
    if err := initializers.DB.Where("email = ?", body.Email).First(&user).Error; err != nil {
        c.JSON(http.StatusUnauthorized, gin.H{"error": "Email atau password salah"})
        return
    }

    // Cek apakah user mendaftar lewat Google (tidak punya password)
    if user.Password == "" && user.GoogleID != "" {
        c.JSON(http.StatusUnauthorized, gin.H{"error": "Akun ini terdaftar via Google. Silakan login dengan Google."})
        return
    }

    // Verifikasi password
    if err := bcrypt.CompareHashAndPassword([]byte(user.Password), []byte(body.Password)); err != nil {
        c.JSON(http.StatusUnauthorized, gin.H{"error": "Email atau password salah"})
        return
    }

    // GUNAKAN HELPER (Sama dengan Google Login)
    if err := utils.GenerateTokensAndSetCookies(c, user); err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat sesi"})
        return
    }

    c.JSON(http.StatusOK, gin.H{"message": "Login berhasil"})
}

func Validate(c *gin.Context) {
	c.JSON(http.StatusOK, gin.H{
		"message": "I'm Logged in",
	})
}


// func RefreshToken(c *gin.Context) {
// 	refreshToken, err := c.Cookie("RefreshT")
// 	if err != nil {
// 		c.AbortWithStatus(http.StatusUnauthorized)
// 		return
// 	}

// 	token, err := jwt.ParseWithClaims(refreshToken, &jwt.RegisteredClaims{}, func(token *jwt.Token) (any, error) {
// 		return []byte(os.Getenv("SECRET")), nil
// 	})

// 	if err != nil || !token.Valid {
// 		c.AbortWithStatus(http.StatusUnauthorized)
// 		return
// 	}

// 	claims := token.Claims.(*jwt.RegisteredClaims)

// 	accessExpStr := os.Getenv("ACCESS_TOKEN")

// 	accessExpInt, err := strconv.Atoi(accessExpStr)
// 	if err != nil {
// 		accessExpInt = 30
// 	}

// 	// buat access token baru
// 	newAccessClaims := jwt.RegisteredClaims{
// 		Subject:   claims.Subject,
// 		ExpiresAt: jwt.NewNumericDate(time.Now().Add(time.Duration(accessExpInt) * time.Minute)),
// 		IssuedAt:  jwt.NewNumericDate(time.Now()),
// 	}

// 	newToken, _ := jwt.NewWithClaims(jwt.SigningMethodHS256, newAccessClaims).
// 		SignedString([]byte(os.Getenv("SECRET")))

// 	c.SetCookie("Authorization", newToken, accessExpInt * 60, "", "", false, true)

// 	c.JSON(200, gin.H{
// 		"message": "token refreshed",
// 	})
// }

func RefreshToken(c *gin.Context) {
    // 1. Ambil Refresh Token dari Cookie
    cookie, err := c.Cookie("RefreshT")
    if err != nil {
        c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Sesi berakhir, silakan login ulang"})
        return
    }

    // 2. Parse Token
    token, err := jwt.Parse(cookie, func(token *jwt.Token) (interface{}, error) {
        return []byte(os.Getenv("SECRET")), nil
    })

    if err != nil || !token.Valid {
        c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "Token tidak valid"})
        return
    }

    // 3. Ambil Subject (User ID)
    claims, ok := token.Claims.(jwt.MapClaims)
    if !ok {
        c.AbortWithStatus(http.StatusUnauthorized)
        return
    }
    userID := claims["sub"].(string)

    // 4. Buat Access Token baru saja
    accessExpInt, _ := strconv.Atoi(os.Getenv("ACCESS_TOKEN"))
    if accessExpInt == 0 { accessExpInt = 30 }

    newAccessClaims := jwt.RegisteredClaims{
        Subject:   userID,
        ExpiresAt: jwt.NewNumericDate(time.Now().Add(time.Duration(accessExpInt) * time.Minute)),
        IssuedAt:  jwt.NewNumericDate(time.Now()),
    }

    newToken, err := jwt.NewWithClaims(jwt.SigningMethodHS256, newAccessClaims).SignedString([]byte(os.Getenv("SECRET")))
    if err != nil {
        c.AbortWithStatus(http.StatusInternalServerError)
        return
    }

    // 5. Set Cookie Authorization baru
    isProd := os.Getenv("APP_ENV") == "production"
    c.SetCookie("Authorization", newToken, accessExpInt*60, "/", "", isProd, true)

    c.JSON(http.StatusOK, gin.H{"message": "Token berhasil diperbarui"})
}