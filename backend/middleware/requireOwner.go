package middleware

import (
	"net/http"
	"github.com/gin-gonic/gin"
	"backend/models"
)

func RequireOwner(c *gin.Context) {

    userData, exists := c.Get("user")

    if !exists {
        c.AbortWithStatus(http.StatusUnauthorized)
        return
    }

    user := userData.(models.User)

    if user.Role.Name != "owner" {
        c.AbortWithStatus(http.StatusForbidden)
        return
    }

    c.Next()
}