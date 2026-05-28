package services

import (
	"errors"
	"backend/initializers"
	"backend/models"
)
func ValidateOperationalTimeOwner(
	venueID *uint,
	sharedCourtID *uint,
) error {

	if venueID != nil && sharedCourtID != nil {
		return errors.New(
			"operational time hanya boleh milik venue atau shared court",
		)
	}

	if venueID == nil && sharedCourtID == nil {
		return errors.New(
			"operational time harus milik venue atau shared court",
		)
	}

	return nil
}


func CreateOperationalTime(
	operationalTime *models.OperationalTime,
) error {

	if err := ValidateOperationalTimeOwner(
		operationalTime.VenueID,
		operationalTime.SharedCourtID,
	); err != nil {
		return err
	}

	return initializers.DB.Create(operationalTime).Error
}