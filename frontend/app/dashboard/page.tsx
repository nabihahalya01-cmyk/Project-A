"use client";

import React from "react";
import { Download, TrendingUp } from "lucide-react";

export default function OverviewPage() {
  return (
    <div className="p-12 flex flex-col gap-8 bg-brand-pink-light/10 min-h-screen font-['Plus_Jakarta_Sans']">
      {/* ─── BARIS 1: REVENUE TREND (KIRI) & SUMMARY CARDS (KANAN) ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-stretch">
        {/* KARTU GRAFIK TREN REVENUE */}
        <div className="xl:col-span-2 p-8 bg-white rounded-2xl border border-brand-pink-light/30 shadow-sm flex flex-col justify-between min-h-[300px]">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 w-full">
            <div className="space-y-1">
              <h3 className="text-brand-navy text-xl font-bold tracking-tight">Revenue Trend</h3>
              <p className="text-stone-500 text-sm">Performa finansial sistem LOKA</p>
            </div>

            <div className="flex items-center gap-3 self-end sm:self-start">
              <div className="p-1 bg-brand-pink-light/20 rounded-full flex border border-brand-rose/20">
                <button className="px-4 py-1.5 bg-brand-rose text-white rounded-full text-xs font-bold transition-all shadow-sm">Per Bulan</button>
                <button className="px-4 py-1.5 text-brand-navy/60 rounded-full text-xs font-bold hover:text-brand-navy transition-all">Per Tahun</button>
              </div>
              <button className="px-4 py-2 bg-brand-pink-light/30 hover:bg-brand-pink-light/60 text-brand-maroon rounded-full flex items-center gap-2 text-xs font-bold transition-all shadow-sm">
                <Download className="w-3.5 h-3.5 text-brand-maroon/80" />
                Convert to PDF
              </button>
            </div>
          </div>

          {/* Area Chart Gradient Line LOKA */}
          <div className="relative w-full h-36 flex flex-col justify-end mt-6">
            <div className="w-full h-24 bg-gradient-to-b from-brand-pink-light/30 to-brand-peach-light/0 rounded-xl border-t-2 border-brand-rose relative overflow-hidden flex items-center justify-center">
              <span className="text-xs font-semibold text-brand-rose/60 tracking-wider">Visual Area Chart Line</span>
            </div>

            <div className="w-full pt-3 flex justify-between text-[10px] font-bold text-brand-navy/50 uppercase tracking-widest px-2">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
            </div>
          </div>
        </div>

        {/* 4 SUMMARY CARDS KOTAK (KANAN) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Card 1: Total Pendapatan */}
          <div className="p-6 bg-white rounded-2xl border border-brand-pink-light/30 shadow-sm flex flex-col justify-between">
            <span className="text-brand-navy/40 text-[10px] font-bold uppercase tracking-wider">Total Pendapatan</span>
            <div className="mt-2">
              <div className="text-brand-navy text-xl font-extrabold tracking-tight">Rp 42.850k</div>
              <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold mt-0.5">
                <TrendingUp className="w-3 h-3" /> 12.5%
              </div>
            </div>
          </div>

          {/* Card 2: Total User */}
          <div className="p-6 bg-white rounded-2xl border border-brand-pink-light/30 shadow-sm flex flex-col justify-between">
            <span className="text-brand-navy/40 text-[10px] font-bold uppercase tracking-wider">Total User</span>
            <div className="mt-2">
              <div className="text-brand-navy text-xl font-extrabold tracking-tight">8,920</div>
              <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold mt-0.5">
                <TrendingUp className="w-3 h-3" /> 24.1%
              </div>
            </div>
          </div>

          {/* Card 3: Total Pesanan */}
          <div className="p-6 bg-white rounded-2xl border border-brand-pink-light/30 shadow-sm flex flex-col justify-between">
            <span className="text-brand-navy/40 text-[10px] font-bold uppercase tracking-wider">Total Pesanan</span>
            <div className="mt-2">
              <div className="text-brand-navy text-xl font-extrabold tracking-tight">1,284</div>
              <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold mt-0.5">
                <TrendingUp className="w-3 h-3" /> 8.2%
              </div>
            </div>
          </div>

          {/* Card 4: Total Venue */}
          <div className="p-6 bg-white rounded-2xl border border-brand-pink-light/30 shadow-sm flex flex-col justify-between">
            <span className="text-brand-navy/40 text-[10px] font-bold uppercase tracking-wider">Total Venue</span>
            <div className="mt-2">
              <div className="text-brand-navy text-xl font-extrabold tracking-tight">42</div>
              <div className="flex items-center gap-1 text-brand-rose text-[10px] font-bold mt-0.5">+ 2 Baru</div>
            </div>
          </div>
        </div>
      </div>

      {/* ─── BARIS 2: BOOKING TERBARU (MELEBAR PENUH) ─── */}
      <div className="w-full bg-white rounded-2xl border border-brand-pink-light/30 shadow-sm overflow-hidden flex flex-col">
        <div className="px-8 py-6 border-b border-brand-pink-light/20 flex justify-between items-center">
          <h3 className="text-brand-navy text-lg font-bold tracking-tight">Booking Terbaru</h3>
          <button className="text-brand-rose hover:text-brand-maroon text-xs font-bold transition-colors">Lihat Semua</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-pink-light/20 text-[10px] font-bold text-brand-navy/40 uppercase tracking-wider bg-brand-pink-light/5">
                <th className="px-8 py-4">Venue</th>
                <th className="px-8 py-4">Customer</th>
                <th className="px-8 py-4">Tanggal</th>
                <th className="px-8 py-4 text-right pr-12">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-pink-light/10 text-sm text-stone-600">
              <tr className="hover:bg-brand-pink-light/5 transition-colors">
                <td className="px-8 py-4 font-bold text-brand-navy">Loka Mini Soccer A</td>
                <td className="px-8 py-4 text-brand-navy/80">Budi Santoso</td>
                <td className="px-8 py-4 text-stone-400">12 Oct, 18:00</td>
                <td className="px-8 py-4 text-right pr-12">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-600 border border-emerald-100 text-[10px] font-bold rounded-full">Selesai</span>
                </td>
              </tr>
              <tr className="hover:bg-brand-pink-light/5 transition-colors">
                <td className="px-8 py-4 font-bold text-brand-navy">Gedung Bulutangkis Prima</td>
                <td className="px-8 py-4 text-brand-navy/80">Anita Wijaya</td>
                <td className="px-8 py-4 text-stone-400">14 Oct, 20:00</td>
                <td className="px-8 py-4 text-right pr-12">
                  <span className="px-3 py-1 bg-brand-pink-light/30 text-brand-maroon border border-brand-rose/20 text-[10px] font-bold rounded-full">Dipesan</span>
                </td>
              </tr>
              <tr className="hover:bg-brand-pink-light/5 transition-colors">
                <td className="px-8 py-4 font-bold text-brand-navy">Tennis Court 2</td>
                <td className="px-8 py-4 text-brand-navy/80">Rizky Ramadhan</td>
                <td className="px-8 py-4 text-stone-400">15 Oct, 08:00</td>
                <td className="px-8 py-4 text-right pr-12">
                  <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-100 text-[10px] font-bold rounded-full">Menunggu</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── BARIS 3: VENUE TERPOPULER ─── */}
      <div className="w-full p-8 bg-white rounded-2xl border border-brand-pink-light/30 shadow-sm flex flex-col gap-8">
        <div className="w-full flex justify-between items-center">
          <h3 className="text-brand-navy text-lg font-bold tracking-tight">Venue Terpopuler</h3>
          <button className="px-5 py-2 rounded-full border border-brand-rose/30 text-brand-maroon bg-brand-pink-light/10 hover:bg-brand-pink-light/30 text-xs font-bold transition-all shadow-sm">Unduh Laporan Populasi</button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {/* Card 1 */}
          <div className="flex flex-col gap-4 w-full">
            <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-brand-pink-light/20 bg-brand-pink-light/5">
              <img className="w-full h-full object-cover" src="https://placehold.co/352x198" alt="Loka Mini Soccer A" />
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="text-brand-navy font-bold text-sm tracking-tight truncate">Loka Mini Soccer A</h4>
              <div className="flex justify-between items-center text-[10px] font-bold">
                <div className="flex items-center gap-1.5 text-stone-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>94% Occupancy</span>
                </div>
                <span className="text-brand-navy/40">312 Bookings</span>
              </div>
              <div className="w-full h-1 bg-brand-pink-light/20 rounded-full overflow-hidden mt-1">
                <div className="w-[94%] h-full bg-gradient-to-r from-brand-rose to-brand-peach-light rounded-full" />
              </div>
            </div>
          </div>

          {/* Card 2 */}
          <div className="flex flex-col gap-4 w-full">
            <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-brand-pink-light/20 bg-brand-pink-light/5">
              <img className="w-full h-full object-cover" src="https://placehold.co/352x198" alt="Prima Badminton Hall" />
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="text-brand-navy font-bold text-sm tracking-tight truncate">Prima Badminton Hall</h4>
              <div className="flex justify-between items-center text-[10px] font-bold">
                <div className="flex items-center gap-1.5 text-stone-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-500" />
                  <span>88% Occupancy</span>
                </div>
                <span className="text-brand-navy/40">284 Bookings</span>
              </div>
              <div className="w-full h-1 bg-brand-pink-light/20 rounded-full overflow-hidden mt-1">
                <div className="w-[88%] h-full bg-gradient-to-r from-brand-rose to-brand-peach-light rounded-full" />
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="flex flex-col gap-4 w-full">
            <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-brand-pink-light/20 bg-brand-pink-light/5">
              <img className="w-full h-full object-cover" src="https://placehold.co/352x198" alt="Executive Tennis 2" />
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="text-brand-navy font-bold text-sm tracking-tight truncate">Executive Tennis 2</h4>
              <div className="flex justify-between items-center text-[10px] font-bold">
                <div className="flex items-center gap-1.5 text-stone-500">
                  <span className="w-2 h-2 rounded-full bg-brand-rose/40" />
                  <span>62% Occupancy</span>
                </div>
                <span className="text-brand-navy/40">156 Bookings</span>
              </div>
              <div className="w-full h-1 bg-brand-pink-light/20 rounded-full overflow-hidden mt-1">
                <div className="w-[62%] h-full bg-gradient-to-r from-brand-rose to-brand-peach-light rounded-full" />
              </div>
            </div>
          </div>

          {/* Card 4 */}
          <div className="flex flex-col gap-4 w-full">
            <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-brand-pink-light/20 bg-brand-pink-light/5">
              <img className="w-full h-full object-cover" src="https://placehold.co/352x198" alt="Central Hoops Arena" />
            </div>
            <div className="flex flex-col gap-2">
              <h4 className="text-brand-navy font-bold text-sm tracking-tight truncate">Central Hoops Arena</h4>
              <div className="flex justify-between items-center text-[10px] font-bold">
                <div className="flex items-center gap-1.5 text-stone-500">
                  <span className="w-2 h-2 rounded-full bg-brand-rose/40" />
                  <span>45% Occupancy</span>
                </div>
                <span className="text-brand-navy/40">98 Bookings</span>
              </div>
              <div className="w-full h-1 bg-brand-pink-light/20 rounded-full overflow-hidden mt-1">
                <div className="w-[45%] h-full bg-gradient-to-r from-brand-rose to-brand-peach-light rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
