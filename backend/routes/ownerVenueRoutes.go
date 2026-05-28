package routes

import (
	"backend/controllers"
	"backend/middleware"

	"github.com/gin-gonic/gin"
)

func OwnerVenueRoutes(api *gin.RouterGroup) {

	venue := api.Group("/owner/venues")
	venue.Use(
		middleware.RequireAuth,
		middleware.RequireOwner,
	)
	{
		venue.GET("", controllers.GetOwnerVenues)
		venue.GET("/:id", controllers.GetOwnerVenueDetail)

		// =========================
		// CREATE
		// =========================
		venue.POST("", controllers.CreateOwnerVenue)

		// =========================
		// UPDATE
		// =========================
		venue.PUT("/:id", controllers.UpdateOwnerVenue)

		// =========================
		// DELETE
		// =========================
		venue.DELETE("/:id", controllers.DeleteOwnerVenue)
	}
}