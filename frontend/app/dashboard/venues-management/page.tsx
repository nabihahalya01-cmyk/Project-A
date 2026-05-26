"use client";

import React from "react";
import { Plus, MapPin, Activity, Star, Edit3, Trash2, Search, Bell, Settings } from "lucide-react";

export default function VenuesManagementPage() {
  // Simulasi data array biar kodenya clean dan gak kembung berulang-ulang
  const venuesData = [
    {
      id: 1,
      name: "Arena Futsal Premium",
      location: "Jakarta Selatan",
      category: "Futsal",
      rating: "4.7",
      price: "Rp 250.000",
      status: "Aktif",
    },
    {
      id: 2,
      name: "Badminton Center Elite",
      location: "Jakarta Barat",
      category: "Badminton",
      rating: "4.5",
      price: "Rp 150.000",
      status: "Aktif",
    },
    {
      id: 3,
      name: "Grand Hall Convention",
      location: "Jakarta Pusat",
      category: "Hall Acara",
      rating: "4.9",
      price: "Rp 5.000.000",
      status: "Aktif",
    },
    {
      id: 4,
      name: "Creative Studio Hub",
      location: "Bandung",
      category: "Studio",
      rating: "4.6",
      price: "Rp 300.000",
      status: "Aktif",
    },
    {
      id: 5,
      name: "Executive Meeting Room",
      location: "Jakarta Selatan",
      category: "Ruang Meeting",
      rating: "4.8",
      price: "Rp 450.000",
      status: "Aktif",
    },
  ];

  return (
    <div className="p-12 flex flex-col gap-10 bg-gradient-to-br from-stone-50 via-brand-pink-light/5 to-brand-rose/5 min-h-screen font-['Plus_Jakarta_Sans']">
      
      {/* ─── HEADER SECTION ─── */}
      <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="space-y-1">
          <h2 className="text-brand-navy text-3xl font-extrabold tracking-tight">Manajemen Venue</h2>
          <p className="text-stone-500 text-sm font-medium">{venuesData.length} venue terdaftar</p>
        </div>
        
        {/* Tombol Tambah Venue dengan Gradasi Khas LOKA */}
        <button className="px-6 py-3 bg-gradient-to-r from-brand-rose to-[#FFCCB6] hover:opacity-95 text-brand-maroon font-bold text-sm rounded-full shadow-sm flex items-center gap-2 transition-all hover:scale-[1.02]">
          <Plus className="w-4 h-4 text-brand-maroon" />
          Tambah Venue
        </button>
      </div>

      {/* ─── BARIS CARDS LIST VENUE ─── */}
      <div className="w-full flex flex-col gap-4">
        {venuesData.map((venue) => (
          <div 
            key={venue.id} 
            className="w-full p-4 bg-white rounded-2xl shadow-sm border border-brand-pink-light/30 flex flex-col md:flex-row justify-start items-start md:items-center gap-6 hover:shadow-md transition-shadow"
          >
            {/* Foto Venue / Placeholder */}
            <div className="w-full md:w-32 h-24 rounded-xl overflow-hidden bg-brand-pink-light/10 shrink-0 border border-brand-pink-light/20">
              <img className="w-full h-full object-cover" src="https://placehold.co/128x96" alt={venue.name} />
            </div>

            {/* Informasi Detail Venue */}
            <div className="flex-1 flex flex-col gap-1.5 min-w-0">
              <div className="flex items-center gap-3">
                <h3 className="text-brand-navy text-lg font-bold tracking-tight truncate">{venue.name}</h3>
                <span className="px-2.5 py-0.5 bg-emerald-50 border border-emerald-100 text-emerald-600 text-[10px] font-bold rounded-full uppercase tracking-wider">
                  {venue.status}
                </span>
              </div>

              {/* Sub-info metadata */}
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-stone-400 text-xs font-medium">
                <div className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-stone-400" />
                  <span>{venue.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Activity className="w-3.5 h-3.5 text-stone-400" />
                  <span>{venue.category}</span>
                </div>
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="w-3.5 h-3.5 fill-current" />
                  <span className="font-bold text-stone-500">{venue.rating}</span>
                </div>
              </div>

              {/* Harga Sewa */}
              <div className="pt-1">
                <span className="text-brand-maroon text-base font-extrabold">{venue.price}</span>
                <span className="text-stone-400 text-xs font-medium"> / jam</span>
              </div>
            </div>

            {/* Tombol Aksi (Edit & Delete) */}
            <div className="flex items-center gap-3 self-end md:self-center pr-2">
              <button className="px-4 py-2 rounded-xl border border-stone-200 text-brand-navy hover:bg-stone-50 text-xs font-bold flex items-center gap-2 transition-colors shadow-sm">
                <Edit3 className="w-3.5 h-3.5 text-brand-navy/70" />
                Edit
              </button>
              <button className="p-2.5 rounded-xl border border-rose-100 text-brand-rose bg-rose-50/30 hover:bg-rose-50 transition-colors shadow-sm">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}