"use client"; // Wajib use client untuk error boundary

import { useEffect } from 'react';
import { ShieldAlert, RefreshCcw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Di sini kamu bisa mengirim log error ke layanan seperti Sentry
    console.error("Terjadi Error Global:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-gray-100 max-w-lg w-full text-center">
        <ShieldAlert className="w-16 h-16 text-red-500 mx-auto mb-6" />
        <h2 className="text-2xl font-bold text-gray-900 mb-3">Sistem Sedang Gangguan</h2>
        <p className="text-gray-500 mb-8">
          Mohon maaf, terjadi kesalahan pada server atau jaringan kami. Tim Luminous sedang berusaha memperbaikinya.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => reset()} // Fungsi bawaan Next.js untuk mencoba render ulang komponen
            className="inline-flex items-center justify-center px-6 py-3 bg-rose-100 text-rose-700 hover:bg-rose-200 font-medium rounded-xl transition-colors"
          >
            <RefreshCcw className="w-4 h-4 mr-2" />
            Coba Lagi
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center px-6 py-3 bg-gray-900 text-white hover:bg-gray-800 font-medium rounded-xl transition-colors"
          >
            Kembali ke Beranda
          </a>
        </div>
      </div>
    </div>
  );
}