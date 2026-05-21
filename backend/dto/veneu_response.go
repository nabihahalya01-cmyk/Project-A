package dto

type PopularVenueResponse struct {
	ID       uint    `json:"id"`
	Name     string  `json:"name"`
	Price    float64 `json:"price"`
	Rating   float32 `json:"rating"`
	Category string  `json:"category"`
	City     string  `json:"city"`
	District string  `json:"district"`
	Photo    string  `json:"thumbnail"`
	Slug     string  `json:"slug"`
}


type VenueCardResponse struct {
	ID            uint    `json:"id"`
	Slug          string  `json:"slug"`
	Name          string  `json:"name"`
	Thumbnail     string  `json:"thumbnail"`
	Rating        float32 `json:"rating"`
	StartingPrice float64 `json:"price"`
	PriceUnit     string  `json:"price_unit"`
	City          string  `json:"city"`
	District      string  `json:"district"`
	CapacityPeople int    `json:"capacity_people"`
	IsAvailable   bool    `json:"is_available"`
	OpenTime      string  `json:"open_time"`
	CloseTime     string  `json:"close_time"`
	Category      string  `json:"category"`
	Cabor         CaborMiniResponse `json:"cabor"`
	Brand         BrandMiniResponse `json:"brand"`
}

type CaborMiniResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`
}

type BrandMiniResponse struct {
	ID   uint    `json:"id"`
	Name string  `json:"name"`
	Logo *string `json:"logo"`
}