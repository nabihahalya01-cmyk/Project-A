package main

import (
	"backend/controllers"
	"backend/initializers"
	"backend/seeders"
	"backend/middleware"
	"time"

	"github.com/gin-contrib/cors"

	"github.com/gin-gonic/gin"
)

func init() {
	initializers.LoadEnvVariables()
	initializers.InitGoogleConfig()
	initializers.ConnectToDb()
	initializers.InitCron()

	// ==========================================
	// AREA MIGRATE & SEEDER (Comment Jika Tidak Digunakan)
	// ==========================================	
	initializers.SyncDatabase()
	seeders.RunSeeder(initializers.DB)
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

	// Pastikan package controllers sudah di-import

	api := router.Group("/api")
	{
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
		
		// Route untuk Venue (Bisa diakses tanpa login JWT)
		api.GET("/venues", controllers.GetVenues)
		api.GET("/venues/:id", controllers.GetVenueDetail)
		api.GET("/venues/:id/slots", controllers.GetAvailableSlots)

		api.GET("/payment-methods", controllers.GetActivePaymentMethods)
	}

	router.Run()
}

// package main

// import (
// 	"backend/initializers"
// 	"backend/routes"
// 	// "backend/seeders"	
// 	"time"

// 	"github.com/gin-contrib/cors"
// 	"github.com/gin-gonic/gin"
// )

// func init() {
// 	initializers.LoadEnvVariables()
// 	initializers.InitGoogleConfig()
// 	initializers.ConnectToDb()
// 	initializers.InitCron()

// 	// ==========================================
// 	// MIGRATION & SEEDER
// 	// ==========================================
// 	// initializers.SyncDatabase()
// 	// seeders.RunSeeder(initializers.DB)
// }

// func main() {

// 	router := gin.Default()

// 	// ==========================================
// 	// CORS
// 	// ==========================================
// 	router.Use(cors.New(cors.Config{
// 		AllowOrigins:     []string{"http://localhost:3000"},
// 		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
// 		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization", "Accept"},
// 		ExposeHeaders:    []string{"Content-Length"},
// 		AllowCredentials: true,
// 		MaxAge:           12 * time.Hour,
// 	}))

// 	// ==========================================
// 	// HEALTH CHECK
// 	// ==========================================
// 	router.GET("/ping", func(c *gin.Context) {
// 		c.JSON(200, gin.H{
// 			"message": "pong",
// 		})
// 	})

// 	// ==========================================
// 	// REGISTER ROUTES
// 	// ==========================================

// 	routes.AuthRoutes(router)

// 	api := router.Group("/api")
// 	{
// 		routes.VenueRoutes(api)
// 		routes.PaymentRoutes(api)
// 		routes.CaborRoutes(api)
// 	}

// 	router.Run()
// }