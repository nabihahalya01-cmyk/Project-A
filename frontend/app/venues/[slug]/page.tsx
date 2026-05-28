"use client";

import React, { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { 
  MapPin, Star, ShieldAlert, Calendar, ShieldCheck, 
  Loader2, Info, ArrowLeft, QrCode, CreditCard, Smartphone
} from "lucide-react";
import * as LucideIcons from "lucide-react";

import { apiFetch } from "@/src/services/apiService"; 
import { authService } from "@/src/services/authService"; // <-- IMPORT authService
import { UserProfile } from "@/src/types/user"; // <-- IMPORT tipe data (sesuaikan path-nya jika perlu)

interface IconType {
  name?: string; 
  link?: string;
}

interface Court {
  id: number;
  name: string;
  price: number;
}

interface VenueData {
  id: number;
  name: string;
  starting_price: number;
  rating: number;
  description: string;
  address: { city: string; district: string } | null;
  photos: { link: string }[] | null;
  facilities: { name: string; icon: IconType }[] | null;
  policies: { title: string; description: string; icon: IconType }[] | null;
  courts: Court[] | null;
  defaultSlots?: string[]; 
}

interface PaymentMethod {
  id: number;
  code: string;
  name: string;
  type: string;
  fee_type: string;
  fee_amount: number;
  platform_fee: number;
}

export default function VenueDetailPage() {
  const params = useParams();
  const router = useRouter();
  const venueSlug = params.slug;

  // PERBAIKAN 1: Ganti useValidate dengan state lokal untuk user
  const [user, setUser] = useState<UserProfile | null>(null);

  const [venue, setVenue] = useState<VenueData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedCourt, setSelectedCourt] = useState<Court | null>(null);
  const [selectedSlots, setSelectedSlots] = useState<string[]>([]);
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [isLoadingSlots, setIsLoadingSlots] = useState(false);

  const [bookingStep, setBookingStep] = useState<'SELECTION' | 'CHECKOUT'>('SELECTION');
  const [isProcessingBooking, setIsProcessingBooking] = useState(false);
  
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethod | null>(null);

  // PERBAIKAN 2: Fetch Profile menggunakan authService
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const data = await authService.getProfile();
        if (data && data.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (err) {
        setUser(null); // Jika error (token expired/belum login), pastikan user null
      }
    };
    fetchUser();
  }, []);

  // Fetch Payment Methods
  useEffect(() => {
    const fetchPaymentMethods = async () => {
      try {
        const response = await apiFetch(`/payment-methods`);
        if (response.data) {
          setPaymentMethods(response.data || []);
          if (response.data && response.data.length > 0) {
            setSelectedPayment(response.data[0]); 
          }
        }
      } catch (err) {
        console.error("Gagal mengambil daftar metode pembayaran", err);
      }
    };

    fetchPaymentMethods();
  }, []);

  // Fetch Venue Detail
  useEffect(() => {
    const fetchVenueDetail = async () => {
      try {
        const response = await apiFetch(`/venues/${venueSlug}`);

        if (response.error) {
          throw new Error("Gagal mengambil data lapangan");
        }

        const data: VenueData = response.data; 

        setVenue(data);
        
        if (data.courts && data.courts.length > 0) {
          setSelectedCourt(data.courts[0]);
        }

        setAvailableSlots(data.defaultSlots || []);

      } catch (err: any) {
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    };

    if (venueSlug) {
      fetchVenueDetail();
    }
  }, [venueSlug]);

  // Fetch Available Slots
  useEffect(() => {
    if (!selectedCourt?.id || !selectedDate || !venueSlug) return;

    const fetchSlots = async () => {
      setIsLoadingSlots(true);
      setSelectedSlots([]); 

      try {
        const response = await apiFetch(
          `/venues/${venueSlug}/slots?court_id=${selectedCourt.id}&date=${selectedDate}`
        );
        
        if (response.data) {
          setAvailableSlots(response.data || []);
        } else {
          setAvailableSlots([]);
        }
      } catch (err) {
        console.error("Gagal mengambil slot waktu", err);
        setAvailableSlots([]);
      } finally {
        setIsLoadingSlots(false);
      }
    };

    fetchSlots();
  }, [selectedCourt?.id, selectedDate, venueSlug]); 

  const DynamicIcon = ({ name }: { name: string }) => {
    const IconComponent = (LucideIcons as any)[name] || Info;
    return <IconComponent className="w-8 h-8 text-gray-700 mb-3" />;
  };

  const DynamicIconSmall = ({ name }: { name: string }) => {
    const IconComponent = (LucideIcons as any)[name] || Info;
    return <IconComponent className="w-5 h-5 text-gray-800 mr-2" />;
  };

  const getPaymentIcon = (type: string) => {
    if (type === 'QRIS') return QrCode;
    if (type === 'EWALLET') return Smartphone;
    return CreditCard;
  };

  const toggleSlot = (slot: string) => {
    if (selectedSlots.includes(slot)) {
      setSelectedSlots(selectedSlots.filter((s) => s !== slot));
    } else {
      setSelectedSlots([...selectedSlots, slot]);
    }
  };

  const platformFee = selectedPayment?.platform_fee || 3000; 
  const baseCourtPrice = selectedCourt && selectedCourt.price ? selectedCourt.price * selectedSlots.length : 0;
  const subTotal = baseCourtPrice + platformFee;
  
  let xenditFee = 0;
  if (selectedPayment) {
    if (selectedPayment.fee_type === 'FLAT') {
      xenditFee = selectedPayment.fee_amount;
    } else if (selectedPayment.fee_type === 'PERCENTAGE') {
      const rate = selectedPayment.fee_amount > 1 ? selectedPayment.fee_amount / 100 : selectedPayment.fee_amount;
      const totalWithFee = subTotal / (1 - rate);
      xenditFee = totalWithFee - subTotal;
    }
  }
  
  const grandTotal = subTotal + xenditFee;

  const handleProceedToPayment = async () => {
    if (!user) {
      alert("Silakan login terlebih dahulu untuk melakukan pemesanan.");
      router.push(`/login?redirect=/venue/${venueSlug}`);
      return;
    }

    if (!venue || !selectedPayment || !selectedCourt || selectedSlots.length === 0) {
      return;
    }

    try {
      setIsProcessingBooking(true);

      const response = await apiFetch("/bookings", {
        method: "POST",
        body: JSON.stringify({
          userId: user.id,
          venueId: venue.id,
          courtId: selectedCourt.id,
          selectedDate: selectedDate,
          selectedSlots: selectedSlots,
          paymentMethod: selectedPayment.code,
        }),
      });

      // apiFetch kita (dengan versi interceptor baru) langsung mereturn data (json)
      // bukan object response dari fetch API murni, jadi ubah logikanya:
      
      const json = response; // Karena apiFetch mereturn await response.json()

      // Jika berhasil (apiFetch tidak melempar error)
      const bookingId = json.data.booking_id;
      router.push(`/payment/${bookingId}`);

    } catch (err: any) {
      // Menangani error dari interceptor apiFetch
      if (err.message.includes("403") || err.booking_id) {
         alert(err.message || "Anda memiliki transaksi yang belum selesai.");
         if (err.booking_id) router.push(`/payment/${err.booking_id}`);
         return;
      }
      if (err.message.includes("Sesi habis") || err.message.includes("401")) {
         router.push(`/login?redirect=/venues/${venueSlug}`);
         return;
      }

      alert(err.message || "Terjadi kesalahan saat memproses booking");
    } finally {
      setIsProcessingBooking(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
        <Loader2 className="w-10 h-10 animate-spin text-rose-500 mb-4" />
        <p className="text-gray-500 font-medium">Memuat detail lapangan...</p>
      </div>
    );
  }

  if (error || !venue) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
          <ShieldAlert className="w-12 h-12 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Oops! Terjadi Kesalahan</h2>
          <p className="text-gray-500">{error || "Venue tidak ditemukan"}</p>
        </div>
      </div>
    );
  }

  const coverImage = venue.photos && venue.photos.length > 0 
    ? venue.photos[0].link 
    : "https://placehold.co/800x400/eeeeee/999999.png?text=Tidak+Ada+Foto";

  return (
    <div className="min-h-screen bg-gray-50 pb-16">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div 
          className="relative w-full h-[400px] rounded-3xl overflow-hidden shadow-md flex items-end p-8"
          style={{
            backgroundImage: `linear-gradient(to top, rgba(0,0,0,0.8), rgba(0,0,0,0.1)), url(${coverImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        >
          <div className="text-white relative z-10">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">{venue.name}</h1>
            <div className="flex items-center space-x-4 text-sm md:text-base font-medium">
              <span className="flex items-center text-gray-200">
                <MapPin className="w-4 h-4 mr-1" />
                {venue.address?.district || "-"}, {venue.address?.city || "-"}
              </span>
              <span className="flex items-center bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400 mr-1" />
                {venue.rating}/5
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Kolom Kiri: Informasi */}
        <div className="col-span-1 lg:col-span-2 space-y-10">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-900 mb-2 md:mb-0">Deskripsi Venue</h2>
            <p className="text-lg text-gray-600">
              <span className="text-2xl font-bold text-gray-900 border-b-2 border-rose-200 pb-1">
                Rp {venue.starting_price?.toLocaleString('id-ID') || 0}
              </span>
              <span className="text-sm"> /jam</span>
            </p>
          </div>

          <div className="bg-[#FAF7F7] p-6 rounded-2xl text-gray-600 leading-relaxed text-sm md:text-base border border-gray-100">
            <p className="mb-4">{venue.description}</p>
          </div>

          {venue.facilities && venue.facilities.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Fasilitas Utama</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {venue.facilities.map((facility, idx) => (
                  <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center hover:shadow-md transition">
                    <DynamicIcon name={facility.icon?.name || "Info"} />
                    <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">{facility.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {venue.policies && venue.policies.length > 0 && (
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Kebijakan Venue</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {venue.policies.map((policy, idx) => (
                  <div key={idx} className="bg-[#EBE5E5] p-6 rounded-2xl border border-gray-200">
                    <div className="flex items-center mb-3">
                      <DynamicIconSmall name={policy.icon?.name || "Info"} />
                      <h3 className="font-bold text-gray-900">{policy.title}</h3>
                    </div>
                    <p className="text-sm text-gray-600 leading-relaxed">{policy.description}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Kolom Kanan: WIDGET 2 STEP */}
        <div className="col-span-1">
          <div className="sticky top-8 bg-white p-6 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-gray-100 overflow-hidden">
            
            {/* --- STEP 1: PEMILIHAN JADWAL --- */}
            {bookingStep === 'SELECTION' && (
              <div className="animate-in fade-in slide-in-from-right-4 duration-300">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Atur Jadwal Bermain</h2>

                <div className="mb-6">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Pilih Lapangan</p>
                  <select 
                    className="w-full bg-gray-50 border border-gray-200 text-gray-900 text-sm rounded-xl focus:ring-rose-500 focus:border-rose-500 block p-3 outline-none cursor-pointer"
                    value={selectedCourt?.id || ""}
                    onChange={(e) => {
                      const selected = venue.courts?.find(c => c.id === Number(e.target.value));
                      if (selected) setSelectedCourt(selected);
                    }}
                  >
                    {venue.courts && venue.courts.map(court => (
                      <option key={court.id} value={court.id}>
                        {court.name} - Rp {(court.price || 0).toLocaleString('id-ID')}/jam
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-6">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Pilih Tanggal</p>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Calendar className="w-5 h-5 text-gray-500" />
                    </div>
                    <input 
                      type="date" 
                      min={new Date().toISOString().split('T')[0]} 
                      className="bg-[#FAF7F7] border border-gray-200 text-gray-900 text-sm rounded-xl block w-full pl-10 p-3 outline-none focus:border-rose-300 cursor-pointer" 
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                    />
                  </div>
                </div>

                <div className="mb-8">
                  <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Slot Waktu Tersedia</p>
                  
                  {isLoadingSlots ? (
                    <div className="flex justify-center items-center py-6">
                      <Loader2 className="w-6 h-6 animate-spin text-rose-500" />
                    </div>
                  ) : availableSlots.length === 0 ? (
                    <div className="text-center py-4 bg-gray-50 rounded-xl border border-gray-100">
                      <p className="text-sm text-gray-500">Tidak ada jadwal tersedia pada hari ini.</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-3 gap-3">
                      {availableSlots.map((slot) => {
                        const isSelected = selectedSlots.includes(slot);
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => toggleSlot(slot)}
                            className={`py-2 text-sm font-medium rounded-xl transition-all border ${
                              isSelected 
                                ? 'bg-[#FFD6D6] border-[#FFD6D6] text-rose-900' 
                                : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300 hover:bg-gray-50'
                            }`}
                          >
                            {slot}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-100 pt-6 space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Total Sewa ({selectedSlots.length} Jam)</span>
                    <span className="font-semibold text-gray-900">Rp {baseCourtPrice.toLocaleString('id-ID')}</span>
                  </div>
                </div>

                <button 
                  type="button"
                  disabled={selectedSlots.length === 0 || paymentMethods.length === 0}
                  onClick={() => setBookingStep('CHECKOUT')}
                  className="w-full bg-[#FFD6D6] hover:bg-[#ffc2c2] text-rose-900 font-bold py-4 rounded-2xl transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  PESAN SEKARANG
                </button>
              </div>
            )}

            {/* --- STEP 2: CHECKOUT & PEMBAYARAN --- */}
            {bookingStep === 'CHECKOUT' && (
              <div className="animate-in fade-in slide-in-from-left-4 duration-300">
                <div className="flex items-center mb-6">
                  <button 
                    type="button"
                    onClick={() => setBookingStep('SELECTION')}
                    className="p-2 -ml-2 mr-2 text-gray-400 hover:text-gray-900 hover:bg-gray-100 rounded-full transition"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>
                  <h2 className="text-xl font-bold text-gray-900">Pembayaran</h2>
                </div>

                <div className="bg-gray-50 p-4 rounded-2xl mb-6 border border-gray-100">
                  <p className="text-sm font-semibold text-gray-900">{selectedCourt?.name}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {selectedDate} • {selectedSlots.join(", ")}
                  </p>
                </div>

                <h3 className="text-sm font-bold text-gray-900 mb-3">Pilih Metode Pembayaran</h3>
                <div className="space-y-3 mb-6">
                  {paymentMethods.length === 0 ? (
                    <p className="text-sm text-gray-500">Memuat metode pembayaran...</p>
                  ) : (
                    paymentMethods.map((method) => {
                      const Icon = getPaymentIcon(method.type);
                      const isSelected = selectedPayment?.id === method.id;
                      
                      return (
                        <div 
                          key={method.id}
                          onClick={() => setSelectedPayment(method)}
                          className={`flex items-center p-4 border rounded-2xl cursor-pointer transition-all ${
                            isSelected ? 'border-rose-500 bg-rose-50/50 ring-1 ring-rose-500' : 'border-gray-200 hover:border-rose-300'
                          }`}
                        >
                          <Icon className={`w-6 h-6 mr-3 ${isSelected ? 'text-rose-600' : 'text-gray-400'}`} />
                          <div className="flex-1">
                            <p className={`text-sm font-medium ${isSelected ? 'text-rose-900' : 'text-gray-700'}`}>
                              {method.name}
                            </p>
                          </div>
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-rose-500' : 'border-gray-300'}`}>
                            {isSelected && <div className="w-2 h-2 bg-rose-500 rounded-full" />}
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>

                <div className="border-t border-gray-100 pt-6 space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Harga Sewa</span>
                    <span className="font-medium text-gray-900">Rp {baseCourtPrice.toLocaleString('id-ID')}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Biaya Layanan Platform</span>
                    <span className="font-medium text-gray-900">Rp {platformFee.toLocaleString('id-ID')}</span>
                  </div>
                  {selectedPayment && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Biaya Transaksi ({selectedPayment.type})</span>
                      <span className="font-medium text-gray-900">Rp {Math.round(xenditFee).toLocaleString('id-ID')}</span>
                    </div>
                  )}
                  
                  <div className="flex justify-between pt-4 border-t border-dashed border-gray-200 text-lg font-bold">
                    <span className="text-gray-900">Total Bayar</span>
                    <span className="text-rose-600">Rp {Math.round(grandTotal).toLocaleString('id-ID')}</span>
                  </div>
                </div>

                <button 
                  type="button"
                  onClick={handleProceedToPayment}
                  disabled={isProcessingBooking || !selectedPayment}
                  className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-4 rounded-2xl transition disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
                >
                  {isProcessingBooking ? (
                    <><Loader2 className="w-5 h-5 animate-spin mr-2" /> MEMPROSES...</>
                  ) : (
                    "BAYAR SEKARANG"
                  )}
                </button>
              </div>
            )}

            <p className="text-center text-xs text-gray-400 mt-4 flex items-center justify-center">
              <ShieldCheck className="w-4 h-4 mr-1" /> Pembayaran Aman & Terverifikasi
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}