"use client";
import Swal from "sweetalert2";
import { useState } from "react";
import { User, Mail, Phone, Lock, Eye, EyeOff } from "lucide-react";
import GoogleLoginButton from "@/src/components/Auth/GoogleLoginButton";

const RegisterForm = () => {
  const [namaLengkap, setNamaLengkap] = useState("");
  const [email, setEmail] = useState("");
  const [noTelp, setNoTelp] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const Toast = Swal.mixin({
      toast: true,
      position: "top-end",
      showConfirmButton: false,
      timer: 3000,
      timerProgressBar: true,
      width: "auto",
      customClass: {
        popup: "rounded-2xl p-3 shadow-lg border border-stone-100 font-josefin max-w-[90vw] md:max-w-[400px] !w-[fit-content]",
        title: "text-xs font-medium text-stone-700 whitespace-nowrap",
      },
      didOpen: (toast) => {
        toast.onmouseenter = Swal.stopTimer;
        toast.onmouseleave = Swal.resumeTimer;
      },
    });

    if (password !== confirmPassword) {
      Toast.fire({
        icon: "error",
        title: "Konfirmasi password harus sama",
      });
      setIsLoading(false);
      return;
    }

    if (namaLengkap.trim().length < 3) {
      Toast.fire({
        icon: "warning",
        title: "Nama lengkap minimal 3 karakter",
      });
      setIsLoading(false);
      return;
    }

    const isNumeric = /^[0-9]+$/.test(noTelp);
    if (noTelp !== "" && (!isNumeric || noTelp.length < 10 || noTelp.length > 14)) {
      Toast.fire({
        icon: "warning",
        title: "Nomor telepon harus angka 10-14 digit",
      });
      setIsLoading(false);
      return;
    }

    if (password.length < 8) {
      Toast.fire({
        icon: "warning",
        title: "Password pendaftaran minimal 8 karakter",
      });
      setIsLoading(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:8088/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: namaLengkap,
          email: email,
          password: password,
          phone: noTelp,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Gagal mendaftarkan akun");
      }

      Toast.fire({
        icon: "success",
        title: "Registrasi Berhasil",
      });

      setNamaLengkap("");
      setEmail("");
      setNoTelp("");
      setPassword("");
      setConfirmPassword("");
      setAgreeTerms(false);
    } catch (error: any) {
      console.error("Error pendaftaran:", error);

      Toast.fire({
        icon: "error",
        title: error.message || "Terjadi gangguan koneksi ke server",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleRegister} className="space-y-4 font-josefin">
      <div className="space-y-1">
        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">Nama Lengkap</label>
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
          <input
            type="text"
            required
            value={namaLengkap}
            onChange={(e) => setNamaLengkap(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 bg-red-50/50 border border-stone-200/60 rounded-3xl text-medium text-stone-700 outline-none focus:ring-2 focus:ring-brand-pink-light/50 transition-all"
            placeholder="Masukkan nama lengkap"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">Email</label>
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-red-50/50 border border-stone-200/60 rounded-3xl text-medium text-stone-700 outline-none focus:ring-2 focus:ring-brand-pink-light/50 transition-all"
              placeholder="...@gmail.com"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">Nomor Telepon</label>
          <div className="relative">
            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input
              type="tel"
              required
              value={noTelp}
              onChange={(e) => setNoTelp(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-red-50/50 border border-stone-200/60 rounded-3xl text-medium text-stone-700 outline-none focus:ring-2 focus:ring-brand-pink-light/50 transition-all"
              placeholder="0812..."
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-12 pr-12 py-3.5 bg-red-50/50 border border-stone-200/60 rounded-3xl text-medium text-stone-700 outline-none focus:ring-2 focus:ring-brand-pink-light/50 transition-all"
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors focus:outline-none">
              {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <div className="space-y-1">
          <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">Konfirmasi Password</label>
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400 w-5 h-5" />
            <input
              type={showConfirmPassword ? "text" : "password"}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="w-full pl-12 pr-12 py-3.5 bg-red-50/50 border border-stone-200/60 rounded-3xl text-medium text-stone-700 outline-none focus:ring-2 focus:ring-brand-pink-light/50 transition-all"
              placeholder="••••••••"
            />
            <button type="button" onClick={() => setShowConfirmPassword(!showConfirmPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 transition-colors focus:outline-none">
              {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-start pt-1 px-1">
        <label className="flex items-center space-x-3 cursor-pointer select-none">
          <input type="checkbox" required checked={agreeTerms} onChange={(e) => setAgreeTerms(e.target.checked)} className="w-4 h-4 rounded border-stone-300 text-brand-navy focus:ring-brand-pink-light accent-brand-navy mt-0.5" />
          <span className="text-sm font-normal text-stone-700">
            Saya menyetujui <span className="font-bold text-brand-maroon hover:underline">Terms of Service</span> dan <span className="font-bold text-brand-maroon hover:underline">Privacy Policy</span>
          </span>
        </label>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-3.5 mt-2 rounded-full font-bold text-normal transition-all flex items-center justify-center ${
          isLoading ? "bg-stone-300 text-stone-500 cursor-not-allowed" : "bg-gradient-to-r from-brand-pink-light to-brand-peach-light text-brand-maroon shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-100"
        }`}
      >
        {isLoading ? "Memproses..." : "Buat Akun"}
      </button>

      <div className="w-full flex items-center my-4">
        <div className="flex-1 h-px bg-stone-200" />
        <span className="px-4 text-xs font-bold text-stone-400 tracking-wider uppercase">Atau</span>
        <div className="flex-1 h-px bg-stone-200" />
      </div>

      <GoogleLoginButton />
    </form>
  );
};

export default RegisterForm;
