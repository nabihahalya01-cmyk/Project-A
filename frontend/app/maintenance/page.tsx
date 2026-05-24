import { Wrench } from 'lucide-react';

export default function MaintenancePage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
      <div className="text-center bg-white p-10 rounded-3xl shadow-sm border border-gray-100 max-w-lg">
        <div className="flex justify-center mb-6">
          <div className="bg-rose-50 p-4 rounded-full animate-pulse">
            <Wrench className="w-12 h-12 text-rose-500" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Kami Sedang Berbenah</h1>
        <p className="text-gray-500 mb-6 leading-relaxed">
          The Luminous Court sedang dalam masa pemeliharaan rutin untuk meningkatkan pengalaman Anda. Kami akan segera kembali dalam beberapa saat lagi!
        </p>
        <p className="text-sm text-gray-400 font-medium">
          Terima kasih atas kesabaran Anda.
        </p>
      </div>
    </div>
  );
}