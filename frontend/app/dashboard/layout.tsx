"use client";

import React, { useState, useEffect, useRef, createContext, useContext } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { 
  LayoutDashboard, Building2, Users, CalendarCheck, 
  FileSpreadsheet, Eye, User, LogOut 
} from "lucide-react";

// Hapus atau sesuaikan import ini jika belum ada authService di dashboard
import { authService } from "@/src/services/authService"; 

const RoleContext = createContext<"superadmin" | "owner">("owner");
export const useDashboardRole = () => useContext(RoleContext);

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<"superadmin" | "owner">("superadmin");
  const [isHovered, setIsHovered] = useState(false);
  
  const pathname = usePathname();
  const router = useRouter(); // Ditambahkan untuk navigasi logout

  // State dan Ref untuk Dropdown Profile
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { href: "/dashboard/venues-management", label: "Manajemen Venue", icon: Building2 },
    { href: "/dashboard/users", label: "Pengguna", icon: Users },
    { href: "/dashboard/bookings", label: "Booking", icon: CalendarCheck },
    { href: "/dashboard/reports", label: "Laporan", icon: FileSpreadsheet },
  ];

  const [userData, setUserData] = useState({
    name: "Madeyang Abby Prabowo",
    profilePicture: null,
  });

  const initial = userData.name ? userData.name.charAt(0).toUpperCase() : "U";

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

  // Fungsi untuk handle logout
  const handleLogout = async () => {
    try {
      // Panggil authService jika sudah terintegrasi
      if (authService && authService.logout) {
        await authService.logout();
      }
      setIsDropdownOpen(false);
      router.push("/login");
    } catch (error) {
      console.error("Terjadi kesalahan saat logout:", error);
    }
  };

  return (
    <div className="bg-brand-rose/20 flex h-screen overflow-hidden">
      <title>Dashboard MyTix</title>

      <aside
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{ transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)" }}
        className={`bg-brand-rose bg-gradient-to-b from-white/50 via-transparent to-black/25 flex flex-col py-8 shrink-0 sticky top-0 h-screen z-50 rounded-tr-[32px] rounded-br-[32px] transition-all duration-300 ease-in-out shadow-[6px_0_30px_rgba(0,0,0,0.15)]
          ${isHovered ? "w-65 px-4" : "w-20 px-2"}`}
      >
        <div className={`pb-10 flex flex-row items-center gap-3 transition-all duration-300 ${isHovered ? "px-4" : "justify-center"}`}>
          <div className="w-[50px] max-w-[60px] min-w-[40px] aspect-square relative shrink-0">
            <img src="/logo MyTix.svg" alt="Logo MyTix" className="w-full h-full object-contain object-left" />
          </div>
          <div
            className={`flex flex-col justify-center min-w-0 transition-all duration-300 ease-in-out
            ${isHovered ? "opacity-100 scale-100 max-w-xs visible" : "opacity-0 scale-95 max-w-0 overflow-hidden invisible pointer-events-none"}`}
          >
            <span className="text-brand-maroon text-h3 font-bold tracking-tight leading-none">MyTix</span>
            <span className="text-brand-maroon text-xs uppercase tracking-wider mt-1 whitespace-nowrap">Admin Console</span>
          </div>
        </div>

        <nav className="flex-1 flex flex-col gap-1.5">
          {menuItems.map((menu) => {
            const MenuIcon = menu.icon;
            const isActive = pathname === menu.href;

            return (
              <Link
                key={menu.href}
                href={menu.href}
                className={`w-full px-6 py-3 rounded-full flex items-center transition-all duration-300 ease-in-out font-semibold text-medium group relative overflow-hidden
                  ${isHovered ? "gap-3" : "justify-center !px-0"}`}
              >
                <span
                  className={`absolute inset-0 w-full h-full transition-colors duration-300 ease-in-out z-0
                  ${isActive ? "bg-brand-navy" : "bg-transparent group-hover:bg-brand-navy/20"}`}
                />
                <MenuIcon
                  className={`w-5 h-5 shrink-0 transition-colors duration-300 ease-in-out z-10
                  ${isActive ? "text-white" : "text-brand-cream group-hover:text-white"}`}
                />
                <span
                  className={`text-medium transition-all duration-300 ease-in-out z-10 text-brand-cream group-hover:text-white whitespace-nowrap
                  ${isHovered ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4 w-0 overflow-hidden pointer-events-none"}`}
                >
                  {menu.label}
                </span>
              </Link>
            );
          })}
        </nav>
        <div className={`mt-auto w-full flex ${isHovered ? "px-4" : "justify-center"}`}>
          <Link
            href="/"
            className={`bg-stone-200 text-stone-600 rounded-full flex items-center justify-center font-medium hover:bg-stone-300/80 transition-all duration-300 ease-in-out
              ${isHovered ? "w-full px-4 py-3 gap-2 text-normal" : "w-12 h-12 p-0"}`}
          >
            <Eye className="w-6 h-6 shrink-0" />
            <span
              className={`text-medium transition-all duration-300 ease-in-out whitespace-nowrap
              ${isHovered ? "opacity-100 w-auto" : "opacity-0 w-0 overflow-hidden"}`}
            >
              View Live Site
            </span>
          </Link>
        </div>
      </aside>

      <div className="flex-1 flex flex-col h-screen min-w-0 bg-brand-pink-light/30 overflow-hidden relative">
        <header className="h-16 bg-brand-pink-light/30 border-b border-stone-200/50 px-12 flex items-center justify-between sticky top-0 z-50">
          <div className="flex items-center gap-2 text-stone-400 text-sm">
            <span className="font-extrabold text-brand-dark/90 text-h3">
              {(() => {
                const pageNames: Record<string, string> = {
                  "/dashboard": "Ringkasan Utama",
                  "/dashboard/venues-management": "Kelola Lapangan",
                  "/dashboard/users": "Daftar Pengguna",
                  "/dashboard/bookings": "Riwayat Pemesanan",
                  "/dashboard/reports": "Laporan Keuangan",
                };
                return pageNames[pathname] || pathname.split("/").pop()?.replace("-", " ");
              })()}
            </span>
          </div>

          {/* Dropdown Wrapper Pengganti Link Profile Lama */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="flex items-center space-x-2 group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-full bg-gradient-to-r from-brand-dark to-brand-navy text-brand-cream font-extrabold flex items-center justify-center shadow-md border border-white/10 group-hover:scale-105 transition-transform">
                {userData.profilePicture ? (
                  <img src={userData.profilePicture} alt={userData.name} className="w-full h-full rounded-full object-cover" />
                ) : (
                  <span className="text-base tracking-wide leading-none translate-y-[3px]">{initial}</span>
                )}
              </div>
            </button>

            {/* Isi Dropdown */}
            {isDropdownOpen && (
              <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 text-gray-800 flex flex-col overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <Link
                  href="/profile"
                  className="px-4 py-2.5 text-sm hover:bg-gray-50 hover:text-brand-rose transition-colors flex items-center gap-3"
                  onClick={() => setIsDropdownOpen(false)}
                >
                  <User className="w-4 h-4" />
                  Profil Saya
                </Link>
                
                <button
                  onClick={handleLogout}
                  className="px-4 py-2.5 text-sm hover:bg-red-50 hover:text-red-600 transition-colors text-left flex items-center gap-3 w-full"
                >
                  <LogOut className="w-4 h-4" />
                  Keluar
                </button>
              </div>
            )}
          </div>
        </header>
        
        <div className="w-full h-2 bg-rose-400/70 blur-sm absolute top-16 left-0 z-40ointer-events-none" />
        
        <main className="flex-1 overflow-y-auto">
          {React.Children.map(children, (child) => (React.isValidElement(child) ? React.cloneElement(child, { role } as any) : child))}
        </main>
      </div>
    </div>
  );
}