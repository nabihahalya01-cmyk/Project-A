"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation"; // 1. Import useSearchParams
import { apiFetch } from "@/src/services/apiService";

export const useLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // 2. Inisialisasi searchParams untuk mengambil nilai dari URL
  const searchParams = useSearchParams();
  const redirectUrl = searchParams.get("redirect");

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsLoading(true);

    try {
      const res = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      console.log("Login response:", res);
      
      if (res.message === "Login berhasil") {
        
        // 3. Modifikasi alur redirect
        if (res.role === "owner") {
          // Owner tetap diarahkan ke dashboard
          window.location.href = "/dashboard";
        } else {
          // Jika role customer, cek apakah ada parameter redirect di URL
          if (redirectUrl) {
            window.location.href = redirectUrl;
          } else {
            // Default halaman jika tidak ada parameter redirect
            window.location.href = "/venues";
          }
        }
        
      } else {
        setErrorMsg(res.error || "Gagal melakukan login.");
      }
    } catch (error) {
      setErrorMsg("Terjadi kesalahan jaringan. Coba lagi nanti.");
    } finally {
      setIsLoading(false);
    }
  };

  return {
    email,
    setEmail,
    password,
    setPassword,
    errorMsg,
    setErrorMsg,
    isLoading,
    handleManualLogin,
  };
};