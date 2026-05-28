import Image from "next/image";
import Link from "next/link";
import { PopularVenue } from "@/src/types/venue";
import { formatCurrency } from "@/src/helper/formatCurrency";

interface PopularVenuesProps {
  venues: PopularVenue[];
}

export default function PopularVenues({
  venues,
}: PopularVenuesProps) {
  return (
    <section className="w-full bg-background bg-opacity-5">
      <div className="content-container">
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
          <div>
            <span className="text-small font-bold tracking-widest text-gray-500 uppercase">Venue Terpopuler</span>
            <h2 className="text-h2 text-brand-navy mt-1">Rekomendasi Terbaik</h2>
            <p className="text-gray-600 text-normal max-w-xl">Space paling banyak peminat ditampilkan disini! Membantu anda menentukan pilihan terbaik.</p>
          </div>
        </div>

        {/* Grid Card Venue */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {venues.map((venue) => (
            <div key={venue.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:bg-brand-navy/10 shadow-lg transition-shadow flex flex-col">
              {/* Image Container */}
              <div className="relative h-56 w-full bg-gray-200">
                <Image src={venue.photo || "/default_venue.webp"} alt={venue.name} fill className="object-cover" />
                <span className="absolute top-4 left-4 z-10 bg-[#CBE3C7] bg-opacity-90 text-[#516650] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">● {venue.category.name}</span>
              </div>

              {/* Content Container */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex justify-between items-start gap-2">
                    <h3 className="font-bold text-normal text-brand-dark">{venue.name}</h3>
                    <div className="flex items-center space-x-1 text-[#78555E] font-bold text-small">
                      <span>⭐</span>
                      <span>{venue.rating}</span>
                    </div>
                  </div>
                  <p className="text-medium text-gray-500 mt-2">📍 {venue.city}, {venue.district}</p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <div>
                    <span className="text-medium text-gray-400 block">Starting from</span>
                    <div className="flex items-baseline">
                      <h1 className="text-3xl font-extrabold text-brand-dark">{formatCurrency(venue.price)}</h1>
                      <span className="text-xs text-gray-400 ml-0.5">/jam</span>
                    </div>
                  </div>
                  <Link
                    href={`/venues/${venue.slug}`}
                    className="bg-gradient-to-r from-brand-pink-light to-brand-peach-light text-brand-maroon font-bold text-medium px-5 py-2 rounded-full hover:opacity-90 hover:scale-105 transition-all flex items-center justify-center"
                  >
                    Detail
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
