"use client";

import { useState } from "react";
import { Category, TypeCategory } from "@/src/types/category";

interface CategoriesProps {
  categories: Category[];
  groups: TypeCategory[];
}

const iconMap: Record<string, string> = {
  futsal: "⚽",
  badminton: "🏸",
  basket: "🏀",
  tennis: "🎾",
  gym: "🏋️‍♂️",
  volleyball: "🏐",
  football: "⚽",
};

export default function Categories({
  categories,
  groups,
}: CategoriesProps) {
  const [activeTab, setActiveTab] = useState("all");

  const filteredCategories = categories.filter((category) => {
    if (activeTab === "all") return true;

    return category.type_category.slug === activeTab;
  });

  return (
    <section className="w-full bg-background bg-opacity-10">
      <div className="content-container">
        <div className="flex flex-col items-center text-center space-y-4 mb-10">
          <span className="text-small font-bold tracking-widest text-gray-500 uppercase">
            Jelajahi Kategori
          </span>

          <h2 className="text-h2 text-brand-navy">
            Temukan Space Pilihanmu!
          </h2>

          <p className="text-gray-600 text-normal max-w-2xl">
            Pilih ruang yang sesuai dengan rencana kegiatan Anda. Dari arena
            olahraga, ruang kolaborasi bisnis, hingga aula pertemuan eksklusif.
          </p>
        </div>

        <div className="flex justify-center space-x-2 md:space-x-4 mb-12 border-b border-brand-navy-800 pb-4 max-w-xxl mx-auto">
        <button
          onClick={() => setActiveTab("all")}
          className={`px-5 py-2 text-normal font-normal rounded-full transition-all ${
            activeTab === "all"
              ? "bg-brand-navy text-white shadow-sm"
              : "text-gray-500 hover:text-brand-maroon"
          }`}
        >
          Semua Space
        </button>

        {groups.map((group) => (
          <button
            key={group.id}
            onClick={() => setActiveTab(group.slug)}
            className={`px-5 py-2 text-normal font-normal rounded-full transition-all ${
              activeTab === group.slug
                ? "bg-brand-navy text-white shadow-sm"
                : "text-gray-500 hover:text-brand-maroon"
            }`}
          >
            {group.name}
          </button>
        ))}
      </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-6 min-h-[260px] items-start">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="bg-brand-cream p-6 rounded-2xl border border-brand-border-brand-navy flex flex-col items-center justify-center space-y-4 hover:shadow-md hover:bg-brand-navy/25 transition-all cursor-pointer h-44"
            >
              <div className="w-14 h-14 bg-brand-rose/5 rounded-full flex items-center justify-center text-2xl">
                {iconMap[category.icon.key] ?? "📍"}
              </div>

              <span className="font-normal text-normal text-brand-dark text-center px-2">
                {category.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}