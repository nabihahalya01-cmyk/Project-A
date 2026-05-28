"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { authService } from "@/src/services/authService"; // Pastikan path ini benar
import LoginForm from "../components/Auth/LoginForm";
import RegForm from "../components/Auth/RegisterForm";
import ResetForm from "../components/Auth/ResetForm";
import AuthCardLayout from "../components/Auth/CardLogin";

export default function LoginPage() {
  const [mode, setMode] = useState<"login" | "register" | "forgot">("login");
  const [isChecking, setIsChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const userData = await authService.getProfile();
        if (userData.user != null) {
          // Jika sudah login, arahkan ke dashboard atau beranda
          router.push("/");
        }
        setIsChecking(false);
      } catch (error) {
        // Jika gagal ambil profil, biarkan user tetap di halaman login
        setIsChecking(false);
      }
    };

    checkAuth();
  }, [router]);

  // Tampilkan loading sebentar selagi mengecek status login
  if (isChecking) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center bg-brand-pink-light/30">
        <p>Memeriksa sesi...</p>
      </div>
    );
  }

  if (mode === "login") {
    return (
      <div className="w-full min-h-screen bg-gradient-to-br from-brand-pink-light/30 to-brand-peach-light/40 flex items-center justify-center p-4 relative overflow-hidden">
        <AuthCardLayout
          mode={mode}
          setMode={setMode}
          dotIndex={1}
          leftTitle={"Selamat Datang\nKembali di LOKA"}
          leftSubtitle="Masuk untuk melanjutkan pencarian ruang terbaik Anda. Dari gedung pertemuan hingga arena olahraga, wujudkan setiap rencana Anda dengan akses reservasi yang lebih mudah dan cepat."
          rightTitle="Selamat Datang"
          rightSubtitle="Silakan masuk untuk melanjutkan sesi Anda."
        >
          <LoginForm setMode={setMode} />

          <div className="w-full text-center mt-4 text-small text-stone-600">
            Belum punya akun?{" "}
            <button onClick={() => setMode("register")} className="font-bold text-brand-navy hover:underline">
              Daftar sekarang
            </button>
          </div>
        </AuthCardLayout>
      </div>
    );
  }

  if (mode === "register") {
    return (
      <div className="w-full min-h-screen bg-gradient-to-br from-brand-pink-light/30 to-brand-peach-light/40 flex items-center justify-center p-4 relative overflow-hidden">
        <AuthCardLayout
          mode={mode}
          setMode={setMode}
          dotIndex={2}
          leftTitle={"Solusi Ruang\nuntuk Segala Aktivitas."}
          leftSubtitle="Mulai perjalanan Anda bersama LOKA. Temukan dan sewa venue terbaik dengan proses yang cepat dan transparan."
          rightTitle="Buat Akun Baru"
          rightSubtitle="Lengkapi data diri Anda untuk memulai."
        >
          <RegForm />
        </AuthCardLayout>
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-gradient-to-br from-brand-pink-light/30 to-brand-peach-light/40 flex items-start justify-center pt-12 p-4 relative overflow-hidden">
      <AuthCardLayout
        mode={mode}
        setMode={setMode}
        dotIndex={3}
        leftTitle={"Jangan Khawatir, Kami Siap Membantu."}
        leftSubtitle="Kami akan membantu Anda mendapatkan akses kembali dengan aman dan cepat."
        rightTitle="Reset Password"
        rightSubtitle="Masukkan email Anda untuk menerima tautan pemulihan."
      >
        <ResetForm />

        <div className="w-full text-center mt-4 text-small text-stone-600">
          <button onClick={() => setMode("login")} className="font-bold text-brand-navy hover:underline">
            Kembali ke Halaman Login
          </button>
        </div>
      </AuthCardLayout>
    </div>
  );
}