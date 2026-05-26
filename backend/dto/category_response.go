package dto

type CategoryResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`
	Slug string `json:"slug"`

	TypeCategory TypeCategoryResponse `json:"type_category"`

	Icon *CategoryIconResponse `json:"icon"`
}

type TypeCategoryResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`
	Slug string `json:"slug"`
}

type CategoryIconResponse struct {
	Key string `json:"key"`
}