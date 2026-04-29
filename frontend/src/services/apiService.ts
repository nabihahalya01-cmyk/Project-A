export const apiFetch = async (endpoint: string, options: RequestInit = {}) => {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL;
  
  // TAMBAHKAN BARIS INI
  console.log("Mencoba fetch ke URL:", `${baseUrl}${endpoint}`);
  
  const defaultOptions: RequestInit = {
    ...options,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  };

  const response = await fetch(`${baseUrl}${endpoint}`, defaultOptions);
  return response;
};