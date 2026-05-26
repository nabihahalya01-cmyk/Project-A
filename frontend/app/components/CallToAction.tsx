import Link from "next/link";

export default function CallToAction() {
  return (
    <section className="content-container bg-background font-josefin">
      <div className="w-full bg-brand-rose text-white rounded-3xl p-8 md:p-12 text-center space-y-6 shadow-xl relative overflow-hidden">
        <h1 className="text-xs md:text-sm font-bold tracking-widest uppercase opacity-90">
          Siap Booking Venue?
        </h1>
        <h2 className="text-2xl md:text-4xl font-bold max-w-3xl mx-auto leading-snug">
          Bergabung dengan ribuan pengguna yang sudah menikmati kemudahan booking venue darimana saja
        </h2>
        <Link href="/venues">
          <button className="bg-gradient-to-r from-[#FFD1DC] to-[#FFCCB6] text-brand-maroon font-extrabold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform text-sm md:text-base">
            Lihat Selengkapnya
          </button>
        </Link>
      </div>

      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 mt-20 items-center">
        <div className="rounded-3xl overflow-hidden shadow-md order-2 md:order-1">
          <img
            src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200&auto=format&fit=crop"
            alt="Mitra MyTix"
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="space-y-4 md:space-y-6 order-1 md:order-2">
          <span className="text-xs md:text-sm font-bold tracking-widest text-gray-400 uppercase">
            GABUNG MITRA
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-brand-navy leading-tight">
            Perluas jangkauan tingkatkan pemesanan!
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed">
            Kelola operasional lapangan Anda dengan sistem manajemen Bersama{" "}
            <strong>MyTix</strong>. Kami membantu para pemilik properti
            mengoptimalkan jadwal pemesanan, mengelola database pelanggan secara
            otomatis, dan memberikan visibilitas maksimal di seluruh Indonesia.
          </p>
          <Link href="/contact">
            <button className="bg-gradient-to-r from-[#FFD1DC] to-[#FFCCB6] text-brand-maroon font-extrabold px-6 py-3 rounded-full shadow-md hover:scale-105 opacity-90 transition-all text-sm md:text-base">
              Daftarkan Venue Anda
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
}