package dto

type CaborResponse struct {
	ID   uint   `json:"id"`
	Name string `json:"name"`

	Icon *CaborIconResponse `json:"icon"`
}

type CaborIconResponse struct {
	Key string `json:"key"`
}