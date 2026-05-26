"use client";

import { useState } from "react";
import { Mail } from "lucide-react";

const ForgotPasswordForm = () => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleResetPassword = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <form onSubmit={handleResetPassword} className="space-y-4 font-josefin">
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

      <button
        type="submit"
        disabled={isLoading}
        className={`w-full py-3.5 mt-2 rounded-full font-bold text-normal transition-all flex items-center justify-center ${
          isLoading ? "bg-stone-300 text-stone-500 cursor-not-allowed" : "bg-gradient-to-r from-brand-pink-light to-brand-peach-light text-brand-maroon shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-100"
        }`}
      >
        {isLoading ? "Memproses..." : "Reset Sekarang"}
      </button>
    </form>
  );
};

export default ForgotPasswordForm;
