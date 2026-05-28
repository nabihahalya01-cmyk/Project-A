"use client";

import React, { useState } from "react";
import { ChevronLeft, ChevronRight, CalendarPlus, CheckCircle, Clock, AlertCircle, X, Landmark } from "lucide-react";
import { useDashboardRole } from "../layout";

export default function BookingsPage() {
  const role = useDashboardRole();
  const [selectedOwner, setSelectedOwner] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [formData, setFormData] = useState({ customerName: "", venue: "", date: "", timeSlot: "" });

  const dataPerPage = 10;

  const ownersList = [
    { id: "all", name: "Semua Mitra / Owner" },
    { id: "owner_loka", name: "LOKA Sport Center" },
    { id: "owner_prima", name: "Prima Badminton Group" },
    { id: "owner_executive", name: "Executive Club" },
  ];

  const allBookingsData = [
    { id: 1, ownerId: "owner_loka", venue: "Loka Mini Soccer A", customer: "Budi Santoso", date: "2026-10-12", time: "18.00", status: "Selesai" },
    { id: 2, ownerId: "owner_prima", venue: "Gedung Bulutangkis Prima", customer: "Anita Wijaya", date: "2026-10-14", time: "20.00", status: "Dipesan" },
    { id: 3, ownerId: "owner_executive", venue: "Tennis Court 2", customer: "Rizky Ramadhan", date: "2026-10-15", time: "08.00", status: "Menunggu" },
    { id: 4, ownerId: "owner_loka", venue: "Loka Mini Soccer A", customer: "Dimas Anggara", date: "2026-10-16", time: "19.00", status: "Selesai" },
  ];

  const timeSlotsMaster = [
    { id: "s1", time: "08:00 - 09:00", isBooked: true },
    { id: "s2", time: "10:00 - 11:00", isBooked: false },
    { id: "s3", time: "16:00 - 17:00", isBooked: false },
    { id: "s4", time: "18:00 - 19:00", isBooked: true },
    { id: "s5", time: "20:00 - 21:00", isBooked: false },
  ];

  const getStatusDetails = (status: string) => {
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

  const filteredBookings = selectedOwner === "all" ? allBookingsData : allBookingsData.filter((b) => b.ownerId === selectedOwner);

  const totalPages = Math.ceil(filteredBookings.length / dataPerPage);
  const indexOfLastData = currentPage * dataPerPage;
  const indexOfFirstData = indexOfLastData - dataPerPage;
  const currentTableData = filteredBookings.slice(indexOfFirstData, indexOfLastData);

  const resetForm = () => setFormData({ customerName: "", venue: "", date: "", timeSlot: "" });

  return (
    <div className="p-8 flex flex-col gap-6 bg-stone-50/30 min-h-screen w-full">
      <div className="w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-200/60 pb-6">
        <div className="space-y-1.5">
          <p className="text-brand-navy text-small max-w-2xl leading-relaxed">Halaman pusat untuk memantau rekap data dan status seluruh pesanan. Anda dapat memanfaatkan sistem ini untuk mendaftarkan pesanan secara langsung di tempat. Pantau konfirmasi otomatis dan input manual dalam satu gerbang.</p>
        </div>

        {role === "superadmin" && (
          <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-full border border-stone-200 shadow-sm shrink-0">
            <Landmark className="w-4 h-4 text-brand-navy/60" />
            <select
              value={selectedOwner}
              onChange={(e) => {
                setSelectedOwner(e.target.value);
                setCurrentPage(1);
              }}
              className="text-xs font-bold text-brand-navy outline-none bg-transparent cursor-pointer pr-4"
            >
              {ownersList.map((owner) => (
                <option key={owner.id} value={owner.id}>
                  {owner.name}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="px-8 py-5 bg-white rounded-2xl border border-brand-navy/10 shadow-sm flex flex-col gap-1">
          <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wide">Total Akumulasi Booking</span>
          <span className="text-brand-navy text-2xl font-extrabold tracking-tight">
            {filteredBookings.length} / {allBookingsData.length} <span className="text-xs font-medium text-stone-400">(Filtered Data)</span>
          </span>
        </div>
        <div className="px-8 py-5 bg-white rounded-2xl border border-brand-navy/10 shadow-sm flex flex-col gap-1">
          <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wide">Pendapatan Operasional</span>
          <span className="text-brand-navy text-2xl font-extrabold tracking-tight">Rp {selectedOwner === "all" ? "42.8M" : selectedOwner === "owner_loka" ? "24.5Jt" : "12.4Jt"}</span>
        </div>
      </div>

      <div className="w-full p-8 bg-white rounded-3xl border border-brand-navy/10 shadow-sm flex flex-col gap-6">
        <div className="w-full flex justify-between items-center">
          <h3 className="text-brand-navy text-lg font-bold tracking-tight">Daftar Slot Reservasi</h3>
          <span className="text-xs text-stone-400 font-medium">Data transaksi terverifikasi sistem MyTix</span>
        </div>

        <div className="overflow-x-auto w-full">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] font-bold text-brand-navy uppercase tracking-widest border-b border-brand-navy/10 bg-brand-navy/5">
                <th className="px-6 py-4 w-4/12">Venue</th>
                <th className="px-6 py-4 w-3/12">Customer</th>
                <th className="px-6 py-4 w-3/12">Tanggal & Jam</th>
                <th className="px-6 py-4 w-2/12 text-right pr-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-navy/5 text-sm text-stone-600">
              {currentTableData.length > 0 ? (
                currentTableData.map((item) => {
                  const statusInfo = getStatusDetails(item.status);
                  return (
                    <tr key={item.id} className="hover:bg-brand-navy/5 transition-colors duration-200">
                      <td className="px-6 py-5 font-bold text-brand-navy">{item.venue}</td>
                      <td className="px-6 py-5 font-medium text-brand-navy/80">{item.customer}</td>
                      <td className="px-6 py-5 text-stone-400 font-medium">
                        {item.date} — <span className="text-brand-navy/60 font-bold">{item.time}</span>
                      </td>
                      <td className="px-6 py-5 text-right pr-6">
                        <span className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold border ${statusInfo.style}`}>
                          {statusInfo.icon}
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-10 text-stone-400 font-medium text-xs">
                    Tidak ada data booking slot pada owner ini gais.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex justify-end items-center gap-2 border-t border-stone-100 pt-4 mt-2">
          <button
            onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;
              return (
                <button
                  key={pageNumber}
                  onClick={() => setCurrentPage(pageNumber)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-200
                    ${currentPage === pageNumber ? "bg-brand-navy text-white shadow-sm scale-105" : "text-stone-500 hover:bg-stone-100 font-semibold"}`}
                >
                  {pageNumber}
                </button>
              );
            })}
            {totalPages > 3 && (
              <>
                <span className="px-1 text-stone-400 text-xs">...</span>
                <button className="w-8 h-8 rounded-full text-stone-500 hover:bg-stone-100 flex items-center justify-center text-xs font-semibold">12</button>
              </>
            )}
          </div>

          <button
            onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages || totalPages === 0}
            className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-50 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <button
        onClick={() => setIsModalOpen(true)}
        className="fixed bottom-10 right-12 px-8 py-4 bg-brand-navy hover:bg-brand-navy/90 text-white font-extrabold text-base rounded-full shadow-xl flex items-center gap-3 transition-all hover:scale-105 active:scale-95 z-40"
      >
        <CalendarPlus className="w-5 h-5" />
        Manual Booking
      </button>

      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-navy/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white w-full max-w-md rounded-3xl p-8 shadow-2xl border border-stone-100 flex flex-col gap-6 animate-in fade-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <h4 className="text-brand-navy text-lg font-bold tracking-tight">Form Manual Booking</h4>
                <p className="text-stone-400 text-[11px]">Sistem proteksi tabrakan jadwal otomatis.</p>
              </div>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
                className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Nama Pelanggan / Institusi</label>
                <input
                  type="text"
                  value={formData.customerName}
                  onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                  placeholder="Masukkan nama booking..."
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Pilih Lapangan / Venue</label>
                <select
                  value={formData.venue}
                  onChange={(e) => setFormData({ ...formData, venue: e.target.value, timeSlot: "" })}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none cursor-pointer"
                >
                  <option value="">-- Pilih Venue --</option>
                  <option value="loka">Loka Mini Soccer A</option>
                  <option value="prima">Gedung Bulutangkis Prima</option>
                </select>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Pilih Tanggal Main</label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value, timeSlot: "" })}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none cursor-pointer"
                />
              </div>

              {formData.venue && formData.date && (
                <div className="flex flex-col gap-2 mt-2 animate-in fade-in slide-in-from-top-2 duration-200">
                  <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Pilih Slot Jam Tersedia</label>
                  <div className="grid grid-cols-2 gap-2">
                    {timeSlotsMaster.map((slot) => (
                      <button
                        key={slot.id}
                        disabled={slot.isBooked}
                        onClick={() => setFormData({ ...formData, timeSlot: slot.id })}
                        className={`py-2 px-3 text-[11px] font-bold rounded-xl border transition-all text-center
                          ${
                            slot.isBooked
                              ? "bg-stone-100 text-stone-300 border-stone-200 line-through cursor-not-allowed"
                              : formData.timeSlot === slot.id
                                ? "bg-brand-navy text-white border-brand-navy shadow-sm scale-95"
                                : "bg-white text-brand-navy border-stone-200 hover:border-brand-navy"
                          }`}
                      >
                        {slot.time} {slot.isBooked && " (Full)"}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="flex gap-3 w-full mt-2">
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
                className="flex-1 py-3 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-bold transition-colors"
              >
                Batal
              </button>
              <button
                disabled={!formData.timeSlot || !formData.customerName}
                onClick={() => {
                  alert(`Booking manual untuk ${formData.customerName} sukses disimpan ke DB!`);
                  setIsModalOpen(false);
                  resetForm();
                }}
                className="flex-1 py-3 bg-brand-navy hover:bg-brand-navy/90 text-white rounded-xl text-xs font-bold transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-md"
              >
                Simpan Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
