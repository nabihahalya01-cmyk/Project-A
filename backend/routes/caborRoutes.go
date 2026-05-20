package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func CaborRoutes(api *gin.RouterGroup) {

	cabor := api.Group("/cabors")
	{
		cabor.GET("", controllers.GetCabors)
		cabor.PUT("/:id", controllers.UpdateCabor)
		cabor.DELETE("/:id", controllers.DeleteCabor)
	}
}