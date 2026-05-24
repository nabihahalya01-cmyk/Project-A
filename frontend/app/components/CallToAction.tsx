import Link from "next/link";

export default function CallToAction() {
  return (
    // Menggunakan content-container dari global.css agar layout melebar penuh mengikuti screen
    <section className="content-container">
      {/* Banner Utama */}
      <div className="w-full bg-brand-rose text-white rounded-3xl p-8 md:p-12 text-center space-y-6 shadow-xl relative overflow-hidden">
        <h3 className="text-medium font-bold tracking-widest uppercase opacity-90">Siap Booking Venue?</h3>
        <h3 className="text-h3 md:text-h1 font-bold  mx-auto leading-snug">Bergabung dengan ribuan pengguna yang sudah menikmati kemudahan booking venue darimana saja</h3>
        <Link href="/venues">
          <button className="bg-gradient-to-r from-[#FFD1DC] to-[#FFCCB6] text-brand-maroon font-extrabold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform text-medium">Lihat Selengkapnya</button>
        </Link>
      </div>

      {/* Bagian Gabung Mitra Bawah */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 items-center">
        <div className="rounded-3xl overflow-hidden shadow-md order-2 md:order-1">
          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop](https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop"
            alt="Mitra MyTix"
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="space-y-6 order-1 md:order-2">
          <span className="text-small font-bold tracking-widest text-gray-500 uppercase">GABUNG MITRA</span>
          <h2 className="text-h2 text-brand-navy mt-1">Perluas jangkauan tingkatkan pemesanan!</h2>
          <p className="text-gray-600 text-normal leading-relaxed">
            Kelola operasional lapangan Anda dengan sistem manajemen Bersama <strong>MyTix</strong>. Kami membantu para pemilik properti mengoptimalkan jadwal pemesanan, mengelola database pelanggan secara otomatis, dan memberikan
            visibilitas maksimal di seluruh Indonesia.
          </p>
          <Link href="/contact">
            <button className="bg-gradient-to-r from-[#FFD1DC] to-[#FFCCB6] text-brand-maroon font-extrabold px-6 py-3 rounded-full shadow-md hover:scale-105 opacity-90 transition-all  text-medium">Daftarkan Venue Anda</button>
          </Link>
        </div>
      </div>
    </section>
  );
}
