// import Image from "next/image";
// import Link from "next/link";

// export default function Footer() {
//   return (
//     <footer className="w-full bg-gradient-to-b from-[#FFD1DC] to-[#C51F5D] text-brand-navy pt-12 pb-6 px-6 font-josefin">
//       <div className="content-container !py-0 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">

//         {/* Kolom 1 */}
//         <div className="space-y-4">
//           <div className="relative">
//             <Image
//               src="/Logo Mytix.svg"
//               alt="Mytix Logo"
//               width={140}
//               height={45}
//               className="object-contain"
//               priority
//             />
//           </div>
//           <p className="text-small opacity-90 leading-relaxed">
//             Wujudkan rencana Anda di tempat yang istimewa. LOKA hadir untuk memudahkan pencarian ruang aktivitas, mulai dari arena olahraga hingga gedung pertemuan yang sesuai dengan gaya Anda.
//           </p>
//         </div>

//         {/* Kolom 2 */}
//         <div className="space-y-3">
//           <h4 className="font-bold uppercase tracking-wider border-b border-brand-navy/30 pb-1 inline-block text-small">
//             Layanan
//           </h4>
//           <ul className="space-y-2 opacity-90 text-small uppercase tracking-wide">
//             <li>
//               <Link href="/venues" className="hover:underline hover:text-brand-navy/80 transition-colors">
//                 Persewaan
//               </Link>
//             </li>
//             <li>
//               <Link href="/about" className="hover:underline hover:text-brand-navy/80 transition-colors">
//                 Tentang Kami
//               </Link>
//             </li>
//             <li>
//               <Link href="/contact" className="hover:underline hover:text-brand-navy/80 transition-colors">
//                 Kontak
//               </Link>
//             </li>
//           </ul>
//         </div>

//         {/* Kolom 3 */}
//         <div className="space-y-3">
//           <h4 className="font-bold uppercase tracking-wider border-b border-brand-navy/30 pb-1 inline-block text-small">
//             Dukungan
//           </h4>
//           <ul className="space-y-2 opacity-90 text-small uppercase tracking-wide">
//             <li>
//               <Link href="/help" className="hover:underline hover:text-brand-navy/80 transition-colors">
//                 Pusat Bantuan
//               </Link>
//             </li>
//             <li>
//               <Link href="/terms" className="hover:underline hover:text-brand-navy/80 transition-colors">
//                 Syarat & Ketentuan
//               </Link>
//             </li>
//             <li>
//               <Link href="/privacy" className="hover:underline hover:text-brand-navy/80 transition-colors">
//                 Kebijakan Privasi
//               </Link>
//             </li>
//             <li>
//               <Link href="/security" className="hover:underline hover:text-brand-navy/80 transition-colors">
//                 Keamanan
//               </Link>
//             </li>
//           </ul>
//         </div>

//         {/* Kolom 4 */}
//         <div className="space-y-3 text-small">
//           <h4 className="font-bold uppercase tracking-wider border-b border-brand-navy/30 pb-1 inline-block text-small">
//             Informasi Kontak
//           </h4>
//           <p className="flex items-center space-x-2 opacity-90">
//             <span>📞</span> <span>+62 856 0638 0015</span>
//           </p>
//           <p className="flex items-center space-x-2 opacity-90">
//             <span>✉</span> <span>hello@loka.id</span>
//           </p>
//           <p className="flex items-start space-x-2 opacity-90 leading-relaxed">
//             <span>📍</span>
//             <span>Jl. Oma View Blok GG No.9, Cemorokandang, Kec. Kedungkandang, Kota Malang, Jawa Timur 65138</span>
//           </p>
//         </div>

//       </div>

//       {/* Copyright */}
//       <div className="content-container !py-0 border-t border-brand-navy/20 pt-6 text-center text-small opacity-80 font-bold tracking-wider">
//         © 2026 LOKA. ALL RIGHTS RESERVED.
//       </div>
//     </footer>
//   );
// }

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-gradient-to-b from-[#FFD1DC] to-[#C51F5D] text-brand-navy pt-8 pb-4 px-6 font-josefin text-xs">
      <div className="content-container !py-0 grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        {/* Kolom 1 */}
        <div className="space-y-3">
          <div className="relative">
            <Image src="/Logo Mytix.svg" alt="Mytix Logo" width={110} height={35} className="object-contain" priority />
          </div>
          <p className="opacity-90 leading-relaxed max-w-xs">
            Wujudkan rencana Anda di tempat yang istimewa. LOKA hadir untuk memudahkan pencarian ruang aktivitas, mulai dari arena olahraga hingga gedung pertemuan yang sesuai dengan gaya Anda.
          </p>
        </div>

        {/* Kolom 2 */}
        <div className="space-y-2">
          <h4 className="font-bold uppercase tracking-wider border-b border-brand-navy/30 pb-0.5 inline-block text-[11px]">Layanan</h4>
          <ul className="space-y-1.5 opacity-90 uppercase tracking-wide">
            <li>
              <Link href="/venues" className="hover:underline hover:text-brand-navy/80 transition-colors">
                Persewaan
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:underline hover:text-brand-navy/80 transition-colors">
                Tentang Kami
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:underline hover:text-brand-navy/80 transition-colors">
                Kontak
              </Link>
            </li>
          </ul>
        </div>

        {/* Kolom 3 */}
        <div className="space-y-2">
          <h4 className="font-bold uppercase tracking-wider border-b border-brand-navy/30 pb-0.5 inline-block text-[11px]">Dukungan</h4>
          <ul className="space-y-1.5 opacity-90 uppercase tracking-wide">
            <li>
              <Link href="/help" className="hover:underline hover:text-brand-navy/80 transition-colors">
                Pusat Bantuan
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:underline hover:text-brand-navy/80 transition-colors">
                Syarat & Ketentuan
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:underline hover:text-brand-navy/80 transition-colors">
                Kebijakan Privasi
              </Link>
            </li>
            <li>
              <Link href="/security" className="hover:underline hover:text-brand-navy/80 transition-colors">
                Keamanan
              </Link>
            </li>
          </ul>
        </div>

        {/* Kolom 4 */}
        <div className="space-y-2">
          <h4 className="font-bold uppercase tracking-wider border-b border-brand-navy/30 pb-0.5 inline-block text-[11px]">Informasi Kontak</h4>
          <div className="space-y-1.5 opacity-90">
            <p className="flex items-center space-x-2">
              <span>📞</span> <span>+62 856 0638 0015</span>
            </p>
            <p className="flex items-center space-x-2">
              <span>✉</span> <span>hello@loka.id</span>
            </p>
            <p className="flex items-start space-x-2 leading-relaxed">
              <span>📍</span>
              <span>Jl. Oma View Blok GG No.9, Cemorokandang, Kec. Kedungkandang, Kota Malang, Jawa Timur 65138</span>
            </p>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="content-container !py-0 border-t border-brand-navy/20 pt-4 text-center text-[11px] opacity-80 font-bold tracking-wider">© 2026 LOKA. ALL RIGHTS RESERVED.</div>
    </footer>
  );
}
