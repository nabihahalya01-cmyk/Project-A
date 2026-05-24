import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/pages/**/*.{js,ts,jsx,tsx,mdx}", "./src/components/**/*.{js,ts,jsx,tsx,mdx}", "./src/app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      // 1. Setup Font Utama memakai Variabel Poppins dari Layout
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
      },

      // 2. Patokan Ukuran Font Sesuai Request Kamu
      fontSize: {
        h1: ["64px", { lineHeight: "1.2", fontWeight: "700" }],
        h2: ["32px", { lineHeight: "1.3", fontWeight: "700" }],
        h3: ["24px", { lineHeight: "1.4", fontWeight: "600" }],
        normal: ["20px", { lineHeight: "1.5", fontWeight: "400" }],
        medium: ["16px", { lineHeight: "1.5", fontWeight: "500" }],
        small: ["14px", { lineHeight: "1.5", fontWeight: "400" }],
      },

      // 3. Setup Color Palette dari Gambar Kebanggaanmu
      colors: {
        brand: {
          rose: "#C51F5D", // Warna Utama (Deep Rose)
          navy: "#243447", // Warna Pendukung 1 (Navy Blue)
          dark: "#141D26", // Warna Gelap/Background pekat
          cream: "#E2E2E2", // Warna Off-White / Abu Terang
        },
      },
    },
  },
  plugins: [],
};

export default config;
