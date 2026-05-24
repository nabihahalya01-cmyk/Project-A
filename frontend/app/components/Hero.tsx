"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      type: "main",
      bgImage: "/hero image.png",
      title: "Temukan Space Terbaik\nUntuk Momen Berhargamu",
      description: "Booking venue olahraga, gedung pertemuan, hingga ruang acara eksklusif dengan mudah. MyTix membantu Anda menemukan ruang yang pas sesuai kebutuhan dengan cara yang singkat.",
      buttonText: "Cari Venue",
      actionUrl: "/venues",
    },
    {
      type: "promo",
      bgImage: "https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?q=80&w=1600&auto=format&fit=crop",
      title: "Promo GOR Merdeka:\nMain Malam Makin Hemat!",
      description: "Dapatkan diskon potongan harga 25% khusus untuk booking lapangan basket dan badminton di atas jam 6 sore. Slot terbatas, kumpulkan timmu dan booking sekarang!",
      buttonText: "Pesan Lapangan",
      actionUrl: "/",
    },
    {
      type: "promo",
      bgImage: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1600&auto=format&fit=crop",
      title: "Exclusive Meeting Room\nDiskon Paket Corporate",
      description: "Butuh ruang rapat kasual atau ruang konferensi besar yang dilengkapi proyektor pintar dan high-speed Wi-Fi? Sewa di MyTix dan dapatkan gratis coffee break untuk seluruh peserta.",
      buttonText: "Cek Ruang Meeting",
      actionUrl: "/",
    },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative w-full h-[calc(100vh-65px)] bg-brand-dark overflow-hidden">
      <div 
        className="flex h-full w-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${currentSlide * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div
            key={index}
            className="relative flex-shrink-0 w-full h-full flex items-center justify-center content-container text-center bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url('${slide.bgImage}')` }}
          >
            <div className="absolute inset-0 bg-black/45 backdrop-blur-[0.5px]" />

            <div className="relative max-w-4xl z-10 flex flex-col items-center space-y-6 px-4">
              {slide.type === "promo" && (
                <span className="bg-brand-rose text-white text-small font-bold px-4 py-1 rounded-full tracking-widest uppercase animate-pulse">
                  PROMO VENUE TERBARU
                </span>
              )}
              <h1 className="text-h2 md:text-h1 text-white whitespace-pre-line drop-shadow-md">
                {slide.title}
              </h1>
              <p className="text-normal text-brand-cream max-w-3xl drop-shadow-sm">
                {slide.description}
              </p>
              <Link 
                href={slide.actionUrl}
                className="mt-4 bg-gradient-to-r from-brand-pink-light to-brand-peach-light text-brand-maroon font-bold text-medium px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform flex items-center justify-center"
              >
                {slide.buttonText}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex space-x-3 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-3 rounded-full transition-all duration-300 ${
              currentSlide === index ? "w-8 bg-brand-rose" : "w-3 bg-white/50 hover:bg-white"
            }`}
          />
        ))}
      </div>
    </section>
  );
}