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
    "backend/dto"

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

	// 1. Cari user DAN ambil relasi Role-nya menggunakan Preload
	var user models.User
	if err := initializers.DB.Preload("Role").Where("email = ?", body.Email).First(&user).Error; err != nil {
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

	// 2. Kirimkan pesan sukses beserta Role user (misal: "admin", "customer")
	c.JSON(http.StatusOK, gin.H{
		"message": "Login berhasil",
		"role":    user.Role.Name, 
	})
}

func Logout(c *gin.Context) {
	// Cek environment untuk parameter 'secure' pada cookie, sama seperti di RefreshToken
	isProd := os.Getenv("APP_ENV") == "production"

	// 1. Hapus cookie Access Token ("Authorization")
	// Set value menjadi "" dan MaxAge menjadi -1 agar browser menghapusnya
	c.SetCookie("Authorization", "", -1, "/", "", isProd, true)

	// 2. Hapus cookie Refresh Token ("RefreshT")
	c.SetCookie("RefreshT", "", -1, "/", "", isProd, true)

	// 3. Kirim respons sukses
	c.JSON(http.StatusOK, gin.H{
		"message": "Berhasil logout",
	})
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


func GetMe(c *gin.Context) {
	userContext, exists := c.Get("user")
	
	// JIKA TIDAK LOGIN: Kembalikan 200 OK dengan user = null
	if !exists {
		c.JSON(http.StatusOK, gin.H{
			"user": nil,
		})
		return
	}

	// Lanjut seperti biasa jika ada user
	user, ok := userContext.(models.User)
	if !ok {
		c.JSON(http.StatusOK, gin.H{"user": nil})
		return
	}

	userResponse := dto.UserProfileResponse{
        Id:             user.ID,
		Name:           user.Name,
		ProfilePicture: user.Avatar,
	}

	// JIKA LOGIN: Kembalikan data user
	c.JSON(http.StatusOK, gin.H{
		"user": userResponse,
	})
}