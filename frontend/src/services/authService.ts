import { GetMeResponse } from "@/src/types/user";
import { apiFetch } from "./apiService";
// Pastikan path import tipe dan apiFetch-nya disesuaikan

export const authService = {
  // Mengambil data user yang sedang login
  getProfile: async (): Promise<GetMeResponse> => {
    const response = await apiFetch("/auth/me", {
        credentials: "include",
    });

    return response; 
  },

  // Melakukan logout
  logout: async () => {
    const response = await apiFetch("/auth/logout", {
      method: "POST",
    });
    
    return response.data;
  },
};