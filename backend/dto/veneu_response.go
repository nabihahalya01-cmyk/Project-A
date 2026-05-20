package dto

type PopularVenueResponse struct {
	ID       uint    `json:"id"`
	Name     string  `json:"name"`
	Price    float64 `json:"price"`
	Rating   float32 `json:"rating"` // ubah ini
	Category string  `json:"category"`
	City     string  `json:"city"`
	District string  `json:"district"`
	Photo    string  `json:"photo"`
	Slug     string  `json:"slug"`
}