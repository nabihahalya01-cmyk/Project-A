"use client";

import { useLogin } from "@/src/hooks/useLogin";
import { useState } from "react";
import { Mail, Lock, Eye, EyeOff } from "lucide-react";
import GoogleLoginButton from "@/src/components/Auth/GoogleLoginButton";

interface LoginFormProps {
  setMode: (mode: "login" | "register" | "forgot") => void;
}

const LoginForm = ({ setMode }: LoginFormProps) => {
  const { email, setEmail, password, setPassword, errorMsg, isLoading, handleManualLogin } = useLogin();

  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form onSubmit={handleManualLogin} className="space-y-4 font-josefin">
      {errorMsg && <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-600 text-small rounded-xl text-center">{errorMsg}</div>}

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
            placeholder="Masukkan email anda"
          />
        </div>
      </div>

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

      <div className="flex items-center justify-between pt-1 px-1">
        <label className="flex items-center space-x-2 cursor-pointer select-none">
          <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} className="w-4 h-4 rounded border-stone-300 text-brand-navy focus:ring-brand-pink-light accent-brand-navy" />
          <span className="text-small font-bold text-brand-maroon tracking-wider">Ingat Saya</span>
        </label>
        <button type="button" onClick={() => setMode("forgot")} className="text-small font-bold text-brand-maroon hover:underline cursor-pointer focus:outline-none">
          Lupa Password?
        </button>
      </div>

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-3.5 mt-2 rounded-full font-bold text-normal transition-all flex items-center justify-center ${
          isLoading ? "bg-stone-300 text-stone-500 cursor-not-allowed" : "bg-gradient-to-r from-brand-pink-light to-brand-peach-light text-brand-maroon shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-100"
        }`}
      >
        {isLoading ? "Memproses..." : "Masuk"}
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

export default LoginForm;
