import Link from 'next/link';
import { MapPinOff } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="text-center">
        <div className="bg-white p-6 rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6 shadow-sm border border-gray-100">
          <MapPinOff className="w-12 h-12 text-rose-500" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-3">404 - Tidak Ditemukan</h1>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Waduh! Lapangan atau halaman yang Anda cari sepertinya tidak ada di radar kami, atau mungkin URL-nya salah.
        </p>
        <Link 
          href="/" 
          className="inline-flex items-center justify-center px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white font-medium rounded-xl transition-colors shadow-sm"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}