"use client";
import { useDashboardRole } from "../layout";
import React, { useState, useRef } from "react";
import { Download, Calendar, ArrowUpRight, ArrowLeft, ArrowRight, Eye, Landmark } from "lucide-react";

export default function FinancialReportsPage() {
  const role = useDashboardRole();
  const [selectedOwner, setSelectedOwner] = useState<string>("all");
  const [startDate, setStartDate] = useState<string>("2026-05-01");
  const [endDate, setEndDate] = useState<string>("2026-05-31");
  const [currentPage, setCurrentPage] = useState<number>(1);

  const dateInputRef = useRef<HTMLInputElement>(null);
  const dataPerPage = 10;

  const ownersList = [
    { id: "owner_loka", name: "LOKA Sport Center", type: "Corporate Partner", initial: "LO" },
    { id: "owner_prima", name: "Prima Badminton Group", type: "Individual Owner", initial: "PR" },
    { id: "owner_executive", name: "Executive Club", type: "Studio Partner", initial: "EX" },
  ];

  const rawTransactionsDb = [
    { id: "t1", ownerId: "owner_loka", ownerName: "LOKA Sport Center", type: "Corporate Partner", initial: "LO", code: "TRX-001", gross: 215400000, netOwner: 172320000, commission: 43080000, count: 3520 },
    { id: "t2", ownerId: "owner_prima", ownerName: "Prima Badminton Group", type: "Individual Owner", initial: "PR", code: "TRX-002", gross: 82500000, netOwner: 70125000, commission: 12375000, count: 1240 },
    { id: "t3", ownerId: "owner_executive", ownerName: "Executive Club", type: "Studio Partner", initial: "EX", code: "TRX-003", gross: 42800000, netOwner: 38520000, commission: 4280000, count: 856 },
  ];

  const effectiveOwner = role === "owner" ? "owner_loka" : selectedOwner;

  const filteredTransactions = effectiveOwner === "all" ? rawTransactionsDb : rawTransactionsDb.filter((t) => t.ownerId === effectiveOwner);

  const totalGross = filteredTransactions.reduce((acc, curr) => acc + curr.gross, 0);
  const totalNetLoka = filteredTransactions.reduce((acc, curr) => acc + curr.commission, 0);
  const totalNetOwner = filteredTransactions.reduce((acc, curr) => acc + curr.netOwner, 0);
  const totalVolume = filteredTransactions.reduce((acc, curr) => acc + curr.count, 0);

  const totalPages = Math.ceil(filteredTransactions.length / dataPerPage) || 1;
  const indexOfLastData = currentPage * dataPerPage;
  const indexOfFirstData = indexOfLastData - dataPerPage;
  const currentTableData = filteredTransactions.slice(indexOfFirstData, indexOfLastData);

  const formatRupiah = (num: number) => {
    if (num >= 1000000000) return `Rp ${(num / 1000000000).toFixed(1)}M`;
    if (num >= 1000000) return `Rp ${(num / 1000000).toFixed(1)}Jt`;
    return `Rp ${num.toLocaleString("id-ID")}`;
  };

  const getSimplifiedPeriodText = (start: string, end: string) => {
    if (!start || !end) return "Pilih Periode";
    const dStart = new Date(start);
    const dEnd = new Date(end);
    const months = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

    if (dStart.getMonth() === dEnd.getMonth() && dStart.getFullYear() === dEnd.getFullYear()) {
      return `${months[dStart.getMonth()]} ${dStart.getFullYear()}`;
    } else if (dStart.getFullYear() === dEnd.getFullYear()) {
      return `${months[dStart.getMonth()]} - ${months[dEnd.getMonth()]} ${dStart.getFullYear()}`;
    }
    return `${months[dStart.getMonth()]} ${dStart.getFullYear()} - ${months[dEnd.getMonth()]} ${dEnd.getFullYear()}`;
  };

  const handleButtonClick = () => {
    if (dateInputRef.current) {
      try {
        dateInputRef.current.showPicker();
      } catch (err) {
        dateInputRef.current.click();
      }
    }
  };

  const currentOwnerName = ownersList.find((o) => o.id === effectiveOwner)?.name || "Seluruh Mitra";

  return (
    <div className="p-8 flex flex-col gap-6 bg-stone-50/30 min-h-screen w-full">
      <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 border-b border-stone-200/60 pb-6">
        <div className="space-y-1">
          <p className="text-stone-500 text-small max-w-xl leading-relaxed">Pantau pertumbuhan pendapatan kotor, kalkulasi komisi platform MyTix, serta akumulasi total bagi hasil milik mitra secara real-time.</p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap w-full lg:w-auto justify-start lg:justify-end">
          {role === "superadmin" && (
            <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-full border border-stone-200 shadow-sm">
              <Landmark className="w-3.5 h-3.5 text-brand-navy/60" />
              <select
                value={selectedOwner}
                onChange={(e) => {
                  setSelectedOwner(e.target.value);
                  setCurrentPage(1);
                }}
                className="text-xs font-bold text-brand-navy outline-none bg-transparent cursor-pointer pr-3"
              >
                <option value="all">Semua Owner / Mitra</option>
                {ownersList.map((o) => (
                  <option key={o.id} value={o.id}>
                    {o.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="relative">
            <button
              type="button"
              onClick={handleButtonClick}
              className="bg-white px-4 py-2.5 rounded-full border border-stone-200 shadow-sm text-xs font-bold text-brand-navy hover:bg-stone-50 transition-colors flex items-center gap-2 h-9 min-w-[160px] justify-center"
            >
              <Calendar className="w-3.5 h-3.5 text-brand-navy/60" />
              <span>{getSimplifiedPeriodText(startDate, endDate)}</span>
            </button>
            <input
              type="date"
              ref={dateInputRef}
              value={startDate}
              onChange={(e) => {
                const val = e.target.value;
                if (!val) return;
                setStartDate(val);
                const chosenDate = new Date(val);
                const lastDay = new Date(chosenDate.getFullYear(), chosenDate.getMonth() + 1, 0).getDate();
                const yearStr = chosenDate.getFullYear();
                const monthStr = String(chosenDate.getMonth() + 1).padStart(2, "0");
                setEndDate(`${yearStr}-${monthStr}-${lastDay}`);
              }}
              className="absolute left-0 top-0 opacity-0 w-0 h-0 pointer-events-none"
            />
          </div>

          <button
            onClick={() => alert(`Laporan CSV untuk ${currentOwnerName} berhasil diunduh gais!`)}
            className="px-5 py-2 bg-brand-navy hover:bg-brand-navy/90 text-white font-bold text-xs rounded-full shadow-sm flex items-center gap-1.5 transition-all hover:scale-[1.02]"
          >
            <Download className="w-4 h-4" />
            Export CSV
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 w-full">
        <div className="p-6 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] rounded-2xl border border-brand-navy/30 shadow-md flex flex-col justify-between min-h-[140px] hover:scale-[1.01] transition-all">
          <div className="flex justify-between items-center w-full">
            <span className="text-stone-300 text-[10px] font-bold uppercase tracking-wide">Total Pendapatan Kotor</span>
            <span className="px-2 py-0.5 bg-white/10 text-stone-200 text-[9px] font-extrabold rounded-full uppercase tracking-wider border border-white/10">Gross</span>
          </div>
          <div className="mt-4 flex flex-col gap-0.5">
            <span className="text-white text-2xl font-extrabold tracking-tight">{formatRupiah(totalGross)}</span>
            <div className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold">
              <ArrowUpRight className="w-3 h-3" /> +12.5% vs rentang lalu
            </div>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] rounded-2xl border border-brand-navy/30 shadow-md flex flex-col justify-between min-h-[140px] hover:scale-[1.01] transition-all">
          <div className="flex justify-between items-center w-full">
            <span className="text-stone-300 text-[10px] font-bold uppercase tracking-wide">Komisi Bersih MyTix</span>
            <span className="px-2 py-0.5 bg-white/10 text-stone-200 text-[9px] font-extrabold rounded-full uppercase tracking-wider border border-white/10">Platform</span>
          </div>
          <div className="mt-4 flex flex-col gap-0.5">
            <span className="text-white text-2xl font-extrabold tracking-tight">{formatRupiah(totalNetLoka)}</span>
            <div className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold">
              <ArrowUpRight className="w-3 h-3" /> 20% Tarif Admin
            </div>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-br from-[#0B1329] via-[#132247] to-[#0B1329] rounded-2xl border border-brand-navy/40 shadow-md flex flex-col justify-between min-h-[140px] hover:scale-[1.01] transition-all">
          <div className="flex justify-between items-center w-full">
            <span className="text-stone-300 text-[10px] font-bold uppercase tracking-wide">Distribusi Net Partner</span>
            <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[9px] font-extrabold rounded-full uppercase tracking-wider">Mitra</span>
          </div>
          <div className="mt-4 flex flex-col gap-0.5">
            <span className="text-emerald-400 text-2xl font-extrabold tracking-tight">{formatRupiah(totalNetOwner)}</span>
            <div className="flex items-center gap-1 text-stone-300/70 text-[10px] font-bold">80% Hak Owner Venue</div>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] rounded-2xl border border-brand-navy/30 shadow-md flex flex-col justify-between min-h-[140px] hover:scale-[1.01] transition-all">
          <div className="flex justify-between items-center w-full">
            <span className="text-stone-300 text-[10px] font-bold uppercase tracking-wide">Volume Transaksi Sukses</span>
            <span className="px-2 py-0.5 bg-white/10 text-stone-200 text-[9px] font-extrabold rounded-full uppercase tracking-wider border border-white/10">Volume</span>
          </div>
          <div className="mt-4 flex flex-col gap-0.5">
            <span className="text-white text-2xl font-extrabold tracking-tight">{totalVolume.toLocaleString("id-ID")}</span>
            <div className="flex items-center gap-1 text-emerald-400 text-[10px] font-bold">Booking terverifikasi</div>
          </div>
        </div>
      </div>

      <div className="w-full bg-white rounded-3xl border border-brand-navy/10 shadow-sm overflow-hidden flex flex-col">
        <div className="px-6 py-4 border-b border-stone-100 flex justify-between items-center bg-stone-50/20">
          <h3 className="text-brand-navy text-sm font-extrabold tracking-wider uppercase">Rincian Pembukuan Transaksi</h3>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] font-bold text-brand-navy uppercase tracking-widest border-b border-brand-navy/10 bg-brand-navy/5">
                <th className="px-6 py-4 w-3/12">Nama Unit Owner</th>
                <th className="px-6 py-4 w-2/12">Total Transaksi</th>
                <th className="px-6 py-4 w-2/12">Pendapatan Kotor</th>
                <th className="px-6 py-4 w-2/12">Net ke Owner</th>
                <th className="px-6 py-4 w-2/12">Komisi MyTix</th>
                <th className="px-6 py-4 w-1/12 text-center pr-6">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-navy/5 text-sm text-stone-600">
              {currentTableData.length > 0 ? (
                currentTableData.map((item) => (
                  <tr key={item.id} className="hover:bg-brand-navy/5 transition-colors duration-150">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-brand-navy/5 text-brand-navy rounded-xl flex items-center justify-center font-bold text-xs shadow-sm shrink-0">{item.initial}</div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-brand-navy font-bold text-xs truncate">{item.ownerName}</span>
                          <span className="text-stone-400 text-[10px] mt-0.5 truncate">{item.type}</span>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-bold text-brand-navy">{item.count}</td>
                    <td className="px-6 py-4 font-bold text-brand-navy">{formatRupiah(item.gross)}</td>
                    <td className="px-6 py-4 font-bold text-emerald-600">{formatRupiah(item.netOwner)}</td>
                    <td className="px-6 py-4 font-bold text-brand-navy/70">{formatRupiah(item.commission)}</td>
                    <td className="px-6 py-4 text-center pr-6">
                      <button
                        type="button"
                        onClick={() => alert(`Detail invoice ${item.code} - ${item.ownerName} siap diluncurkan!`)}
                        className="p-1.5 px-3 border border-stone-200 text-brand-navy hover:bg-stone-50 rounded-full text-xs font-bold inline-flex items-center gap-1 transition-colors shadow-sm"
                      >
                        <Eye className="w-3.5 h-3.5" /> Detail
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-stone-400 font-semibold text-xs">
                    Tidak ditemukan data laporan berkas finansial pada owner ini gais.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 border-t border-stone-100 flex justify-between items-center bg-stone-50/10">
          <span className="text-stone-400 text-xs font-medium">
            Menampilkan {filteredTransactions.length > 0 ? indexOfFirstData + 1 : 0}-{Math.min(indexOfLastData, filteredTransactions.length)} dari {filteredTransactions.length} baris pembukuan
          </span>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;
              return (
                <button
                  key={pageNumber}
                  type="button"
                  onClick={() => setCurrentPage(pageNumber)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200
                    ${currentPage === pageNumber ? "bg-brand-navy text-white shadow-sm scale-105" : "text-stone-500 hover:bg-stone-100 font-semibold"}`}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
