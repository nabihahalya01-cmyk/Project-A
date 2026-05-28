"use client";

import React, { useState } from "react";
import { useDashboardRole } from "../layout";
import { Plus, MapPin, Activity, Star, Trash2, Search, X, Landmark, Pencil, Upload, Image as ImageIcon } from "lucide-react";

export default function VenuesManagementPage() {
  const role = useDashboardRole();
  const [selectedOwner, setSelectedOwner] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  
  const [formData, setFormData] = useState({ name: "", location: "", category: "Pertemuan & Acara", price: "", ownerId: "owner_loka" });
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  
  const [editFormData, setEditFormData] = useState({ id: 0, name: "", location: "", category: "", price: "", ownerId: "" });
  const [editUploadedImages, setEditUploadedImages] = useState<string[]>([]);

  const ownersList = [
    { id: "owner_loka", name: "LOKA Sport Center" },
    { id: "owner_prima", name: "Prima Badminton Group" },
    { id: "owner_executive", name: "Executive Club" }
  ];

  const [allVenuesData, setAllVenuesData] = useState([
    { id: 1, ownerId: "owner_loka", name: "Grand Hall Convention", location: "Jakarta Pusat", category: "Pertemuan & Acara", rating: "4.9", price: 5000000, images: ["https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=300&q=80"] },
    { id: 2, ownerId: "owner_prima", name: "Executive Meeting Room Center", location: "Jakarta Selatan", category: "Pertemuan & Acara", rating: "4.8", price: 4500000, images: ["https://images.unsplash.com/photo-1431540015161-0bf868a2d407?auto=format&fit=crop&w=300&q=80"] },
    { id: 3, ownerId: "owner_executive", name: "Creative Studio Hub Premium", location: "Bandung", category: "Pertemuan & Acara", rating: "4.6", price: 300000, images: ["https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=300&q=80"] },
    { id: 4, ownerId: "owner_loka", name: "Loka Coworking Space Elite", location: "Jakarta Selatan", category: "Pertemuan & Acara", rating: "4.7", price: 150000, images: ["https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=300&q=80"] },
    { id: 5, ownerId: "owner_executive", name: "Amphitheater Mega Stage", location: "Surabaya", category: "Pertemuan & Acara", rating: "4.5", price: 7500000, images: ["https://images.unsplash.com/photo-1507676184212-d03ab07a01bf?auto=format&fit=crop&w=300&q=80"] }
  ]);

  const filteredVenues = allVenuesData.filter((venue) => {
    const matchesSearch = venue.name.toLowerCase().includes(searchQuery.toLowerCase()) || venue.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesOwner = role === "owner" ? venue.ownerId === "owner_loka" : (selectedOwner === "all" || venue.ownerId === selectedOwner);
    return matchesSearch && matchesOwner;
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, isEdit: boolean) => {
    if (!e.target.files) return;
    
    const filesArray = Array.from(e.target.files);
    const currentImagesCount = isEdit ? editUploadedImages.length : uploadedImages.length;
    
    if (currentImagesCount + filesArray.length > 5) {
      alert("Maksimal foto yang diperbolehkan hanya 5 gais!");
      return;
    }

    const newImageUrls = filesArray.map(file => URL.createObjectURL(file));

    if (isEdit) {
      setEditUploadedImages([...editUploadedImages, ...newImageUrls]);
    } else {
      setUploadedImages([...uploadedImages, ...newImageUrls]);
    }
  };

  const removeUploadedImage = (indexToRemove: number, isEdit: boolean) => {
    if (isEdit) {
      setEditUploadedImages(editUploadedImages.filter((_, idx) => idx !== indexToRemove));
    } else {
      setUploadedImages(uploadedImages.filter((_, idx) => idx !== indexToRemove));
    }
  };

  const handleAddVenue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    const defaultImage = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=300&q=80";

    const newVenue = {
      id: Date.now(),
      ownerId: role === "owner" ? "owner_loka" : formData.ownerId,
      name: formData.name,
      location: formData.location || "Lokasi Belum Diatur",
      category: formData.category,
      rating: "5.0",
      price: Number(formData.price),
      images: uploadedImages.length > 0 ? uploadedImages : [defaultImage]
    };

    setAllVenuesData([newVenue, ...allVenuesData]);
    setFormData({ name: "", location: "", category: "Pertemuan & Acara", price: "", ownerId: "owner_loka" });
    setUploadedImages([]);
    setIsModalOpen(false);
  };

  const openEditModal = (venue: typeof allVenuesData[0]) => {
    setEditFormData({ id: venue.id, name: venue.name, location: venue.location, category: venue.category, price: venue.price.toString(), ownerId: venue.ownerId });
    setEditUploadedImages(venue.images);
    setIsEditModalOpen(true);
  };

  const handleEditVenue = (e: React.FormEvent) => {
    e.preventDefault();
    const defaultImage = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=300&q=80";
    
    setAllVenuesData(allVenuesData.map(v => 
      v.id === editFormData.id 
        ? { 
            ...v, 
            name: editFormData.name, 
            location: editFormData.location, 
            category: editFormData.category, 
            price: Number(editFormData.price), 
            ownerId: editFormData.ownerId, 
            images: editUploadedImages.length > 0 ? editUploadedImages : [defaultImage] 
          }
        : v
    ));
    setIsEditModalOpen(false);
  };

  const handleDeleteVenue = (id: number) => {
    if (confirm("Apakah Anda yakin ingin menghapus bangunan venue ini?")) {
      setAllVenuesData(allVenuesData.filter(v => v.id !== id));
    }
  };

  return (
    <div className="p-8 flex flex-col gap-6 bg-stone-50/30 min-h-screen w-full">
      <div className="w-full flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-stone-200/60 pb-6">
        <div className="space-y-1">
          <p className="text-stone-500 text-small max-w-xl leading-relaxed">Konfigurasi operasional inventaris gedung, tarif sewa, serta hak kuasa kelola mitra terdaftar.</p>
        </div>

        <div className="flex items-center gap-3 self-stretch md:self-auto justify-between md:justify-start">
          {role === "superadmin" && (
            <div className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-full border border-stone-200 shadow-sm">
              <Landmark className="w-4 h-4 text-brand-navy/60" />
              <select 
                value={selectedOwner}
                onChange={(e) => setSelectedOwner(e.target.value)}
                className="text-xs font-bold text-brand-navy outline-none bg-transparent cursor-pointer pr-4"
              >
                <option value="all">Semua Pemilik / Owner</option>
                {ownersList.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
              </select>
            </div>
          )}
          
          <button 
            onClick={() => setIsModalOpen(true)}
            className="px-5 py-2.5 bg-brand-navy hover:bg-brand-navy/90 text-white font-bold text-xs rounded-full shadow-sm flex items-center gap-2 transition-all hover:scale-[1.02] shrink-0"
          >
            <Plus className="w-4 h-4" />
            Tambah Venue
          </button>
        </div>
      </div>

      <div className="w-full bg-white p-4 rounded-2xl border border-brand-navy/10 shadow-sm">
        <div className="relative w-full max-w-md">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input 
            type="text"
            placeholder="Cari nama gedung, ruang pertemuan, studio, atau lokasi..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-full text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy focus:bg-white shadow-sm transition-all"
          />
        </div>
      </div>

      <div className="w-full px-2 py-1 flex justify-between items-center text-xs font-bold text-brand-navy/60 animate-in fade-in duration-200">
        <div>
          Menampilkan <span className="text-brand-navy font-extrabold text-sm mx-0.5">{filteredVenues.length}</span> item
          {selectedOwner !== "all" && (
            <span> milik <span className="text-brand-navy font-extrabold">{ownersList.find(o => o.id === selectedOwner)?.name}</span></span>
          )}
        </div>
      </div>

      <div className="w-full flex flex-col gap-4">
        {filteredVenues.length > 0 ? (
          filteredVenues.map((venue) => {
            const matchedOwnerName = ownersList.find(o => o.id === venue.ownerId)?.name || "Internal Mitra";
            return (
              <div key={venue.id} className="w-full p-4 bg-white rounded-2xl shadow-sm border border-brand-navy/10 flex flex-col md:flex-row justify-start items-start md:items-center gap-5 hover:shadow-md transition-all">
                <div className="w-full md:w-36 aspect-[4/3] md:h-24 rounded-xl overflow-hidden bg-stone-100 shrink-0 border border-stone-200/60 shadow-sm relative group">
                  <img className="w-full h-full object-cover transition-transform duration-300 hover:scale-105" src={venue.images[0]} alt={venue.name} />
                  {venue.images.length > 1 && (
                    <span className="absolute bottom-1 right-1 bg-brand-navy/80 px-1.5 py-0.5 text-[9px] text-white font-bold rounded">
                      +{venue.images.length - 1} Foto
                    </span>
                  )}
                </div>

                <div className="flex-1 flex flex-col gap-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-brand-navy text-base font-bold tracking-tight truncate">{venue.name}</h3>
                    <span className="px-2 py-0.5 bg-emerald-50 border border-emerald-200 text-emerald-600 text-[9px] font-extrabold rounded-md uppercase tracking-wider">Aktif</span>
                    {role === "superadmin" && (
                      <span className="px-2 py-0.5 bg-brand-navy text-white text-[9px] font-bold rounded-md uppercase truncate max-w-[150px]">
                        Owner: {matchedOwnerName}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5 text-stone-400 text-xs font-medium">
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{venue.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Activity className="w-3.5 h-3.5" />
                      <span>{venue.category}</span>
                    </div>
                    <div className="flex items-center gap-0.5 text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span className="font-bold text-stone-500">{venue.rating}</span>
                    </div>
                  </div>

                  <div className="pt-1">
                    <span className="text-brand-navy text-base font-extrabold">Rp {venue.price.toLocaleString("id-ID")}</span>
                    <span className="text-stone-400 text-xs font-medium"> / jam</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end md:self-center pr-1">
                  <button 
                    onClick={() => openEditModal(venue)}
                    className="p-2 px-3 rounded-xl border border-stone-200 text-brand-navy hover:bg-stone-50 text-xs font-bold flex items-center gap-1.5 transition-colors shadow-sm"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDeleteVenue(venue.id)}
                    className="p-2 rounded-xl border border-rose-100 text-rose-600 bg-rose-50/50 hover:bg-rose-100 transition-colors shadow-sm"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="w-full text-center py-16 bg-white rounded-2xl border border-brand-navy/10 text-stone-400 font-semibold text-xs shadow-sm">
            Tidak ditemukan data venue pada kriteria pencarian ini gais.
          </div>
        )}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-brand-navy/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <form onSubmit={handleAddVenue} className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-stone-100 flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center">
              <div className="space-y-0.5">
                <h4 className="text-brand-navy text-base font-bold tracking-tight">Tambah Venue Baru</h4>
                <p className="text-stone-400 text-[10px]">Daftarkan bangunan gedung, lapangan, atau ruang baru.</p>
              </div>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {role === "superadmin" && (
                <div className="flex flex-col gap-1">
                  <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Kepemilikan Mitra (Owner)</label>
                  <select
                    value={formData.ownerId}
                    onChange={(e) => setFormData({ ...formData, ownerId: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none cursor-pointer"
                  >
                    {ownersList.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
                  </select>
                </div>
              )}

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Nama Venue</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Contoh: Hall Convention Utama"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Lokasi Wilayah</label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  placeholder="Contoh: Jakarta Barat"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Kategori</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none cursor-pointer"
                >
                  <option value="Aktivitas & Olahraga">Aktivitas & Olahraga</option>
                  <option value="Pertemuan & Acara">Pertemuan & Acara</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Upload Foto Venue (Maks 5 Foto)</label>
                <div className="w-full flex flex-col gap-2">
                  <label className="w-full border-2 border-dashed border-stone-200 hover:border-brand-navy bg-stone-50 p-4 rounded-xl flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors">
                    <Upload className="w-5 h-5 text-stone-400" />
                    <span className="text-[11px] font-bold text-brand-navy">Klik untuk upload gambar</span>
                    <span className="text-[9px] text-stone-400 font-medium">Format JPG, PNG (Maksimal 5)</span>
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*"
                      disabled={uploadedImages.length >= 5}
                      onChange={(e) => handleFileChange(e, false)}
                      className="hidden" 
                    />
                  </label>

                  {uploadedImages.length > 0 && (
                    <div className="grid grid-cols-5 gap-1.5 p-1 bg-stone-50 rounded-xl border border-stone-100">
                      {uploadedImages.map((imgUrl, index) => (
                        <div key={index} className="aspect-square bg-white rounded-lg border border-stone-200 relative overflow-hidden group">
                          <img src={imgUrl} className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={() => removeUploadedImage(index, false)}
                            className="absolute inset-0 bg-rose-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Harga Sewa Per Jam (Rupiah)</label>
                <input
                  type="number"
                  required
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                  placeholder="Contoh: 150000"
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>
            </div>

            <div className="flex gap-2 w-full mt-1">
              <button
                type="button"
                onClick={() => { setIsModalOpen(false); setUploadedImages([]); }}
                className="flex-1 py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-bold transition-colors"
              >
                Batal
              </button>
              <button type="submit" className="flex-1 py-2 bg-brand-navy hover:bg-brand-navy/90 text-white rounded-xl text-xs font-bold transition-colors shadow-md">
                Simpan Venue
              </button>
            </div>
          </form>
        </div>
      )}

      {isEditModalOpen && (
        <div className="fixed inset-0 bg-brand-navy/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <form onSubmit={handleEditVenue} className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl border border-stone-100 flex flex-col gap-4 animate-in fade-in zoom-in-95 duration-150">
            <div className="flex justify-between items-center">
              <div className="space-y-0.5">
                <h4 className="text-brand-navy text-base font-bold tracking-tight">Ubah Rincian Venue</h4>
                <p className="text-stone-400 text-[10px]">Perbarui informasi profil, berkas foto, dan tarif operasional sewa.</p>
              </div>
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="w-7 h-7 rounded-full bg-stone-100 flex items-center justify-center text-stone-500 hover:bg-stone-200 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {role === "superadmin" && (
                <div className="flex flex-col gap-1">
                  <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Pemilik Mitra (Owner)</label>
                  <select
                    value={editFormData.ownerId}
                    onChange={(e) => setEditFormData({ ...editFormData, ownerId: e.target.value })}
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none cursor-pointer"
                  >
                    {ownersList.map(o => <option key={o.id} value={o.id}>{o.name}</option>)}
                  </select>
                </div>
              )}

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Nama Venue</label>
                <input
                  type="text"
                  required
                  value={editFormData.name}
                  onChange={(e) => setEditFormData({ ...editFormData, name: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Lokasi Wilayah</label>
                <input
                  type="text"
                  required
                  value={editFormData.location}
                  onChange={(e) => setEditFormData({ ...editFormData, location: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Kategori</label>
                <select
                  value={editFormData.category}
                  onChange={(e) => setEditFormData({ ...editFormData, category: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none cursor-pointer"
                >
                  <option value="Aktivitas & Olahraga">Aktivitas & Olahraga</option>
                  <option value="Pertemuan & Acara">Pertemuan & Acara</option>
                </select>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Kelola Berkas Foto (Maks 5 Foto)</label>
                <div className="w-full flex flex-col gap-2">
                  <label className="w-full border-2 border-dashed border-stone-200 hover:border-brand-navy bg-stone-50 p-4 rounded-xl flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-colors">
                    <Upload className="w-5 h-5 text-stone-400" />
                    <span className="text-[11px] font-bold text-brand-navy">Klik untuk tambah gambar baru</span>
                    <input 
                      type="file" 
                      multiple 
                      accept="image/*"
                      disabled={editUploadedImages.length >= 5}
                      onChange={(e) => handleFileChange(e, true)}
                      className="hidden" 
                    />
                  </label>

                  {editUploadedImages.length > 0 && (
                    <div className="grid grid-cols-5 gap-1.5 p-1 bg-stone-50 rounded-xl border border-stone-100">
                      {editUploadedImages.map((imgUrl, index) => (
                        <div key={index} className="aspect-square bg-white rounded-lg border border-stone-200 relative overflow-hidden group">
                          <img src={imgUrl} className="w-full h-full object-cover" />
                          <button 
                            type="button"
                            onClick={() => removeUploadedImage(index, true)}
                            className="absolute inset-0 bg-rose-600/80 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1">
                <label className="text-stone-500 text-[10px] font-bold uppercase tracking-wider">Harga Sewa Per Jam (Rupiah)</label>
                <input
                  type="number"
                  required
                  value={editFormData.price}
                  onChange={(e) => setEditFormData({ ...editFormData, price: e.target.value })}
                  className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-semibold text-brand-navy outline-none focus:border-brand-navy"
                />
              </div>
            </div>

            <div className="flex gap-2 w-full mt-1">
              <button
                type="button"
                onClick={() => setIsEditModalOpen(false)}
                className="flex-1 py-2 bg-stone-100 hover:bg-stone-200 text-stone-600 rounded-xl text-xs font-bold transition-colors"
              >
                Batal
              </button>
              <button type="submit" className="flex-1 py-2 bg-brand-navy hover:bg-brand-navy/90 text-white rounded-xl text-xs font-bold transition-colors shadow-md">
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}