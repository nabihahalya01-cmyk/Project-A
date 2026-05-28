"use client";
import { useState, useEffect } from "react";
import { apiFetch } from "@/src/services/apiService";

// Definisikan interface User untuk TypeScript (Opsional tapi direkomendasikan)
interface UserData {
  id: number;
  name: string;
  email: string;
  role: string;
  permissions: string[];
}

export const useValidate = () => {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [message, setMessage] = useState("Memverifikasi sesi...");

  useEffect(() => {
    const checkUser = async () => {
      try {
        const res = await apiFetch("/auth/validate");

        if (res.user) {
          const user = res.user;
          // PENTING: Menyimpan data user yang dikirim oleh backend Gin Anda
          setUser(user);
          setMessage("✅ Login Berhasil! (Authorized)");
        } else {
          setUser(null);
          setMessage(`Gagal verifikasi. (Status: ${res.status})`);
        }
      } catch (error) {
        setUser(null);
        setMessage("⚠️ Terjadi kesalahan jaringan. Gagal menghubungi server.");
      } finally {
        setIsLoading(false);
      }
    };

    checkUser();
  }, []);

  // Sekarang hook mengembalikan objek lengkap
  return { user, isLoading, message };
};