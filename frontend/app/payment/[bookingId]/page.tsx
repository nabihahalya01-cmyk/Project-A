// app/payment/[bookingId]/page.tsx

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
// PERBAIKAN 1: Import apiFetch dari service yang sudah Anda buat
import { apiFetch } from "@/src/services/apiService"; 

interface PaymentResponse {
  booking_id: string;
  status: string;
  amount: number;
  payment: {
    type: string;
    bank_code: string;
    va_number: string;
    expired_at: string;
  };
}

export default function PaymentWaitingPage() {
  const params = useParams();
  const router = useRouter();

  const bookingId = params.bookingId as string;

  const [loading, setLoading] = useState(true);
  const [paymentData, setPaymentData] =
    useState<PaymentResponse | null>(null);

  const [copied, setCopied] = useState(false);

  // =========================================
  // FETCH PAYMENT DETAIL
  // =========================================

  useEffect(() => {
    const fetchPayment = async () => {
      try {
        // PERBAIKAN 2: Gunakan apiFetch, bukan fetch bawaan. 
        // (Biasanya apiFetch sudah meng-handle process.env.NEXT_PUBLIC_API_URL di dalamnya)
        const response = await apiFetch(`/bookings/${bookingId}/payment`);

        if (!response.ok) {
          throw new Error("Gagal mengambil pembayaran");
        }

        const result = await response.json();

        setPaymentData(result.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    if (bookingId) {
      fetchPayment();
    }
  }, [bookingId]);

  // =========================================
  // COPY VA NUMBER
  // =========================================

  const handleCopyVA = async () => {
    if (!paymentData?.payment.va_number) return;

    await navigator.clipboard.writeText(
      paymentData.payment.va_number
    );

    setCopied(true);

    setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  // =========================================
  // FORMAT RUPIAH
  // =========================================

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(value);
  };

  // =========================================
  // FORMAT DATE
  // =========================================

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("id-ID", {
      dateStyle: "full",
      timeStyle: "short",
    });
  };

  // =========================================
  // LOADING
  // =========================================

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50">
        <p className="text-zinc-500 text-lg">
          Memuat pembayaran...
        </p>
      </div>
    );
  }

  // =========================================
  // ERROR
  // =========================================

  if (!paymentData) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 px-6">
        <div className="bg-white rounded-3xl shadow-sm border border-zinc-200 p-10 max-w-md w-full text-center">
          <h1 className="text-2xl font-bold text-red-500">
            Pembayaran Tidak Ditemukan
          </h1>

          <p className="text-zinc-500 mt-3">
            Data pembayaran tidak dapat ditemukan.
          </p>

          <Link
            href="/"
            className="mt-6 inline-flex bg-brand-pink-light text-brand-maroon px-5 py-3 rounded-full font-semibold hover:opacity-90 transition"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  // =========================================
  // MAIN UI
  // =========================================

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      <main className="flex-1 w-full py-12">
        <div className="content-container max-w-2xl">
          {/* TITLE */}
          <div className="text-center mb-8">
            <div className="w-20 h-20 rounded-full bg-yellow-100 flex items-center justify-center mx-auto mb-5">
              <span className="text-4xl">⏳</span>
            </div>

            <h1 className="text-4xl font-black text-brand-navy">
              Menunggu Pembayaran
            </h1>

            <p className="text-zinc-500 mt-3 text-lg">
              Silakan lakukan pembayaran sebelum waktu habis.
            </p>
          </div>

          {/* PAYMENT CARD */}
          <div className="bg-white rounded-3xl border border-zinc-200 shadow-sm overflow-hidden">
            {/* TOP */}
            <div className="p-8 border-b border-zinc-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-zinc-500 text-sm">
                    Metode Pembayaran
                  </p>

                  <h2 className="text-3xl font-black text-brand-navy mt-1">
                    {paymentData.payment.bank_code}
                    {" "}Virtual Account
                  </h2>
                </div>

                <div className="bg-blue-50 text-blue-600 px-4 py-2 rounded-full text-sm font-bold">
                  {paymentData.status}
                </div>
              </div>
            </div>

            {/* BODY */}
            <div className="p-8 space-y-8">
              {/* VA NUMBER */}
              <div>
                <p className="text-sm text-zinc-500 mb-2">
                  Nomor Virtual Account
                </p>

                <div className="flex items-center justify-between bg-zinc-100 rounded-2xl px-5 py-5">
                  <h3 className="text-2xl md:text-3xl font-black tracking-widest text-brand-maroon">
                    {paymentData.payment.va_number}
                  </h3>

                  <button
                    onClick={handleCopyVA}
                    className="bg-brand-pink-light hover:opacity-90 transition text-brand-maroon font-bold px-5 py-3 rounded-full"
                  >
                    {copied ? "Tersalin" : "Copy"}
                  </button>
                </div>
              </div>

              {/* TOTAL */}
              <div>
                <p className="text-sm text-zinc-500 mb-2">
                  Total Pembayaran
                </p>

                <h3 className="text-4xl font-black text-brand-navy">
                  {formatCurrency(paymentData.amount)}
                </h3>
              </div>

              {/* EXPIRED */}
              <div>
                <p className="text-sm text-zinc-500 mb-2">
                  Bayar Sebelum
                </p>

                <h3 className="text-lg font-bold text-red-500">
                  {formatDate(
                    paymentData.payment.expired_at
                  )}
                </h3>
              </div>

              {/* INSTRUCTION */}
              <div className="bg-zinc-50 rounded-2xl p-6 border border-zinc-100">
                <h4 className="font-bold text-brand-navy text-lg mb-4">
                  Cara Pembayaran
                </h4>

                <ol className="space-y-3 text-zinc-600">
                  <li>
                    1. Buka aplikasi m-banking atau ATM.
                  </li>

                  <li>
                    2. Pilih menu Virtual Account.
                  </li>

                  <li>
                    3. Masukkan nomor VA di atas.
                  </li>

                  <li>
                    4. Pastikan nominal pembayaran sesuai.
                  </li>

                  <li>
                    5. Selesaikan pembayaran.
                  </li>
                </ol>
              </div>
            </div>
          </div>

          {/* FOOTER ACTION */}
          <div className="mt-8 text-center">
            <p className="text-zinc-500 text-sm mb-4">
              Status pembayaran akan diperbarui otomatis.
            </p>

            <button
              className="bg-gradient-to-r from-brand-pink-light to-brand-peach-light text-brand-maroon font-bold px-8 py-4 rounded-full shadow-md hover:opacity-90 hover:scale-105 transition-all"
            >
              Saya Sudah Bayar
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}