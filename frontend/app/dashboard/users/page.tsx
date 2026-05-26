"use client";

import React from "react";
import { Plus, Filter, Download, ShieldAlert, ArrowLeft, ArrowRight, UserPlus, Trash2, Shield, Settings } from "lucide-react";

export default function UsersManagementPage() {
  // 🎯 Data Summary Box
  const summaryCards = [
    { title: "Jumlah User", count: "1,284", color: "bg-brand-rose/20 text-brand-maroon" },
    { title: "Admin", count: "12", color: "bg-brand-peach-light/40 text-brand-maroon" },
    { title: "Superadmin", count: "3", color: "bg-stone-200/60 text-stone-700" },
    { title: "Owner", count: "48", color: "bg-brand-pink-light/30 text-brand-maroon" },
  ];

  // 🎯 Data Tabel Pengguna
  const usersData = [
    { name: "Ahmad Kurnia", initial: "AK", email: "ahmad.k@loka.id", role: "Superadmin", status: "Aktif", isDarkRole: true },
    { name: "Siti Rahmawati", initial: "SR", email: "rahma.siti@loka.id", role: "Admin", status: "Aktif", isDarkRole: false },
    { name: "Budi Manusia", initial: "BM", email: "budi_gor@gmail.com", role: "Owner", status: "Nonaktif", isDarkRole: false },
  ];

  // 🎯 Data Aktivitas Terbaru
  const activities = [
    { time: "10 Menit Lalu", type: "bold", text1: "Superadmin mengubah peran ", target: "Dian Permata", text2: " menjadi Admin" },
    { time: "1 Jam Lalu", type: "regular", text1: "Reset akses dilakukan pada akun ", target: "Budi Manusia", text2: "" },
    { time: "Kemarin", type: "plain", text1: "5 Pengguna baru terdaftar dari registrasi Venue Owner", target: "", text2: "" },
  ];

  return (
    <div className="p-12 flex flex-col gap-8 bg-gradient-to-br from-stone-50 via-brand-pink-light/5 to-brand-rose/5 min-h-screen font-['Plus_Jakarta_Sans']">
      {/* ─── HEADER SECTION ─── */}
      <div className="w-full flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6">
        <div className="space-y-1.5">
          <span className="text-brand-rose text-xs font-bold uppercase tracking-[2.40px]">Manajemen Sistem</span>
          <h2 className="text-brand-navy text-4xl font-extrabold tracking-tight">Manajemen Pengguna</h2>
          <p className="text-stone-500 text-sm max-w-2xl leading-relaxed mt-2">
            Kelola hak akses dan profil seluruh pengguna di dalam ekosistem LOKA. Anda dapat memantau status keaktifan, mengubah peran, serta melakukan reset akses untuk menjaga keamanan dan integritas operasional platform venue olahraga
            kami secara komprehensif.
          </p>
        </div>

        <button className="px-6 py-3 bg-gradient-to-r from-brand-rose to-[#FFCCB6] hover:opacity-95 text-brand-maroon font-bold text-sm rounded-full shadow-sm flex items-center gap-2 transition-all hover:scale-[1.02] shrink-0">
          <UserPlus className="w-4 h-4" />
          Tambah Pengguna
        </button>
      </div>

      {/* ─── SUMMARY GRID CARDS ─── */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {summaryCards.map((card, idx) => (
          <div key={idx} className="p-6 bg-white rounded-3xl border border-brand-pink-light/30 shadow-sm flex items-center gap-5">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold ${card.color.split(" ")[0]}`}>
              <Shield className={`w-6 h-6 ${card.color.split(" ")[1]}`} />
            </div>
            <div className="flex flex-col">
              <span className="text-stone-400 text-xs font-bold uppercase tracking-wide">{card.title}</span>
              <span className="text-brand-navy text-3xl font-extrabold mt-0.5">{card.count}</span>
            </div>
          </div>
        ))}
      </div>

      {/* ─── TAB NAVIGATION ─── */}
      <div className="w-full flex border-b border-brand-pink-light/20 pb-1">
        <div className="p-1 bg-brand-pink-light/10 rounded-full flex border border-brand-rose/10 shadow-sm">
          <button className="px-6 py-2.5 bg-white text-brand-navy rounded-full shadow-sm text-sm font-bold transition-all">Daftar Pengguna</button>
          <button className="px-6 py-2.5 text-stone-400 hover:text-brand-navy rounded-full text-sm font-bold transition-all">Pengaturan Akses</button>
        </div>
      </div>

      {/* ─── MAIN LIST TABLE ─── */}
      <div className="w-full bg-white rounded-3xl border border-brand-pink-light/30 shadow-sm overflow-hidden flex flex-col">
        {/* Table Header Controls */}
        <div className="px-8 py-6 border-b border-brand-pink-light/20 flex justify-between items-center bg-stone-50/20">
          <h3 className="text-brand-navy text-lg font-bold">Daftar Pengguna Aktif</h3>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 rounded-full border border-stone-200 text-brand-navy hover:bg-stone-50 text-sm font-bold flex items-center gap-2 transition-colors shadow-sm">
              <Filter className="w-4 h-4 text-brand-navy/70" /> Filter
            </button>
            <button className="px-4 py-2 rounded-full border border-stone-200 text-brand-navy hover:bg-stone-50 text-sm font-bold flex items-center gap-2 transition-colors shadow-sm">
              <Download className="w-4 h-4 text-brand-navy/70" /> Export
            </button>
          </div>
        </div>

        {/* Responsive Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs font-bold text-brand-navy/40 uppercase tracking-wider bg-brand-pink-light/10 border-b border-brand-pink-light/20">
                <th className="px-8 py-5">Nama Pengguna</th>
                <th className="px-8 py-5">Email</th>
                <th className="px-8 py-5">Role</th>
                <th className="px-8 py-5 text-center">Status Akun</th>
                <th className="px-8 py-5 text-right pr-12">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-pink-light/10 text-sm text-stone-600">
              {usersData.map((user, idx) => (
                <tr key={idx} className="hover:bg-brand-pink-light/5 transition-colors">
                  {/* Nama Pengguna */}
                  <td className="px-8 py-4 font-bold text-brand-navy">
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${user.role === "Superadmin" ? "bg-brand-rose/20 text-brand-maroon" : user.role === "Admin" ? "bg-brand-peach-light/40 text-brand-maroon" : "bg-stone-200 text-stone-600"}`}
                      >
                        {user.initial}
                      </div>
                      <span>{user.name}</span>
                    </div>
                  </td>
                  {/* Email */}
                  <td className="px-8 py-4 font-medium text-brand-navy/80">{user.email}</td>
                  {/* Role Badge */}
                  <td className="px-8 py-4">
                    <span
                      className={`px-4 py-1 text-[10px] font-extrabold rounded-full uppercase tracking-wide border ${user.isDarkRole ? "bg-brand-navy text-white border-transparent" : user.role === "Admin" ? "bg-brand-rose text-white border-transparent" : "bg-gradient-to-r from-brand-rose to-[#FFCCB6] text-brand-maroon border-transparent"}`}
                    >
                      {user.role}
                    </span>
                  </td>
                  {/* Status */}
                  <td className="px-8 py-4 text-center">
                    <span
                      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-bold rounded-full ${user.status === "Aktif" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-rose-50 text-brand-rose border border-rose-100"}`}
                    >
                      <span className={`w-2 h-2 rounded-full ${user.status === "Aktif" ? "bg-emerald-500" : "bg-brand-rose"}`} />
                      {user.status}
                    </span>
                  </td>
                  {/* Aksi */}
                  <td className="px-8 py-4 text-right pr-12">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 text-stone-400 hover:text-brand-navy hover:bg-stone-100 rounded-full transition-colors">
                        <Settings className="w-4 h-4" />
                      </button>
                      <button className="p-2 text-brand-rose hover:text-brand-maroon hover:bg-rose-50 rounded-full transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Pagination Footer */}
        <div className="px-8 py-5 border-t border-brand-pink-light/20 flex justify-between items-center bg-stone-50/10">
          <span className="text-stone-400 text-sm font-medium">Menampilkan 1-10 dari 1,284 pengguna</span>
          <div className="flex items-center gap-1.5">
            <button className="w-9 h-9 rounded-full border border-stone-200 flex items-center justify-center text-stone-400 hover:bg-stone-50 disabled:opacity-40 transition-colors" disabled>
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button className="w-9 h-9 bg-brand-navy text-white rounded-full flex items-center justify-center text-sm font-bold shadow-sm">1</button>
            <button className="w-9 h-9 rounded-full border border-stone-200 text-stone-500 hover:bg-stone-50 flex items-center justify-center text-sm font-bold transition-colors">2</button>
            <button className="w-9 h-9 rounded-full border border-stone-200 text-stone-500 hover:bg-stone-50 flex items-center justify-center text-sm font-bold transition-colors">3</button>
            <button className="w-9 h-9 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-50 transition-colors">
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ─── BOTTOM SECTION: PRIVACY POLICY & RECENT ACTIVITY ─── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-stretch mt-2">
        {/* KARTU PRIVASI (Kiri - Lebar) */}
        <div className="xl:col-span-2 p-10 bg-gradient-to-br from-brand-navy/5 to-brand-rose/5 border border-brand-pink-light/30 rounded-3xl flex flex-col justify-between gap-6 relative overflow-hidden">
          <div className="space-y-4">
            <h3 className="text-brand-navy text-2xl font-extrabold tracking-tight">Kebijakan Privasi &amp; Keamanan Data</h3>
            <p className="text-stone-600 text-base leading-relaxed">
              Sebagai administrator, Anda memiliki tanggung jawab penuh atas kerahasiaan data pengguna. Pastikan setiap perubahan peran didasarkan pada prosedur standar operasional (SOP) yang berlaku. Seluruh aktivitas audit log terekam
              secara otomatis untuk menjamin akuntabilitas manajemen akun dalam sistem pusat LOKA.
            </p>
          </div>
          <button className="text-brand-rose hover:text-brand-maroon text-base font-bold flex items-center gap-2 transition-colors self-start group">
            Baca Selengkapnya
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* KARTU AKTIVITAS TERBARU (Kanan - Sempit) */}
        <div className="p-8 bg-white border-l-4 border-brand-rose rounded-3xl shadow-sm flex flex-col gap-6">
          <h3 className="text-brand-navy text-base font-bold tracking-tight">Aktivitas Terbaru</h3>
          <div className="flex flex-col gap-6">
            {activities.map((act, idx) => (
              <div key={idx} className="flex gap-4 items-start">
                <span className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${idx === 0 ? "bg-emerald-500" : idx === 1 ? "bg-brand-rose" : "bg-brand-navy"}`} />
                <div className="flex flex-col min-w-0">
                  <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wider">{act.time}</span>
                  <p className="text-brand-navy text-sm font-medium mt-0.5 leading-relaxed">
                    {act.text1}
                    {act.target && <span className="font-bold text-brand-maroon">{act.target}</span>}
                    {act.text2}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
