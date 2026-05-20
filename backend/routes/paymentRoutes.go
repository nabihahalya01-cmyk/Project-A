package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func PaymentRoutes(api *gin.RouterGroup) {

	payment := api.Group("/payment-methods")
	{
		payment.GET("", controllers.GetActivePaymentMethods)
	}
}