package utils

import (
	"errors"
	"strings"

	"github.com/go-playground/validator/v10"
)

func FormatValidationError(err error) map[string]string {
	var ve validator.ValidationErrors
	out := make(map[string]string)

	if errors.As(err, &ve) {
		for _, fe := range ve {
			field := strings.ToLower(fe.Field())

			switch fe.Tag() {
			case "required":
				out[field] = field + " wajib diisi"
			case "email":
				out[field] = field + " harus berupa email yang valid"
			case "min":
				out[field] = field + " minimal " + fe.Param() + " karakter"
			default:
				out[field] = field + " tidak valid"
			}
		}
	}

	return out
}