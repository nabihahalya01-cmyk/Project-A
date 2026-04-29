"use client";
import { useState, useEffect } from "react";
import { apiFetch } from "@/src/services/apiService";

export const useValidate = () => {
  const [message, setMessage] = useState("Memverifikasi sesi...");

  useEffect(() => {
    const checkUser = async () => {
      try {
        // Memanggil endpoint /validate di backend Gin
        const res = await apiFetch("/validate");

        if (res.ok) {
          const data = await res.json();
          console.log("User terverifikasi:", data);
          setMessage("✅ Login Berhasil! (Authorized)");
        } else if (res.status === 401) {
          // Tangkap error 401 Unauthorized secara spesifik
          console.log("Unauthorized");
          setMessage("❌ Unauthorized (401) - Silakan login terlebih dahulu.");
        } else {
          // Tangkap error HTTP lainnya (404, 500, dll)
          console.log("Gagal verifikasi dengan status:", res.status);
          setMessage(`Gagal verifikasi. (Status: ${res.status})`);
        }
      } catch (error) {
        // Tangkap error jaringan (misal: backend mati, masalah CORS)
        console.error("Error jaringan:", error);
        setMessage("⚠️ Terjadi kesalahan jaringan. Gagal menghubungi server.");
      }
    };

    checkUser();
  }, []);

  return message;
};