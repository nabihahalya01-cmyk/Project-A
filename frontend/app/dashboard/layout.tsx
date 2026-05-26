"use client";

import React from "react";
import Link from "next/link";
import { LayoutDashboard, Building2, Users, CalendarCheck, FileSpreadsheet, Eye } from "lucide-react";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-stone-50 font-['Plus_Jakarta_Sans']">
      {/* SIDEBAR (Kiri) */}
      <aside className="w-64 bg-stone-50 flex flex-col py-8 border-r border-stone-200/60 shrink-0 sticky top-0 h-screen">
        <div className="px-8 pb-10 flex flex-col gap-1">
          <span className="text-stone-700 text-2xl font-bold tracking-tight">LOKA</span>
          <span className="text-stone-400 text-xs font-semibold uppercase tracking-wider">Admin Console</span>
        </div>

        {/* Menu Navigasi */}
        <nav className="flex-1 px-4 flex flex-col gap-1.5">
          <Link href="/dashboard" className="w-full px-6 py-3 bg-gradient-to-r from-rose-100 to-orange-100/60 text-stone-700 rounded-full shadow-sm flex items-center gap-3 font-semibold text-sm transition-all">
            <LayoutDashboard className="w-5 h-5 text-stone-500" />
            Dashboard
          </Link>

          <Link href="/dashboard/venues-management" className="w-full px-6 py-3 text-stone-500 hover:bg-stone-100 rounded-full flex items-center gap-3 text-sm font-medium transition-all">
            <Building2 className="w-5 h-5 text-stone-400" />
            Manajemen Venue
          </Link>

          <Link href="/dashboard/users" className="w-full px-6 py-3 text-stone-500 hover:bg-stone-100 rounded-full flex items-center gap-3 text-sm font-medium transition-all">
            <Users className="w-5 h-5 text-stone-400" />
            Pengguna
          </Link>

          <Link href="/dashboard/bookings" className="w-full px-6 py-3 text-stone-500 hover:bg-stone-100 rounded-full flex items-center gap-3 text-sm font-medium transition-all">
            <CalendarCheck className="w-5 h-5 text-stone-400" />
            Booking
          </Link>

          <Link href="/dashboard/reports" className="w-full px-6 py-3 text-stone-500 hover:bg-stone-100 rounded-full flex items-center gap-3 text-sm font-medium transition-all">
            <FileSpreadsheet className="w-5 h-5 text-stone-400" />
            Laporan
          </Link>
        </nav>

        {/* Tombol Bawah */}
        <div className="px-8 mt-auto">
          <Link href="/" className="w-full px-4 py-3 bg-stone-200 text-stone-600 rounded-full flex items-center justify-center gap-2 text-sm font-medium hover:bg-stone-300/80 transition-colors">
            <Eye className="w-4 h-4" />
            View Live Site
          </Link>
        </div>
      </aside>

      {/* AREA KANAN (Topbar + Tempat Page Content) */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* TOPBAR */}
        <header className="h-16 bg-white border-b border-stone-200/50 px-12 flex items-center justify-between sticky top-0 z-40 backdrop-blur-md bg-white/80">
          <div className="flex items-center gap-2 text-stone-400 text-sm">
            <span className="font-medium text-stone-700">Dashboard</span>
            <span>/</span>
            <span className="text-stone-400">Overview</span>
          </div>

          {/* Avatar Inisial Bulat Cantik pas di tengah */}
          <div className="w-9 h-9 rounded-full bg-gradient-to-r from-[#FFD1DC] to-[#FFCCB6] text-brand-maroon font-extrabold flex items-center justify-center shadow-sm border border-white/10 cursor-pointer">
            <span className="text-sm leading-none translate-y-[1px]">N</span>
          </div>
        </header>

        {/* KONTEN UTAMA */}
        <main className="flex-1 overflow-y-auto">{children}</main>
      </div>
    </div>
  );
}
