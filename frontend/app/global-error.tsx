"use client"; // Wajib use client

import { AlertTriangle } from 'lucide-react';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    // Wajib membungkus semuanya dengan html dan body
    <html lang="id">
      <body>
        <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4 font-sans">
          <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg border border-red-100 max-w-lg w-full text-center">
            
            <div className="flex justify-center mb-6">
              <div className="bg-red-50 p-4 rounded-full">
                <AlertTriangle className="w-16 h-16 text-red-600" />
              </div>
            </div>
            
            <h1 className="text-2xl font-bold text-gray-900 mb-3">
              Kesalahan Kritis Sistem
            </h1>
            
            <p className="text-gray-500 mb-8">
              Terjadi kegagalan fatal pada struktur utama aplikasi. Jangan khawatir, kami telah mencatat masalah ini secara otomatis.
            </p>
            
            <button
              onClick={() => reset()}
              className="inline-flex items-center justify-center px-8 py-3 bg-gray-900 text-white hover:bg-gray-800 font-medium rounded-xl transition-colors w-full"
            >
              Muat Ulang Aplikasi
            </button>
            
            {/* Hanya ditampilkan saat mode development untuk debugging */}
            {process.env.NODE_ENV === 'development' && (
              <div className="mt-6 p-4 bg-gray-100 rounded-lg text-left overflow-auto text-xs text-red-600 font-mono">
                {error.message}
              </div>
            )}
            
          </div>
        </div>
      </body>
    </html>
  );
}