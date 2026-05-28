package dto

// ============================
// Venue Popular Response
// ============================

type PopularVenueResponse struct {
	ID          uint                 `json:"id"`
	Name        string               `json:"name"`
	Price       int                  `json:"price"`   // int
	Rating      float64              `json:"rating"`  // float64
	BookingType string               `json:"booking_type"`
	Slug        string               `json:"slug"`
	Photo       string               `json:"photo"`
	City        string               `json:"city"`
	District    string               `json:"district"`

	Category CategoryMiniResponse `json:"category"`
}

// ============================
// Venue Card Response
// ============================

type VenueCardResponse struct {
	ID             uint                 `json:"id"`
	Slug           string               `json:"slug"`
	Name           string               `json:"name"`
	Thumbnail      string               `json:"thumbnail"`
	Rating         float64              `json:"rating"` // float64
	BookingType    string               `json:"booking_type"`
	StartingPrice  int                  `json:"price"` // int
	PriceUnit      string               `json:"price_unit"`
	City           string               `json:"city"`
	District       string               `json:"district"`
	CapacityPeople int                  `json:"capacity_people"`
	IsAvailable    bool                 `json:"is_available"`
	OpenTime       string               `json:"open_time"`
	CloseTime      string               `json:"close_time"`

	Category CategoryMiniResponse `json:"category"`
	Brand    BrandMiniResponse    `json:"brand"`
}

type VenueOwnerResponse struct {
	ID          uint    `json:"id"`
	Name        string  `json:"name"`
	Price       int     `json:"price"`
	BookingType string  `json:"booking_type"`
	Rating      float64 `json:"rating"`
	Category    string  `json:"category"`
	Status      string  `json:"status"`
	Thumbnail   string  `json:"thumbnail"`
	City        string  `json:"city"`    
	District    string  `json:"district"`
	Province    string  `json:"province"`
}

// ============================
// Mini Responses
// ============================

type CategoryMiniResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`
}

type BrandMiniResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`
	Logo string `json:"logo"`
}

// ============================
// Venue Detail Response
// ============================

type VenueDetailResponse struct {
	ID               uint                       `json:"id"`
	Slug             string                     `json:"slug"`
	Name             string                     `json:"name"`
	Description      string                     `json:"description"`
	Rating           float64                    `json:"rating"` // float64
	ReviewCount      int                        `json:"review_count"`
	StartingPrice    int                        `json:"starting_price"` // int
	BookingType      string                     `json:"booking_type"`
	CapacityPeople   int                        `json:"capacity_people"`
	Status           string                     `json:"status"`
	Thumbnail        string                     `json:"thumbnail"`

	Photos           []VenuePhotoResponse       `json:"photos"`
	Address          VenueAddressResponse       `json:"address"`
	Category         CategoryMiniResponse       `json:"category"`
	Brand            BrandMiniResponse          `json:"brand"`
	Facilities       []FacilityResponse         `json:"facilities"`
	Policies         []PolicyResponse           `json:"policies"`
	Courts           []CourtDetailResponse      `json:"courts"`
	OperationalTimes []OperationalTimeResponse `json:"operational_times"`
	Addons           []VenueAddonResponse       `json:"addons"`
}

type VenuePhotoResponse struct {
	ID        uint   `json:"id"`
	Link      string `json:"link"`
	IsPrimary bool   `json:"is_primary"`
	SortOrder int    `json:"sort_order"`
}

type VenueAddressResponse struct {
	Province  string  `json:"province"`
	City      string  `json:"city"`
	District  string  `json:"district"`
	Address   string  `json:"address"`
	Latitude  float64 `json:"latitude"`
	Longitude float64 `json:"longitude"`
}

type FacilityResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`
	Icon string `json:"icon"`
}

type PolicyResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`
	Icon string `json:"icon"`
}

type OperationalTimeResponse struct {
	Day       string `json:"day"`
	OpenTime  string `json:"open_time"`
	CloseTime string `json:"close_time"`
	IsClosed  bool   `json:"is_closed"`
}

type CourtDetailResponse struct {
	ID             uint     `json:"id"`
	Name           string   `json:"name"`
	Price          int      `json:"price"` // int
	AvailableSlots []string `json:"available_slots"`
}

type VenueAddonResponse struct {
	ID    uint    `json:"id"`
	Name  string  `json:"name"`
	Price float64 `json:"price"`
}