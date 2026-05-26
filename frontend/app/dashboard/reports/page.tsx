"use client";

import React from "react";
import { Download, ChevronDown, Calendar, ArrowUpRight, ArrowDownRight, ArrowLeft, ArrowRight, Eye } from "lucide-react";

export default function FinancialReportsPage() {
  // 🎯 Data Ringkasan Finansial (4 Kartu Besar Atas)
  const financialSummary = [
    {
      title: "Total Pendapatan Kotor",
      value: "Rp 452,8M",
      badge: "Revenue",
      desc: "Akumulasi seluruh transaksi di platform LOKA",
      trend: "12%",
      isPositive: true,
      bgStyle: "bg-gradient-to-br from-brand-rose/20 to-brand-pink-light/10 text-brand-maroon border-brand-rose/10",
    },
    {
      title: "Pendapatan Bersih LOKA",
      value: "Rp 67,9M",
      badge: "Net",
      desc: "Total komisi admin platform setelah bagi hasil",
      trend: "15% Margin",
      isPositive: true,
      bgStyle: "bg-gradient-to-br from-brand-peach-light/30 to-brand-pink-light/10 text-brand-maroon border-brand-rose/10",
    },
    {
      title: "Total Distribusi Owner",
      value: "Rp 384,9M",
      badge: "Partner",
      desc: "Dana yang telah ditransfer ke mitra pemilik venue",
      trend: "2%",
      isPositive: false,
      bgStyle: "bg-white text-brand-navy border-brand-pink-light/30",
    },
    {
      title: "Total Transaksi",
      value: "12.482",
      badge: "Volume",
      desc: "Jumlah booking sukses yang telah diverifikasi",
      trend: "",
      isPositive: true,
      bgStyle: "bg-white text-brand-navy border-brand-pink-light/30",
    },
  ];

  // 🎯 Data Tabel Rincian Per Owner
  const ownersData = [
    {
      name: "Universitas Mulia",
      initial: "UM",
      type: "Corporate Partner",
      transactions: "3,520",
      gross: "Rp 215.400.000",
      netOwner: "Rp 172.320.000",
      commission: "Rp 43.080.000",
      avatarColor: "bg-brand-rose/20 text-brand-maroon",
    },
    {
      name: "Budi Santoso",
      initial: "BS",
      type: "Individual Owner",
      transactions: "1,240",
      gross: "Rp 82.500.000",
      netOwner: "Rp 70.125.000",
      commission: "Rp 12.375.000",
      avatarColor: "bg-brand-peach-light/40 text-brand-maroon",
    },
    {
      name: "Siska Amelia",
      initial: "SA",
      type: "Studio Partner",
      transactions: "856",
      gross: "Rp 42.800.000",
      netOwner: "Rp 38.520.000",
      commission: "Rp 4.280.000",
      avatarColor: "bg-brand-pink-light/40 text-brand-maroon",
    },
  ];

  return (
    <div className="p-12 flex flex-col gap-10 bg-gradient-to-br from-stone-50 via-brand-pink-light/5 to-brand-rose/5 min-h-screen font-['Plus_Jakarta_Sans']">
      
      {/* ─── HEADER SECTION ─── */}
      <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div className="space-y-2">
          <h2 className="text-brand-navy text-4xl font-extrabold tracking-tight">Laporan Keuangan</h2>
          <p className="text-stone-500 text-sm max-w-md leading-relaxed">
            Pantau pertumbuhan pendapatan, komisi platform, dan distribusi bagi hasil kepada pemilik venue secara real-time melalui dashboard analytics.
          </p>
        </div>
        
        {/* Controls: Filter Owner, Rentang Waktu, Download Button */}
        <div className="p-2 bg-brand-pink-light/20 border border-brand-rose/10 rounded-2xl flex items-center gap-3 flex-wrap shadow-sm">
          <button className="px-4 py-2.5 bg-white border border-stone-200/60 rounded-xl text-stone-600 text-sm font-semibold flex items-center gap-6 shadow-sm hover:bg-stone-50 transition-colors">
            <span>Semua Owner</span>
            <ChevronDown className="w-4 h-4 text-stone-400" />
          </button>
          
          <button className="px-4 py-2.5 bg-white border border-stone-200/60 rounded-xl text-stone-600 text-sm font-semibold flex items-center gap-2 shadow-sm hover:bg-stone-50 transition-colors">
            <Calendar className="w-4 h-4 text-stone-400" />
            <span>Rentang Waktu</span>
          </button>

          <button className="px-6 py-2.5 bg-gradient-to-r from-brand-rose to-[#FFCCB6] hover:opacity-95 text-brand-maroon font-bold text-sm rounded-full shadow-sm flex items-center gap-2 transition-all hover:scale-[1.02]">
            <Download className="w-4 h-4" />
            Unduh Laporan (CSV)
          </button>
        </div>
      </div>

      {/* ─── BARIS METRICS CARDS: GRID 4 KOLOM RESPONSIVE ─── */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {financialSummary.map((card, idx) => (
          <div 
            key={idx} 
            className={`p-8 rounded-3xl border shadow-sm flex flex-col justify-between min-h-[220px] transition-all hover:shadow-md ${card.bgStyle}`}
          >
            <div className="flex justify-between items-center w-full">
              <span className="w-8 h-8 rounded-full bg-brand-navy/5 flex items-center justify-center font-bold text-sm">
                $
              </span>
              <span className="px-3 py-1 bg-white/60 border border-white/40 text-brand-navy/60 text-[10px] font-extrabold rounded-full uppercase tracking-wider">
                {card.badge}
              </span>
            </div>

            <div className="space-y-1 mt-4">
              <span className="text-brand-navy/50 text-xs font-bold uppercase tracking-wider block">{card.title}</span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold tracking-tight block">{card.value}</span>
                {card.trend && (
                  <span className={`inline-flex items-center gap-0.5 text-xs font-bold ${card.isPositive ? 'text-emerald-600' : 'text-brand-rose'}`}>
                    {card.isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                    {card.trend}
                  </span>
                )}
              </div>
            </div>

            <p className="text-stone-400 text-[11px] font-medium leading-normal mt-3 pt-2 border-t border-brand-pink-light/20">
              {card.desc}
            </p>
          </div>
        ))}
      </div>

      {/* ─── TABEL DETAIL DATA PER OWNER ─── */}
      <div className="w-full bg-white rounded-[32px] border border-brand-pink-light/30 shadow-sm overflow-hidden flex flex-col">
        {/* Table Header */}
        <div className="px-10 py-7 border-b border-brand-pink-light/20 flex justify-between items-center bg-stone-50/20">
          <h3 className="text-brand-navy text-xl font-extrabold tracking-tight">RINCIAN LAPORAN PER OWNER</h3>
        </div>

        {/* Responsive Table Layout */}
        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs font-bold text-brand-navy/40 uppercase tracking-widest border-b border-brand-pink-light/20 bg-brand-pink-light/5">
                <th className="px-10 py-5">Nama Owner</th>
                <th className="px-10 py-5">Total Transaksi</th>
                <th className="px-10 py-5">Pendapatan Kotor</th>
                <th className="px-10 py-5">Net ke Owner</th>
                <th className="px-10 py-5">Komisi LOKA</th>
                <th className="px-10 py-5 text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-pink-light/10 text-sm text-stone-600">
              {ownersData.map((owner, idx) => (
                <tr key={idx} className="hover:bg-brand-pink-light/5 transition-colors">
                  {/* Nama Owner */}
                  <td className="px-10 py-5">
                    <div className="flex items-center gap-4">
                      <div className={`w-11 h-11 rounded-xl flex items-center justify-center font-bold text-sm shadow-sm ${owner.avatarColor}`}>
                        {owner.initial}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-brand-navy font-bold text-sm">{owner.name}</span>
                        <span className="text-stone-400 text-xs mt-0.5">{owner.type}</span>
                      </div>
                    </div>
                  </td>
                  {/* Total Transaksi */}
                  <td className="px-10 py-5 font-bold text-brand-navy">{owner.transactions}</td>
                  {/* Pendapatan Kotor */}
                  <td className="px-10 py-5 font-bold text-brand-navy">{owner.gross}</td>
                  {/* Net ke Owner */}
                  <td className="px-10 py-5 font-bold text-emerald-600">{owner.netOwner}</td>
                  {/* Komisi LOKA */}
                  <td className="px-10 py-5 font-bold text-brand-maroon">{owner.commission}</td>
                  {/* Aksi */}
                  <td className="px-10 py-5 text-center">
                    <button className="px-5 py-1.5 border border-brand-navy/30 text-brand-navy hover:bg-brand-pink-light/10 rounded-full text-xs font-bold flex items-center gap-1 mx-auto transition-colors shadow-sm">
                      <Eye className="w-3.5 h-3.5" /> Detail
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Pagination Footer */}
        <div className="px-10 py-6 border-t border-brand-pink-light/20 flex justify-between items-center bg-stone-50/10">
          <span className="text-stone-400 text-xs font-bold uppercase tracking-wider">Halaman 1 dari 4</span>
          <div className="flex items-center gap-1.5">
            <button className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-400 hover:bg-stone-50 disabled:opacity-40" disabled>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button className="w-8 h-8 bg-brand-navy text-white rounded-full flex items-center justify-center text-xs font-bold shadow-sm">1</button>
            <button className="w-8 h-8 rounded-full text-stone-500 hover:bg-stone-100 flex items-center justify-center text-xs font-bold transition-colors">2</button>
            <button className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-50 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}