package routes

import (
	"backend/controllers"
	"backend/middleware"

	"github.com/gin-gonic/gin"
)

func BookingRoutes(api *gin.RouterGroup) {
    bookingRoutes := api.Group("/bookings")

    bookingRoutes.Use(middleware.RequireAuth) 
    {
        bookingRoutes.POST("", controllers.CreateBooking)

        bookingRoutes.GET(
            "/:bookingId/payment",
            controllers.GetBookingPayment,
        )
    }
}