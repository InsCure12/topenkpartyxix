import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const bodoni = localFont({
  src: "./fonts/bodoni-moda.woff2",
  weight: "400 900",
  variable: "--font-bodoni",
  adjustFontFallback: "Times New Roman",
});
const instrument = localFont({
  src: "./fonts/instrument-sans.woff2",
  weight: "400 700",
  variable: "--font-instrument",
});

export const metadata: Metadata = {
  title: "Topenk Party 19",
  description: "Dariku, Untukmu, Untuk Kalian. Sinopsis, tim produksi, jadwal, dan lokasi pementasan Topenk Party 19.",
};
export const viewport: Viewport = { themeColor: "#07040c" };

/* Kelas js menyembunyikan elemen yang akan dianimasikan, jadi harus terpasang sebelum halaman digambar.
   Tanpa JavaScript, semua isi langsung tampil. Pembuka tetap jalan paling lama setelah 4 detik.
   Saat refresh, halaman kembali ke atas: posisi gulir lama diabaikan dan #bagian dibuang dari alamat.
   Link langsung seperti /#lokasi tetap menuju bagiannya, tanpa tirai.
   Ketukan pada tirai membuka halaman dan menyalakan lagu. */
const awal = `(c=>{c.add("js");setTimeout(()=>c.add("mulai"),4000)})(document.documentElement.classList);history.scrollRestoration="manual";if(performance.getEntriesByType("navigation")[0]?.type==="reload")history.replaceState(null,"",location.pathname+location.search);(c=>{if(location.hash.length>1)return c.add("tirai-buka");document.addEventListener("click",e=>{if(!e.target.closest(".tirai"))return;c.add("tirai-buka");document.querySelector("audio")?.play().catch(()=>{})})})(document.documentElement.classList)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${bodoni.variable} ${instrument.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: awal }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
