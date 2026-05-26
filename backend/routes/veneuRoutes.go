package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func VenueRoutes(api *gin.RouterGroup) {

	venue := api.Group("/venues")
	{
		venue.GET("", controllers.GetVenueListings)
		venue.GET("/popular", controllers.GetPopularVenues)
		venue.GET("/:slug", controllers.GetVenueDetail)
		venue.GET("/:slug/slots", controllers.GetAvailableSlots)
	}
}