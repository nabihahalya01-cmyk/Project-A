"use client";

import { useState } from "react";
import { apiFetch } from "@/src/services/apiService";

export const useLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleManualLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsLoading(true);

    try {
      const res = await apiFetch("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok) {
        // Login berhasil, arahkan ke halaman berikutnya
        window.location.href = "/validate";
      } else {
        setErrorMsg(data.error || "Gagal melakukan login.");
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