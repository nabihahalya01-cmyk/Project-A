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


func SignUp(c *gin.Context) {
	var body validators.SignUpInput

	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": utils.FormatValidationError(err)})
		return
	}

	// 1. Cek apakah email sudah ada
	var user models.User
	checkEmail := initializers.DB.Where("email = ?", body.Email).First(&user)
	if checkEmail.RowsAffected > 0 {
		c.JSON(http.StatusConflict, gin.H{"error": "Email sudah terdaftar"})
		return
	}

	// 2. Ambil Role Default untuk User Baru (Misal: "user" atau "customer")
	var defaultRole models.Role
	if err := initializers.DB.Where("name = ?", "customer").First(&defaultRole).Error; err != nil {
		// Jika role "user" belum ada di database (mungkin lupa jalankan seeder)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Konfigurasi role sistem bermasalah"})
		return
	}

	// 3. Hash password
	hash, err := bcrypt.GenerateFromPassword([]byte(body.Password), 10)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memproses password"})
		return
	}

	// 4. Simpan user dengan RoleID dan GoogleID unik
	newUser := models.User{
		Email:    body.Email,
		Password: string(hash),
		Name: body.Name, 
		RoleID:   defaultRole.ID,
		GoogleID: "local-" + body.Email, 
	}

    if body.Phone != "" {
        newUser.Phone = &body.Phone
    }

	if err := initializers.DB.Create(&newUser).Error; err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal membuat akun"})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Registrasi berhasil"})
}

func Login(c *gin.Context) {
    var body validators.LoginInput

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
    // 1. Ambil ID user dari context yang sudah di-set middleware
    userData, exists := c.Get("user")
    if !exists {
        c.AbortWithStatus(http.StatusUnauthorized)
        return
    }
    user := userData.(models.User)

    // 2. Query ulang user dengan Preload Role dan Permission
    // Menggunakan Preload agar data relasi ikut terambil
    var fullUser models.User
    err := initializers.DB.Preload("Role.Permissions").First(&fullUser, user.ID).Error
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": "Gagal memuat data user"})
        return
    }

    // 3. Format data Role dan Permission untuk dikirim
    var permissions []string
    for _, p := range fullUser.Role.Permissions {
        permissions = append(permissions, p.Name) // Misalnya nama permission: "create_booking"
    }

    c.JSON(http.StatusOK, gin.H{
        "message": "I'm Logged in",
        "user": gin.H{
            "id":    fullUser.ID,
            "name":  fullUser.Name,
            "email": fullUser.Email,
            "role":  fullUser.Role.Name, // Misal: "ADMIN" atau "CUSTOMER"
            "permissions": permissions,  // Array list permission
        },
    })
}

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