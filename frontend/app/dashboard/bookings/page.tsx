"use client";

import React from "react";
import { Calendar, ChevronLeft, ChevronRight, CalendarPlus, CheckCircle, Clock, AlertCircle } from "lucide-react";

export default function BookingsPage() {
  // 🎯 Data Dummy Tabel Booking
  const bookingsData = [
    {
      id: 1,
      venue: "Loka Mini Soccer A",
      customer: "Budi Santoso",
      date: "12 Oct, 18.00",
      status: "Selesai",
      statusStyle: "bg-stone-100 text-stone-600 border-stone-200",
      icon: <CheckCircle className="w-3.5 h-3.5 text-stone-500" />
    },
    {
      id: 2,
      venue: "Gedung Bulutangkis Prima",
      customer: "Anita Wijaya",
      date: "14 Oct, 20.00",
      status: "Dipesan",
      statusStyle: "bg-brand-pink-light/30 text-brand-maroon border-brand-rose/20",
      icon: <Clock className="w-3.5 h-3.5 text-brand-rose" />
    },
    {
      id: 3,
      venue: "Tennis Court 2",
      customer: "Rizky Ramadhan",
      date: "15 Oct, 08.00",
      status: "Menunggu",
      statusStyle: "bg-amber-50 text-amber-600 border-amber-200",
      icon: <AlertCircle className="w-3.5 h-3.5 text-amber-500" />
    },
  ];

  return (
    <div className="p-12 flex flex-col gap-8 bg-gradient-to-br from-stone-50 via-brand-pink-light/5 to-brand-rose/5 min-h-screen font-['Plus_Jakarta_Sans'] relative pb-32">
      
      {/* ─── HEADER SECTION ─── */}
      <div className="w-full max-w-7xl pt-1.5 flex flex-col justify-start items-start gap-3">
        <span className="text-brand-rose text-xs font-bold uppercase tracking-[3.60px]">Aktivitas Venue</span>
        <h2 className="text-brand-navy text-5xl font-extrabold tracking-tight leading-none">Daftar Booking</h2>
        <div className="w-24 h-1.5 bg-gradient-to-r from-brand-rose to-[#FFCCB6] rounded-full mt-1" />
        <p className="text-stone-600 text-base max-w-2xl leading-relaxed mt-4">
          Kelola seluruh reservasi lapangan secara real-time. Pantau status pembayaran, konfirmasi jadwal yang masuk, dan pastikan setiap slot venue terisi secara optimal demi pengalaman pengguna yang eksklusif.
        </p>
      </div>

      {/* ─── TABEL CONTAINER CARD ─── */}
      <div className="w-full max-w-7xl p-8 bg-white rounded-3xl border border-brand-pink-light/30 shadow-sm flex flex-col gap-8">
        <div className="w-full flex justify-between items-center">
          <h3 className="text-brand-navy text-2xl font-bold tracking-tight">Booking Terbaru</h3>
          <button className="text-brand-rose hover:text-brand-maroon text-sm font-semibold transition-colors">Lihat Semua</button>
        </div>

        {/* Responsive Table Layout */}
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] font-bold text-brand-navy/40 uppercase tracking-widest border-b border-brand-pink-light/20 bg-brand-pink-light/5">
                <th className="px-6 py-4 w-5/12">Venue</th>
                <th className="px-6 py-4 w-3/12">Customer</th>
                <th className="px-6 py-4 w-2/12">Tanggal</th>
                <th className="px-6 py-4 w-2/12 text-right pr-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-pink-light/10 text-sm text-stone-600">
              {bookingsData.map((item) => (
                <tr key={item.id} className="hover:bg-brand-pink-light/5 transition-colors">
                  <td className="px-6 py-6 font-bold text-brand-navy">{item.venue}</td>
                  <td className="px-6 py-6 font-medium text-brand-navy/80">{item.customer}</td>
                  <td className="px-6 py-6 text-stone-400 font-medium">{item.date}</td>
                  <td className="px-6 py-6 text-right pr-6">
                    <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold border ${item.statusStyle}`}>
                      {item.icon}
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── FOOTER METRICS & PAGINATION CARD ─── */}
      <div className="w-full max-w-7xl px-8 py-5 bg-white rounded-2xl border border-brand-pink-light/30 shadow-sm flex flex-col sm:flex-row justify-between items-center gap-6">
        {/* Info Ringkas Sisi Kiri */}
        <div className="flex items-center gap-8 w-full sm:w-auto justify-around sm:justify-start">
          <div className="flex flex-col gap-1">
            <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wide">Total Booking</span>
            <span className="text-brand-navy text-xl font-extrabold tracking-tight">1,284</span>
          </div>
          <div className="w-px h-8 bg-brand-pink-light/30 hidden sm:block" />
          <div className="flex flex-col gap-1">
            <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wide">Pendapatan (Bln ini)</span>
            <span className="text-brand-maroon text-xl font-extrabold tracking-tight">Rp 42.8M</span>
          </div>
        </div>

        {/* Komponen Pagination Sisi Kanan */}
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-300 disabled:opacity-40" disabled>
            <ChevronLeft className="w-4 h-4" />
          </button>
          
          <div className="flex items-center gap-1">
            <button className="w-8 h-8 bg-brand-navy text-white rounded-full flex items-center justify-center text-xs font-bold shadow-sm">1</button>
            <button className="w-8 h-8 rounded-full text-stone-500 hover:bg-stone-100 flex items-center justify-center text-xs font-semibold transition-colors">2</button>
            <button className="w-8 h-8 rounded-full text-stone-500 hover:bg-stone-100 flex items-center justify-center text-xs font-semibold transition-colors">3</button>
            <span className="px-1 text-stone-400 text-xs">...</span>
            <button className="w-8 h-8 rounded-full text-stone-500 hover:bg-stone-100 flex items-center justify-center text-xs font-semibold transition-colors">12</button>
          </div>

          <button className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-50 transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* ─── FLOATING ACTION BUTTON (FAB): MANUAL BOOKING ─── */}
      <button className="fixed bottom-10 right-12 px-8 py-4 bg-gradient-to-r from-brand-rose to-[#FFCCB6] text-brand-maroon font-extrabold text-base rounded-full shadow-[0px_25px_50px_-12px_rgba(255,209,220,0.6)] flex items-center gap-3 transition-all hover:scale-105 active:scale-95 hover:opacity-95 z-50 animate-bounce-slow">
        <CalendarPlus className="w-5 h-5 text-brand-maroon" />
        Manual Booking
      </button>

    </div>
  );
}