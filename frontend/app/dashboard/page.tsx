"use client";

import React, { useState } from "react";
import { useDashboardRole } from "./layout";
import { Download, TrendingUp } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const role = useDashboardRole();
  // Data untuk grafik ygy
  const [viewMode, setViewMode] = useState<"bulan" | "tahun">("bulan");
  const currentYear = new Date().getFullYear();
  const dataBulan = [
    { name: "Jan", pendapatan: 25000000 },
    { name: "Feb", pendapatan: 32000000 },
    { name: "Mar", pendapatan: 42850000 },
    { name: "Apr", pendapatan: 38000000 },
    { name: "May", pendapatan: 45000000 },
    { name: "Jun", pendapatan: 49000000 },
    { name: "Jul", pendapatan: 41000000 },
    { name: "Aug", pendapatan: 53000000 },
    { name: "Sep", pendapatan: 58000000 },
    { name: "Oct", pendapatan: 62000000 },
    { name: "Nov", pendapatan: 60000000 },
    { name: "Dec", pendapatan: 75000000 },
  ];

  const dataTahun = [
    { name: String(currentYear - 3), pendapatan: 380000000 },
    { name: String(currentYear - 2), pendapatan: 450000000 },
    { name: String(currentYear - 1), pendapatan: 520000000 },
    { name: String(currentYear), pendapatan: 610000000 },
  ];

  const activeData = viewMode === "bulan" ? dataBulan : dataTahun;
  const formatRupiahYAxis = (value: number) => {
    if (value >= 1000000000) return `Rp ${(value / 1000000000).toFixed(1)}M`;
    if (value >= 1000000) return `Rp ${(value / 1000000).toFixed(0)}jt`;
    return `Rp ${value.toLocaleString("id-ID")}`;
  };

  // Data untuk tampilan samping grafik
  const statsData = [
    {
      id: "pendapatan",
      label: "Total Pendapatan Bulan ini",
      value: "Rp 42.850k",
      trend: "12.5%",
      isPositive: true,
      badgeText: "",
    },
    {
      id: "user",
      label: "Total User",
      value: "8,920",
      trend: "24.1%",
      isPositive: true,
      badgeText: "",
    },
    {
      id: "pesanan",
      label: "Total Pesanan",
      value: "1,284",
      trend: "8.2%",
      isPositive: true,
      badgeText: "",
    },
    {
      id: "venue",
      label: "Total Venue",
      value: "42",
      trend: "",
      isPositive: false,
      badgeText: "+ 2 Baru",
    },
  ];
  //  data booking overview iniiii
  const latestBookingsData = [
    {
      id: "b1",
      venue: "Loka Mini Soccer A",
      customer: "Budi Santoso",
      tanggal: "12 Oct, 18:00",
      status: "Selesai",
    },
    {
      id: "b2",
      venue: "Gedung Bulutangkis Prima",
      customer: "Anita Wijaya",
      tanggal: "14 Oct, 20:00",
      status: "Dipesan",
    },
    {
      id: "b3",
      venue: "Tennis Court 2",
      customer: "Rizky Ramadhan",
      tanggal: "15 Oct, 08:00",
      status: "Menunggu",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Selesai":
        return {
          style: "bg-emerald-50 text-emerald-600 border-emerald-200",
          icon: <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />,
        };
      case "Dipesan":
        return {
          style: "bg-brand-navy/5 text-brand-navy border-brand-navy/20",
          icon: <Clock className="w-3.5 h-3.5 text-brand-navy" />,
        };
      case "Menunggu":
        return {
          style: "bg-amber-50 text-amber-600 border-amber-200",
          icon: <AlertCircle className="w-3.5 h-3.5 text-amber-500" />,
        };
      default:
        return {
          style: "bg-stone-100 text-stone-600 border-stone-200",
          icon: <Clock className="w-3.5 h-3.5 text-stone-400" />,
        };
    }
  };

  // Isian Venue Terpopuler
  const popularVenuesData = [
    {
      id: "v1",
      name: "Loka Mini Soccer A",
      image: "https://images.unsplash.com/photo-1518063319789-7217e6706b04?auto=format&fit=crop&w=352&h=198&q=80",
      occupancy: 94,
      bookings: 312,
      isHighOccupancy: true,
    },
    {
      id: "v2",
      name: "Prima Badminton Hall",
      image: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?auto=format&fit=crop&w=352&h=198&q=80",
      occupancy: 88,
      bookings: 284,
      isHighOccupancy: true,
    },
    {
      id: "v3",
      name: "Executive Tennis 2",
      image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=352&h=198&q=80",
      occupancy: 62,
      bookings: 156,
      isHighOccupancy: false,
    },
    {
      id: "v4",
      name: "Central Hoops Arena",
      image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=352&h=198&q=80",
      occupancy: 45,
      bookings: 98,
      isHighOccupancy: false,
    },
  ];

  return (
    <div className="p-12 flex flex-col gap-8 bg-brand-pink-light/20 min-h-screen">
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-stretch">
        {/* 1. GRAFIK TREN REVENUE */}
        <div className="xl:col-span-2 p-5 bg-white rounded-2xl border border-stone-200/60 shadow-sm flex flex-col justify-between min-h-[380px]">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4 w-full mb-6">
            <div className="space-y-1">
              <h3 className="text-brand-navy text-normal font-bold tracking-tight">Perkembangan Pendapatan</h3>
              <p className="text-stone-500 text-small">Performa finansial</p>
            </div>
            <div className="flex items-center gap-3 self-end sm:self-start">
              <div className="p-1 bg-stone-100 rounded-full flex border border-stone-200">
                <button
                  onClick={() => setViewMode("bulan")}
                  className={`px-4 py-1.5 rounded-full text-small transition-all duration-200 ${viewMode === "bulan" ? "bg-brand-navy text-white shadow-sm" : "text-brand-navy/60 hover:text-brand-navy"}`}
                >
                  Per Bulan
                </button>
                <button
                  onClick={() => setViewMode("tahun")}
                  className={`px-4 py-1.5 rounded-full text-small transition-all duration-20 ${viewMode === "tahun" ? "bg-brand-navy text-white shadow-sm" : "text-brand-navy/60 hover:text-brand-navy"}`}
                >
                  Per Tahun
                </button>
              </div>
              <button className="px-4 py-2 bg-brand-navy hover:bg-brand-navy/90 text-white rounded-full flex items-center gap-2 text-small transition-all shadow-sm">
                <Download className="w-3.5 h-3.5" />
                Convert to PDF
              </button>
            </div>
          </div>
          <div className="w-full h-56 mt-2 relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={activeData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPendapatan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0B192C" stopOpacity={0.25} />
                    <stop offset="95%" stopColor="#0B192C" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontWeight: 700, className: "text-small font-sans" }} dy={10} padding={{ left: 40, right: 40 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#6b7280", fontWeight: 600, className: "text-small font-sans" }} tickFormatter={formatRupiahYAxis} dx={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#0B192C",
                    borderRadius: "12px",
                    border: "none",
                    color: "#ffffff",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
                  }}
                  labelStyle={{ color: "#94a3b8", fontWeight: 700, fontSize: "11px" }}
                  itemStyle={{ color: "#ffffff", fontWeight: 600, fontSize: "12px" }}
                  formatter={(value: any) => [`Rp ${Number(value).toLocaleString("id-ID")}`, "Pendapatan"]}
                />
                <Area type="monotone" dataKey="pendapatan" stroke="#0B192C" strokeWidth={2.5} fillOpacity={1} fill="url(#colorPendapatan)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. SUMMARY CARDS KOTAK (KANAN) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {statsData.map((item) => (
            <div key={item.id} className="p-6 h-40 bg-white rounded-2xl border border-brand-pink-light/30 shadow-sm flex flex-col items-center justify-center text-center transition-all duration-200 hover:shadow-md">
              <span className="text-brand-navy text-small font-medium uppercase tracking-wider">{item.label}</span>
              <div className="mt-3 flex flex-col items-center justify-center">
                <div className="text-brand-navy text-xl font-extrabold tracking-tight">{item.value}</div>
                {item.trend ? (
                  <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold mt-1">
                    <TrendingUp className="w-3 h-3" /> {item.trend}
                  </div>
                ) : (
                  item.badgeText && <div className="text-brand-rose text-[10px] font-bold mt-1">{item.badgeText}</div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. BOOKING TERBARU*/}
      <div className="w-full bg-white rounded-2xl border border-brand-navy/10 shadow-sm overflow-hidden flex flex-col">
        <div className="px-8 py-6 border-b border-brand-navy/10 flex justify-between items-center">
          <h3 className="text-brand-navy text-normal font-bold tracking-tight">Booking Terbaru</h3>
          <div className="p-1 bg-stone-100 rounded-full flex border border-stone-200">
            <Link href="/dashboard/bookings" className="px-4 py-1.5 rounded-full text-small transition-all duration-200 bg-brand-navy text-white shadow-sm hover:bg-brand-navy/90 font-semibold">
              Lihat Semua
            </Link>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-brand-navy/10 text-small font-bold text-brand-navy uppercase tracking-wider bg-brand-navy/5">
                <th className="px-8 py-4">Venue</th>
                <th className="px-8 py-4">Customer</th>
                <th className="px-8 py-4">Tanggal</th>
                <th className="px-8 py-4 text-right pr-12">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-navy/5 text-small text-stone-600">
              {latestBookingsData.map((booking) => {
                const statusInfo = getStatusBadge(booking.status);
                return (
                  <tr key={booking.id} className="hover:bg-brand-navy/5 transition-colors duration-200">
                    <td className="px-8 py-4 font-medium text-brand-navy/80">{booking.venue}</td>
                    <td className="px-8 py-4 text-stone-600">{booking.customer}</td>
                    <td className="px-8 py-4 text-stone-400">{booking.tanggal}</td>
                    <td className="px-8 py-4 text-right pr-12">
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold rounded-full border ${statusInfo.style}`}>
                        {statusInfo.icon}
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 4. VENUE TERPOPULER ─── */}
      <div className="w-full p-8 bg-white rounded-2xl border border-brand-navy/10 shadow-sm flex flex-col gap-8">
        <div className="w-full flex justify-between items-center">
          <h3 className="text-brand-navy text-lg font-bold tracking-tight">Venue Terpopuler Saat ini</h3>
          <div className="p-1 bg-stone-100 rounded-full flex border border-stone-200">
            <Link href="/dashboard" className="px-4 py-1.5 rounded-full text-small transition-all duration-200 bg-brand-navy text-white shadow-sm hover:bg-brand-navy/90 font-semibold">
              Unduh Laporan Populasi
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
          {popularVenuesData.map((venue) => (
            <div key={venue.id} className="flex flex-col gap-4 w-full group">
              <div className="w-full aspect-[16/9] rounded-xl overflow-hidden border border-brand-navy/10 bg-brand-navy/5 relative">
                <img className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" src={venue.image} alt={venue.name} />
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="text-brand-navy font-bold text-sm tracking-tight truncate">{venue.name}</h4>
                <div className="flex justify-between items-center text-[10px] font-bold">
                  <div className="flex items-center gap-1.5 text-stone-500">
                    <span className={`w-2 h-2 rounded-full ${venue.isHighOccupancy ? "bg-emerald-500" : "bg-amber-500"}`} />
                    <span>{venue.occupancy}% Occupancy</span>
                  </div>
                  <span className="text-brand-navy/40">{venue.bookings} Bookings</span>
                </div>
                <div className="w-full h-1 bg-brand-navy/10 rounded-full overflow-hidden mt-1">
                  <div style={{ width: `${venue.occupancy}%` }} className="h-full bg-gradient-to-r from-brand-navy to-brand-navy/70 rounded-full transition-all duration-500" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
