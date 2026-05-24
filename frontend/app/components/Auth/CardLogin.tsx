import Image from "next/image";
import Link from "next/link";

interface AuthCardLayoutProps {
  children: React.ReactNode;
  activeTab: "login" | "register";
  title: string;
  subtitle: string;
}

export default function CardLogin({ children, activeTab, title, subtitle }: AuthCardLayoutProps) {
  return (
    <div className="w-full max-w-[1150px] min-h-[720px] bg-white rounded-3xl shadow-2xl border border-stone-200/40 flex flex-col md:flex-row overflow-hidden font-josefin">
      {/* SISI KIRI: Infografis Selamat Datang */}
      <div className="w-full md:w-[548px] p-12 relative bg-gradient-to-br from-brand-pink-light/30 to-brand-peach-light/40 flex flex-col justify-between overflow-hidden border-r border-stone-100">
        {/* Dekorasi Blob Abstrak bawaan Figma */}
        <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/20 rounded-full blur-2xl" />
        <div className="absolute bottom-10 left-[-20px] w-40 h-40 bg-brand-peach-light/30 rounded-3xl rotate-12 blur-sm" />

        {/* Foto Lapangan Unsplash dengan Overlay Mix-Blend */}
        <Image src="https://images.unsplash.com/photo-1544698310-74ea9d1c8258?q=80&w=800&auto=format&fit=crop" alt="LOKA Background" fill priority className="object-cover opacity-15 mix-blend-overlay pointer-events-none" />

        {/* Teks Promosi */}
        <div className="relative z-10 space-y-4 mt-8">
          <h2 className="text-3xl font-bold text-brand-dark leading-tight">{activeTab === "login" ? "Selamat Datang\nKembali di LOKA" : "Solusi Ruang\nuntuk Segala Aktivitas."}</h2>
          <p className="text-normal text-stone-600 leading-relaxed max-w-sm">
            {activeTab === "login"
              ? "Masuk untuk melanjutkan pencarian ruang terbaik Anda. Dari gedung pertemuan hingga arena olahraga, wujudkan setiap rencana Anda."
              : "Mulai perjalanan Anda bersama LOKA. Temukan dan sewa venue terbaik dengan proses yang cepat dan transparan."}
          </p>
        </div>

        {/* Indikator Slider dots bawah */}
        <div className="relative z-10 flex items-center space-x-2 mt-12">
          <div className={`h-1.5 rounded-full transition-all ${activeTab === "login" ? "w-8 bg-brand-navy" : "w-4 bg-brand-navy/30"}`} />
          <div className={`h-1.5 rounded-full transition-all ${activeTab === "register" ? "w-8 bg-brand-navy" : "w-4 bg-brand-navy/30"}`} />
        </div>
      </div>

      {/* SISI KANAN: Form Area */}
      <div className="flex-1 px-8 py-10 md:px-16 flex flex-col justify-center items-center">
        {/* Tab Navigasi Atas (Login / Daftar) */}
        <div className="w-full border-b border-stone-200/60 flex space-x-8 mb-8">
          <Link href="/login" className={`pb-3 text-xl font-bold transition-all border-b-2 ${activeTab === "login" ? "border-brand-navy text-brand-dark" : "border-transparent text-stone-400 hover:text-stone-600"}`}>
            Login
          </Link>
          <Link href="/register" className={`pb-3 text-xl font-bold transition-all border-b-2 ${activeTab === "register" ? "border-brand-navy text-brand-dark" : "border-transparent text-stone-400 hover:text-stone-600"}`}>
            Daftar
          </Link>
        </div>

        {/* Header Form */}
        <div className="w-full text-center mb-6 space-y-1">
          <h1 className="text-2xl font-bold text-brand-dark">{title}</h1>
          <p className="text-normal text-stone-500">{subtitle}</p>
        </div>

        {/* Tempat Suntikan Form Backend */}
        <div className="w-full flex flex-col gap-4">{children}</div>
      </div>
    </div>
  );
}
