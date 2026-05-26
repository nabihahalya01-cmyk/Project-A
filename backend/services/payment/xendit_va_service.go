package payment

import (
	"bytes"
	"encoding/base64"
	"encoding/json"
	"fmt"
	"net/http"
	"os"
)

type VirtualAccountResponse struct {
	ExternalID    string
	BankCode      string
	AccountNumber string
	ExpirationDate string
}

func CreateVirtualAccount(
	externalID string,
	bankCode string,
	name string,
	amount float64,
) (*VirtualAccountResponse, error) {

	payload := map[string]interface{}{
		"external_id":    externalID,
		"bank_code":      bankCode,
		"name":           name,
		"expected_amount": amount,
		"is_closed":      true,
	}

	payloadBytes, _ := json.Marshal(payload)

	req, err := http.NewRequest(
		"POST",
		"https://api.xendit.co/callback_virtual_accounts",
		bytes.NewBuffer(payloadBytes),
	)

	if err != nil {
		return nil, err
	}

	apiKey := os.Getenv("XENDIT_SECRET_KEY")

	auth := base64.StdEncoding.EncodeToString(
		[]byte(apiKey + ":"),
	)

	req.Header.Add("Authorization", "Basic "+auth)
	req.Header.Add("Content-Type", "application/json")

	client := &http.Client{}

	resp, err := client.Do(req)

	if err != nil {
		return nil, err
	}

	defer resp.Body.Close()

	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("gagal membuat virtual account")
	}

	var response map[string]interface{}

	json.NewDecoder(resp.Body).Decode(&response)

	result := &VirtualAccountResponse{
		ExternalID: response["external_id"].(string),
		BankCode: response["bank_code"].(string),
		AccountNumber: response["account_number"].(string),
	}

	if response["expiration_date"] != nil {
		result.ExpirationDate = response["expiration_date"].(string)
	}

	return result, nil
}