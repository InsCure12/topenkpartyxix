import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hasil build berupa file statis di folder out, bisa diunggah ke hosting mana pun
  output: "export",
  // Awalan alamat, misalnya /topenkpartyxix di GitHub Pages (lihat lib/alamat.ts)
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
  // Ekspor statis tidak punya server pengolah gambar; semua gambar sudah webp
  images: { unoptimized: true },
  // Saat `npm run dev`, izinkan HP di Wi-Fi yang sama membuka lewat IP laptop (mis. 192.168.0.111:3000).
  // Tanpa ini Next.js memblokir file JavaScript untuk alamat selain localhost, jadi halaman tampak kosong.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "*.local"],
};

export default nextConfig;
