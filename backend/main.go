package main

import (
	"backend/controllers"
	"backend/initializers"
	"backend/middleware"
	"time"

	"github.com/gin-contrib/cors"

	"github.com/gin-gonic/gin"
)

func init() {
	initializers.LoadEnvVariables()
	initializers.InitGoogleConfig()
	initializers.ConnectToDb()

	// ==========================================
	// AREA MIGRATE & SEEDER (Comment Jika Tidak Digunakan)
	// ==========================================	
	// initializers.SyncDatabase()
	// seeders.RunSeeder(initializers.DB)
}

func main() {

	router := gin.Default()

	router.Use(cors.New(cors.Config{
        AllowOrigins:     []string{"http://localhost:3000"}, // URL Next.js kamu
        AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
        AllowHeaders:     []string{"Origin", "Content-Type", "Authorization", "Accept"},
        ExposeHeaders:    []string{"Content-Length"},
        AllowCredentials: true, // SANGAT PENTING agar Cookie (RefreshT & Authorization) bisa masuk
        MaxAge:           12 * time.Hour,
    }))

	router.GET("/ping", func(c *gin.Context) {
		c.JSON(200, gin.H{
		"message": "pong",
		})
	})

	router.GET("/validate", middleware.RequireAuth, controllers.Validate)

	router.POST("/signup", controllers.SignUp)

	router.POST("/login", controllers.Login)

	router.POST("/refresh", controllers.RefreshToken)

	// Endpoint ini dipanggil oleh tombol "Login with Google" di Next.js
	router.GET("/auth/google/login", controllers.GoogleLogin)
	// Endpoint ini dipanggil otomatis oleh Google setelah user memilih akun
	router.GET("/auth/google/callback", controllers.GoogleCallback)

	router.Run()
}