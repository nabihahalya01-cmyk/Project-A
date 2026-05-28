package routes

import (
	"backend/controllers"

	"github.com/gin-gonic/gin"
)

func CategoryRoutes(api *gin.RouterGroup) {

	category := api.Group("/categories")
	{
		category.GET("", controllers.GetCategories)
		category.GET("/type-categories", controllers.GetTypeCategories)
		category.PUT("/:id", controllers.UpdateCategory)
		category.DELETE("/:id", controllers.DeleteCategory)
	}
}