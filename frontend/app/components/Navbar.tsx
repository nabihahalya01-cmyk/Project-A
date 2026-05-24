"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);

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

  return (
    <nav
      className={`sticky top-0 z-50 w-full h-14 md:h-[65px] flex items-center transition-all duration-300 ${isScrolled ? "bg-brand-rose/60 backdrop-blur-xl border-b border-white/10 shadow-md" : "bg-brand-rose border-b border-transparent"}`}
    >
      <div className="content-container !py-0 h-full flex items-center justify-between">
        <Link href="/" className="h-full py-2 flex items-center">
          <div className="relative h-full w-32 md:w-40">
            <Image src="/logo MyTix.svg" alt="Logo MyTix LOKA" fill className="object-contain object-left" priority />
          </div>
        </Link>

        <div className="hidden md:flex items-center space-x-8 text-normal text-brand-cream">
          <Link href="/" className={`pb-1 transition-colors ${pathname === "/" ? "border-b-2 border-brand-cream/40 font-bold" : "border-b-2 border-transparent hover:text-white"}`}>
            Beranda
          </Link>
          <Link href="/venues" className={`pb-1 transition-colors ${pathname === "/venues" ? "border-b-2 border-brand-cream/40 font-bold" : "border-b-2 border-transparent hover:text-white"}`}>
            Persewaan
          </Link>
          <Link href="/about" className={`pb-1 transition-colors ${pathname === "/about" ? "border-b-2 border-brand-cream/40 font-bold" : "border-b-2 border-transparent hover:text-white"}`}>
            Tentang Kami
          </Link>
          <Link href="/contact" className={`pb-1 transition-colors ${pathname === "/contact" ? "border-b-2 border-brand-cream/40 font-bold" : "border-b-2 border-transparent hover:text-white"}`}>
            Kontak
          </Link>
        </div>

        {/* <button className="bg-gradient-to-r from-[#FFD1DC] to-[#FFCCB6] hover:opacity-90 text-brand-navy px-6 py-2 rounded-full font-medium text-normal transition-all shadow-sm">
          Login | Daftar
        </button> */}
        <Link href="/login" className="bg-gradient-to-r from-[#FFD1DC] to-[#FFCCB6] hover:opacity-90 hover:scale-105 text-brand-maroon px-6 py-2 rounded-full font-bold text-normal transition-all shadow-sm flex items-center justify-center">
          Login | Daftar
        </Link>
      </div>
    </nav>
  );
}
