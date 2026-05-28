"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { ShoppingCart, User, LogOut } from "lucide-react";

// Sesuaikan path import ini dengan lokasi file kamu
import { UserProfile } from "@/src/types/user"; 
import { authService } from "@/src/services/authService"; // Asumsi path service kamu

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter(); // Tambahkan useRouter untuk navigasi setelah logout

  const [isScrolled, setIsScrolled] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Default false
  const [isLoading, setIsLoading] = useState(true); // State untuk loading
  
  // State dan Ref untuk Dropdown Profile
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Menggunakan tipe UserProfile | null
  const [userData, setUserData] = useState<UserProfile | null>(null);
  console.log("User Data di Navbar:", userData); // Debugging userData

  // Ambil inisial nama, gunakan "U" jika belum ada data
  const initial = userData?.name ? userData.name.charAt(0).toUpperCase() : "U";

  // 1. Ambil data profil dari backend saat komponen dimount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await authService.getProfile();
        // Asumsi GetMeResponse bentuknya: { user: { name: "...", profilePicture: "..." } }
        if (data && data.user) {
          setUserData(data.user);
          setIsLoggedIn(true);
        }
      } catch (error) {
        // Jika error (misal token tidak ada/expired), pastikan state reset
        setIsLoggedIn(false);
        setUserData(null);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // 2. Fungsi untuk handle logout
  const handleLogout = async () => {
    try {
      await authService.logout();
      // Reset semua state setelah berhasil logout
      setIsLoggedIn(false);
      setUserData(null);
      setIsDropdownOpen(false);
      
      // Arahkan kembali ke halaman login
      router.push("/login");
    } catch (error) {
      console.error("Terjadi kesalahan saat logout:", error);
    }
  };

  // Efek untuk mendeteksi scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Efek untuk menutup dropdown saat klik di luar area dropdown
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 w-full h-14 md:h-[65px] flex items-center transition-all duration-300 ${
        isScrolled
          ? "bg-brand-rose/60 backdrop-blur-xl border-b border-white/10 shadow-md"
          : "bg-brand-rose border-b border-transparent"
      }`}
    >
      <div className="content-container !py-0 h-full flex items-center justify-between">
        <Link href="/" className="h-full py-2 flex items-center">
          <div className="relative h-full w-32 md:w-40">
            <Image
              src="/logo MyTix.svg"
              alt="Logo MyTix"
              fill
              className="object-contain object-left"
              priority
            />
          </div>
        </Link>

        <div className="hidden md:flex items-center space-x-8 text-normal text-brand-cream">
          <Link
            href="/"
            className={`pb-1 transition-colors ${
              pathname === "/"
                ? "border-b-2 border-brand-cream/40 font-bold"
                : "border-b-2 border-transparent hover:text-white"
            }`}
          >
            Beranda
          </Link>
          <Link
            href="/venues"
            className={`pb-1 transition-colors ${
              pathname === "/venues"
                ? "border-b-2 border-brand-cream/40 font-bold"
                : "border-b-2 border-transparent hover:text-white"
            }`}
          >
            Persewaan
          </Link>
          <Link
            href="/about"
            className={`pb-1 transition-colors ${
              pathname === "/about"
                ? "border-b-2 border-brand-cream/40 font-bold"
                : "border-b-2 border-transparent hover:text-white"
            }`}
          >
            Tentang Kami
          </Link>
          <Link
            href="/contact"
            className={`pb-1 transition-colors ${
              pathname === "/contact"
                ? "border-b-2 border-brand-cream/40 font-bold"
                : "border-b-2 border-transparent hover:text-white"
            }`}
          >
            Kontak
          </Link>
        </div>

        {/* Cek apakah sedang loading data user */}
        {isLoading ? (
          <div className="w-[120px] h-9 bg-white/20 animate-pulse rounded-full flex items-center justify-center">
            {/* Skeleton Loading */}
          </div>
        ) : isLoggedIn && userData ? (
          <div className="flex items-center gap-6 text-brand-cream">
            <Link href="/cart" className="hover:text-white transition-colors p-1 relative">
              <ShoppingCart className="w-6 h-6" />
              <span className="absolute top-0 right-0 w-2 h-2 bg-gradient-to-r from-[#FFD1DC] to-[#FFCCB6] rounded-full" />
            </Link>

            {/* Dropdown Wrapper */}
            <div className="relative" ref={dropdownRef}>
              {/* Tombol Profile */}
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="flex items-center space-x-2 group focus:outline-none"
              >
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-[#FFD1DC] to-[#FFCCB6] text-brand-maroon font-extrabold flex items-center justify-center shadow-md border border-white/10 group-hover:scale-105 transition-transform">
                  {userData.profilePicture ? (
                    <img
                      src={userData.profilePicture}
                      alt={userData.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <span className="text-base tracking-wide leading-none translate-y-[3px]">
                      {initial}
                    </span>
                  )}
                </div>
              </button>

              {/* Isi Dropdown */}
              {isDropdownOpen && (
                <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 text-gray-800 flex flex-col overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                  {/* Bagian ini sengaja dikomentari mengikuti kode asli Anda */}
                  {/* <div className="px-4 py-2 border-b border-gray-100 mb-1">
                    <p className="text-sm font-semibold truncate text-brand-maroon">
                      {userData.name}
                    </p>
                  </div> */}
                  
                  <Link
                    href="/profile"
                    className="px-4 py-2.5 text-sm hover:bg-gray-50 hover:text-brand-rose transition-colors flex items-center gap-3"
                    onClick={() => setIsDropdownOpen(false)}
                  >
                    <User className="w-4 h-4" />
                    Profil Saya
                  </Link>
                  
                  <button
                    onClick={handleLogout} // Menggunakan fungsi handleLogout yang menembak API
                    className="px-4 py-2.5 text-sm hover:bg-red-50 hover:text-red-600 transition-colors text-left flex items-center gap-3 w-full"
                  >
                    <LogOut className="w-4 h-4" />
                    Keluar
                  </button>
                </div>
              )}
            </div>
          </div>
        ) : (
          <Link
            href="/login"
            className="bg-gradient-to-r from-[#FFD1DC] to-[#FFCCB6] hover:opacity-90 hover:scale-105 text-brand-maroon px-6 py-2 rounded-full text-normal transition-all shadow-sm flex items-center justify-center"
          >
            Login | Daftar
          </Link>
        )}
      </div>
    </nav>
  );
}