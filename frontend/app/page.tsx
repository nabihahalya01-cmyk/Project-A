import Hero from "@/app/components/Hero";
import Kategori from "@/app/components/Categories";
import Popular from "@/app/components/PopularVenues";
import Call from "@/app/components/CallToAction";
import Link from "next/link";

import { Metadata } from "next";
import { getCategories, getCategoryGroups } from "@/src/services/categoryService";
import { getPopularVenues } from "@/src/services/venueService";

export const metadata: Metadata = {
  title: "MyTix : Platform Venue Booking",
  description: "Temukan lapangan olahraga atau venue favoritmu dengan mudah.",
};

export default async function Home() {
  const categories = await getCategories();
  const groups = await getCategoryGroups();
  const popularVenues = await getPopularVenues();
  const points = [
    "Seluruh Venue yang ditampilkan telah terverifikasi.",
    "Pelayanan dan kualitas fokus utama kami.",
    "Pesan Venue hanya dalam hitungan menit.",
    "Harga transparan tanpa biaya tersembunyi.",
    "Tim support yang siap membantu kapan saja.",
  ];
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full flex flex-col">
        <Hero />
        <Kategori categories={categories} groups={groups} />
        <Popular venues={popularVenues} />
        <section className="w-full bg-background bg-opacity-10">
          <div className="content-container grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <span className="text-small font-bold tracking-widest text-gray-500 uppercase">MyTix Hadir Lebih Dekat</span>
              <h2 className="text-h2 text-brand-navy mt-1 leading-tight">Mempertemukan rencana Anda dengan tempat terbaik secara lebih instan.</h2>
              <Link
                href="about"
                className="bg-gradient-to-r from-brand-pink-light to-brand-peach-light text-brand-maroon font-bold px-6 py-3 rounded-full shadow-md hover:opacity-90 hover:scale-105 transition-all text-medium flex items-center justify-center inline-flex"
              >
                Lihat Selengkapnya
              </Link>
            </div>

            {/* Right Content List */}
            <div className="bg-brand-navy/10 p-8 rounded-3xl shadow-sm border border-gray-100 space-y-4">
              <p className="text-normal font-normal text-gray-700 mb-4">Melalui genggaman Anda dapat menentukan pilihan sekarang tanpa ragu:</p>
              <ul className="space-y-3">
                {points.map((point, index) => (
                  <li key={index} className="flex items-start space-x-3 text-gray-600 text-normal">
                    <span className="text-brand-rose font-bold">✔</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Call />
      </main>
    </div>
  );
}
