"use client";

import React, { useState } from "react";
import { useDashboardRole } from "../layout";
import { Filter, Download, UserPlus, Trash2, Shield, X, Check, AlertCircle, Search, ShieldCheck, Building2, ChevronLeft, ChevronRight, ArrowRight, ShieldAlert, Users, Pencil } from "lucide-react";

export default function UsersManagementPage() {
  const [activeTab, setActiveTab] = useState<"daftar" | "akses">("daftar");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [roleFilter, setRoleFilter] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);

  const role = useDashboardRole();
  const [formData, setFormData] = useState({ name: "", email: "", role: "Owner" });
  const [editFormData, setEditFormData] = useState({ id: 0, name: "", email: "", role: "", status: "" });

  const dataPerPage = 10;

  const [allUsersData, setAllUsersData] = useState([
    { id: 1, name: "Ahmad Kurnia", initial: "AK", email: "ahmad.k@loka.id", role: "Superadmin", status: "Aktif" },
    { id: 2, name: "Siti Rahmawati", initial: "SR", email: "rahma.siti@loka.id", role: "Admin", status: "Aktif" },
    { id: 3, name: "Budi Manusia", initial: "BM", email: "budi_gor@gmail.com", role: "Owner", status: "Nonaktif" },
    { id: 4, name: "Dian Permata", initial: "DP", email: "dian.p@loka.id", role: "Admin", status: "Aktif" },
    { id: 5, name: "Hendra Wijaya", initial: "HW", email: "hendra.sports@gmail.com", role: "Owner", status: "Aktif" },
  ]);

  const [permissionsMatrix, setPermissionsMatrix] = useState([
    {
      id: "p1",
      role: "Superadmin",
      desc: "Kewenangan penuh tingkat ekosistem aplikasi pusat LOKA.",
      features: [
        { key: "f1", text: "Membuat dan mengelola akun pendaftaran Owner baru", enabled: true },
        { key: "f2", text: "Melihat laporan keuangan akumulasi dari semua Owner sistem", enabled: true },
        { key: "f3", text: "Mengubah dan mengonfigurasi hak akses operasional Admin", enabled: true },
        { key: "f4", text: "Akses mutlak fitur CRUD Venue dan pengelolaan pesanan User", enabled: true }
      ]
    },
    {
      id: "p2",
      role: "Admin",
      desc: "Kewenangan pengawas operasional lintas operasional bisnis mitra.",
      features: [
        { key: "f5", text: "Melihat laporan keuangan akumulasi dari seluruh data Owner", enabled: true },
        { key: "f6", text: "Akses fitur manajemen CRUD Venue dari tiap masing-masing Owner", enabled: true },
        { key: "f7", text: "Mengelola slot pesanan User sesuai dengan ketersediaan venue Owner", enabled: true }
      ]
    },
    {
      id: "p3",
      role: "Owner",
      desc: "Kewenangan terbatas milik mitra penyedia tempat lapangan.",
      features: [
        { key: "f8", text: "Melihat laporan keuangan internal dari unit Owner itu sendiri", enabled: true },
        { key: "f9", text: "Akses terbatas fitur CRUD khusus untuk venue milik Owner terkait", enabled: true },
        { key: "f10", text: "Mengelola pesanan User terbatas pada ruang lingkup venue Owner", enabled: true }
      ]
    }
  ]);

  const summaryCards = [
    { title: "Jumlah User", count: allUsersData.length.toString(), icon: <Users className="w-6 h-6 text-brand-navy" />, color: "bg-brand-navy/5" },
    { title: "Superadmin", count: allUsersData.filter(u => u.role === "Superadmin").length.toString(), icon: <ShieldAlert className="w-6 h-6 text-emerald-600" />, color: "bg-emerald-50" },
    { title: "Admin", count: allUsersData.filter(u => u.role === "Admin").length.toString(), icon: <Shield className="w-6 h-6 text-amber-600" />, color: "bg-amber-50" },
    { title: "Owner", count: allUsersData.filter(u => u.role === "Owner").length.toString(), icon: <Building2 className="w-6 h-6 text-blue-600" />, color: "bg-blue-50" },
  ];

  const activities = [
    { time: "10 Menit Lalu", type: "bold", text1: "Superadmin mengubah peran ", target: "Dian Permata", text2: " menjadi Admin" },
    { time: "1 Jam Lalu", type: "regular", text1: "Reset akses dilakukan pada akun ", target: "Budi Manusia", text2: "" },
    { time: "Kemarin", type: "plain", text1: "5 Pengguna baru terdaftar dari registrasi Venue Owner", target: "", text2: "" },
  ];

  const filteredUsers = allUsersData.filter((user) => {
    const matchesSearch = user.name.toLowerCase().includes(searchQuery.toLowerCase()) || user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = roleFilter === "all" || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  const totalPages = Math.ceil(filteredUsers.length / dataPerPage) || 1;
  const indexOfLastData = currentPage * dataPerPage;
  const indexOfFirstData = indexOfLastData - dataPerPage;
  const currentTableData = filteredUsers.slice(indexOfFirstData, indexOfLastData);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email) return;

    const initials = formData.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2);
    const newUser = {
      id: Date.now(),
      name: formData.name,
      initial: initials || "UN",
      email: formData.email,
      role: formData.role,
      status: "Aktif",
    };

    setAllUsersData([newUser, ...allUsersData]);
    setFormData({ name: "", email: "", role: "Owner" });
    setIsModalOpen(false);
  };

  const openEditModal = (user: typeof allUsersData[0]) => {
    setEditFormData({ id: user.id, name: user.name, email: user.email, role: user.role, status: user.status });
    setIsEditModalOpen(true);
  };

  const handleEditUser = (e: React.FormEvent) => {
    e.preventDefault();
    setAllUsersData(allUsersData.map(user => 
      user.id === editFormData.id 
        ? { 
            ...user, 
            name: editFormData.name, 
            email: editFormData.email, 
            role: editFormData.role, 
            status: editFormData.status,
            initial: editFormData.name.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) || "UN"
          }
        : user
    ));
    setIsEditModalOpen(false);
  };

  const handleDeleteUser = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus pengguna ini?")) {
      setAllUsersData(allUsersData.filter((user) => user.id !== id));
    }
  };

  const togglePermission = (matrixId: string, featureKey: string) => {
    setPermissionsMatrix(permissionsMatrix.map(matrix => {
      if (matrix.id === matrixId) {
        return {
          ...matrix,
          features: matrix.features.map(f => f.key === featureKey ? { ...f, enabled: !f.enabled } : f)
        };
      }
      return matrix;
    }));
  };

  return (
    <div className="p-8 flex flex-col gap-6 bg-stone-50/30 min-h-screen w-full">
      <div className="w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-stone-200/60 pb-6">
        <div className="space-y-1.5">
          <p className="text-brand-navy text-small max-w-2xl leading-relaxed">
            Kelola hak akses dan profil seluruh pengguna di dalam ekosistem LOKA. Anda dapat memantau status keaktifan, mengubah peran, serta melakukan reset akses untuk menjaga keamanan dan integritas operasional platform secara komprehensif.
          </p>
        </div>

        <button onClick={() => setIsModalOpen(true)} className="px-5 py-2.5 bg-brand-navy hover:bg-brand-navy/90 text-white font-bold text-xs rounded-full shadow-sm flex items-center gap-2 transition-all hover:scale-[1.02] shrink-0">
          <UserPlus className="w-4 h-4" />
          Tambah Pengguna
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {summaryCards.map((card, idx) => (
          <div key={idx} className="p-5 bg-white rounded-2xl border border-brand-navy/10 shadow-sm flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center ${card.color}`}>{card.icon}</div>
            <div className="flex flex-col">
              <span className="text-stone-400 text-[10px] font-bold uppercase tracking-wide">{card.title}</span>
              <span className="text-brand-navy text-2xl font-extrabold mt-0.5">{card.count}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="w-full flex border-b border-stone-200/60 pb-1">
        <div className="p-1 bg-stone-100 rounded-full flex border border-stone-200 shadow-sm">
          <button onClick={() => setActiveTab("daftar")} className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${activeTab === "daftar" ? "bg-brand-navy text-white shadow-sm" : "text-stone-500 hover:text-brand-navy"}`}>
            Daftar Pengguna
          </button>
          <button onClick={() => setActiveTab("akses")} className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${activeTab === "akses" ? "bg-brand-navy text-white shadow-sm" : "text-stone-500 hover:text-brand-navy"}`}>
            Pengaturan Akses
          </button>
        </div>
      </div>

      {activeTab === "daftar" ? (
        <div className="w-full bg-white rounded-3xl border border-brand-navy/10 shadow-sm overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-stone-100 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 bg-stone-50/20">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Cari nama atau alamat email pengguna..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
                className="w-full pl-9 pr-4 py-2 bg-white border border-stone-200 rounded-full text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy shadow-sm"
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 bg-white px-3 py-2 rounded-full border border-stone-200 shadow-sm">
                <Filter className="w-3.5 h-3.5 text-brand-navy/60" />
                <select
                  value={roleFilter}
                  onChange={(e) => {
                    setRoleFilter(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="text-xs font-bold text-brand-navy outline-none bg-transparent cursor-pointer pr-2"
                >
                  <option value="all">Semua Role</option>
                  <option value="Superadmin">Superadmin</option>
                  <option value="Admin">Admin</option>
                  <option value="Owner">Owner</option>
                </select>
              </div>

              <button className="px-4 py-2 rounded-full border border-stone-200 text-brand-navy hover:bg-stone-50 text-xs font-bold flex items-center gap-2 transition-colors shadow-sm">
                <Download className="w-3.5 h-3.5 text-brand-navy/70" /> Export
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[10px] font-bold text-brand-navy uppercase tracking-widest bg-brand-navy/5 border-b border-brand-navy/10">
                  <th className="px-6 py-4 w-4/12">Nama Pengguna</th>
                  <th className="px-6 py-4 w-3/12">Email</th>
                  <th className="px-6 py-4 w-2/12">Role</th>
                  <th className="px-6 py-4 w-2/12 text-center">Status Akun</th>
                  <th className="px-6 py-4 w-1/12 text-right pr-8">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-brand-navy/5 text-sm text-stone-600">
                {currentTableData.length > 0 ? (
                  currentTableData.map((user) => (
                    <tr key={user.id} className="hover:bg-brand-navy/5 transition-colors duration-150">
                      <td className="px-6 py-4 font-bold text-brand-navy">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold bg-brand-navy/5 text-brand-navy`}>{user.initial}</div>
                          <span className="truncate">{user.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-medium text-brand-navy/80">{user.email}</td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 text-[9px] font-extrabold rounded-full uppercase tracking-wider border ${user.role === "Superadmin" ? "bg-brand-navy text-white border-transparent" : "bg-stone-100 text-brand-navy border-stone-200"}`}>
                          {user.role}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-center">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-bold rounded-full ${user.status === "Aktif" ? "bg-emerald-50 text-emerald-600 border border-emerald-100" : "bg-rose-50 text-rose-600 border border-rose-100"}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${user.status === "Aktif" ? "bg-emerald-500" : "bg-rose-500"}`} />
                          {user.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right pr-8">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => openEditModal(user)} className="p-1.5 text-stone-400 hover:text-brand-navy hover:bg-stone-100 rounded-full transition-colors">
                            <Pencil className="w-4 h-4" />
                          </button>
                          <button onClick={() => handleDeleteUser(user.id)} className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-full transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center py-12 text-stone-400 font-medium text-xs">
                      Tidak ditemukan pengguna yang cocok dengan pencarian Anda gais.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 border-t border-stone-100 flex justify-between items-center bg-stone-50/10">
            <span className="text-stone-400 text-xs font-medium">
              Menampilkan {filteredUsers.length > 0 ? indexOfFirstData + 1 : 0}-{Math.min(indexOfLastData, filteredUsers.length)} dari {filteredUsers.length} pengguna
            </span>

            <div className="flex items-center gap-1">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${currentPage === i + 1 ? "bg-brand-navy text-white shadow-sm scale-105" : "text-stone-500 hover:bg-stone-100 font-semibold"}`}
                >
                  {i + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="w-8 h-8 rounded-full border border-stone-200 flex items-center justify-center text-stone-500 hover:bg-stone-50 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="w-full flex flex-col gap-6">
          {permissionsMatrix.map((matrix) => (
            <div key={matrix.id} className="w-full p-6 bg-white rounded-2xl border border-brand-navy/10 shadow-sm flex flex-col gap-4">
              <div className="flex flex-col gap-1">
                <span className="px-3 py-1 bg-brand-navy text-white text-[10px] font-extrabold uppercase tracking-wider rounded-md self-start">Role {matrix.role}</span>
                <p className="text-stone-400 text-xs font-medium mt-1">{matrix.desc}</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-stone-100 pt-4 mt-1">
                {matrix.features.map((feature) => (
                  <div key={feature.key} className="flex items-center justify-between gap-4 text-xs text-brand-navy font-semibold bg-stone-50 p-4 rounded-xl border border-stone-100">
                    <div className="flex items-start gap-2.5">
                      <span className={feature.enabled ? "text-brand-navy" : "text-stone-400 line-through font-medium"}>{feature.text}</span>
                    </div>
                    <button 
                      onClick={() => togglePermission(matrix.id, feature.key)}
                      className={`w-9 h-5 rounded-full p-0.5 transition-colors relative shrink-0 ${feature.enabled ? "bg-brand-navy" : "bg-stone-200"}`}
                    >
                      <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${feature.enabled ? "translate-x-4" : "translate-x-0"}`} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 items-stretch mt-2">
        <div className="xl:col-span-2 p-8 bg-brand-navy/5 border border-brand-navy/10 rounded-2xl flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <h3 className="text-brand-navy text-xl font-extrabold tracking-tight">Kebijakan Kerahasiaan Akun</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              Sebagai administrator, Anda memegang tanggung jawab penuh atas kerahasiaan berkas data pengguna ekosistem MyTix. Seluruh riwayat modifikasi hak akses, pergantian peran, serta penghapusan akun terekam secara otomatis ke dalam sistem pusat audit log demi menjaga akuntabilitas operasional platform.
            </p>
          </div>
          <button className="text-brand-navy hover:opacity-80 text-sm font-bold flex items-center gap-1 transition-colors self-start group">
            Selengkapnya <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="p-6 bg-white border-l-4 border-brand-navy rounded-2xl shadow-sm flex flex-col gap-4">
          <h3 className="text-brand-navy text-sm font-bold tracking-tight">Aktivitas Log Terbaru</h3>
          <div className="flex flex-col gap-4">
            {activities.map((act, idx) => (
              <div key={idx} className="flex gap-3 items-start">
                <span className="w-2 h-2 rounded-full mt-1.5 shrink-0 bg-brand-navy" />
                <div className="flex flex-col min-w-0">
                  <span className="text-stone-400 text-[9px] font-bold uppercase tracking-wider">{act.time}</span>
                  <p className="text-brand-navy text-xs font-semibold mt-0.5 leading-relaxed">
                    {act.text1}
                    {act.target && <span className="font-extrabold">{act.target}</span>}
                    {act.text2}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-navy/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <form onSubmit={handleAddUser} className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-stone-100 flex flex-col gap-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center">
              <div className="space-y-0.5">
                <h4 className="text-brand-navy text-base font-bold tracking-tight">Tambah Pengguna Baru</h4>
                <p className="text-stone-400 text-[10px]">Daftarkan akun pengelola internal atau owner mitra.</p>
              </div>
              <button
                type="button"
                onClick={() => { setIsModalOpen(false); setFormData({ name: "", email: "", role: "Owner" }); }}
                className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Masukkan nama lengkap pengguna..."
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Alamat Email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="contoh: nama.user@loka.id"
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Tentukan Tingkatan Akses (Role)</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none cursor-pointer"
                >
                  <option value="Superadmin">Superadmin</option>
                  <option value="Admin">Admin</option>
                  <option value="Owner">Owner</option>
                </select>
              </div>

              <div className="flex items-start gap-2 bg-amber-50 border border-amber-100 p-3 rounded-xl mt-1 text-amber-800 text-[10px] font-semibold leading-relaxed">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>Akun baru yang dibuat otomatis berstatus aktif. Pastikan email yang dimasukkan sudah benar untuk pengiriman kredensial masuk.</span>
              </div>
            </div>

            <div className="flex gap-2.5 w-full mt-1">
              <button
                type="button"
                onClick={() => { setIsModalOpen(false); setFormData({ name: "", email: "", role: "Owner" }); }}
                className="flex-1 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-bold transition-colors"
              >
                Batal
              </button>
              <button type="submit" className="flex-1 py-2.5 bg-brand-navy hover:bg-brand-navy/90 text-white rounded-xl text-xs font-bold transition-colors shadow-md">
                Simpan Akun
              </button>
            </div>
          </form>
        </div>
      )}

      {isEditModalOpen && (
        <div className="fixed inset-0 bg-brand-navy/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <form onSubmit={handleEditUser} className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-stone-100 flex flex-col gap-5 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center">
              <div className="space-y-0.5">
                <h4 className="text-brand-navy text-base font-bold tracking-tight">Ubah Informasi Pengguna</h4>
                <p className="text-stone-400 text-[10px]">Perbarui rincian profil dan status operasional akun.</p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Nama Lengkap</label>
                <input
                  type="text"
                  required
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  placeholder="Masukkan nama lengkap..."
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Alamat Email</label>
                <input
                  type="email"
                  required
                  value={editFormData.email}
                  onChange={(e) => setEditFormData({ ...editFormData, email: e.target.value })}
                  placeholder="Masukkan alamat email..."
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Tingkatan Akses (Role)</label>
                <select
                  value={editFormData.role}
                  onChange={(e) => setEditFormData({ ...editFormData, role: e.target.value })}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none cursor-pointer"
                >
                  <option value="Superadmin">Superadmin</option>
                  <option value="Admin">Admin</option>
                  <option value="Owner">Owner</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Status Akun</label>
                <select
                  value={editFormData.status}
                  onChange={(e) => setEditFormData({ ...editFormData, status: e.target.value })}
                  className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none cursor-pointer"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Nonaktif">Nonaktif</option>
                </select>
              </div>
            </div>

            <div className="flex gap-2.5 w-full mt-1">
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="flex-1 py-2.5 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-bold transition-colors"
              >
                Batal
              </button>
              <button type="submit" className="flex-1 py-2.5 bg-brand-navy hover:bg-brand-navy/90 text-white rounded-xl text-xs font-bold transition-colors shadow-md">
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}