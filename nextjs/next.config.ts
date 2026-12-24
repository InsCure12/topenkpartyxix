import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hasil build berupa file statis di folder out, bisa diunggah ke hosting mana pun
  output: "export",
  // Ekspor statis tidak punya server pengolah gambar; semua gambar sudah webp
  images: { unoptimized: true },
};

export default nextConfig;
