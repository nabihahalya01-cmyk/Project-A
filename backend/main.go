package main

import (
	"backend/initializers"
	"backend/routes"
	"backend/seeders"	
	"time"
	"backend/controllers"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func init() {
	initializers.LoadEnvVariables()
	initializers.InitGoogleConfig()
	initializers.ConnectToDb()
	initializers.InitCron()

	// ==========================================
	// MIGRATION & SEEDER
	// ==========================================
	initializers.SyncDatabase()
	seeders.RunSeeder(initializers.DB)
}

func main() {

	router := gin.Default()

	// ==========================================
	// CORS
	// ==========================================
	router.Use(cors.New(cors.Config{
		AllowOrigins:     []string{"http://localhost:3000"},
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization", "Accept"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	// ==========================================
	// HEALTH CHECK
	// ==========================================
	router.GET("/ping", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"message": "pong",
		})
	})

	// ==========================================
	// REGISTER ROUTES
	// ==========================================

	router.POST("/upload-test", controllers.UploadTest)

	api := router.Group("/api")
	{
		routes.AuthRoutes(api)
		routes.BookingRoutes(api)
		routes.VenueRoutes(api)
		routes.PaymentRoutes(api)
		routes.CategoryRoutes(api)
		routes.OwnerVenueRoutes(api)
	}

	router.Run()
}