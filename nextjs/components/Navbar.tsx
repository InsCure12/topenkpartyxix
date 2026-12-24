"use client";

import { useEffect, useRef, useState } from "react";
import Musik from "@/components/Musik";
import { alamat } from "@/lib/alamat";
import { musik } from "@/lib/data";

/* id harus sama dengan id section di app/page.tsx */
const MENU = [
  { id: "sinopsis", teks: "Sinopsis" },
  { id: "tim", teks: "Tim" },
  { id: "kostum", teks: "Kostum" },
  { id: "pelatih", teks: "Pelatih" },
  { id: "sponsor", teks: "Sponsor" },
  { id: "lokasi", teks: "Jadwal" },
];

export default function Navbar() {
  const [buka, setBuka] = useState(false);
  const [turun, setTurun] = useState(false);
  const [lewatLogo, setLewatLogo] = useState(false);
  const [aktif, setAktif] = useState("");
  const tombol = useRef<HTMLButtonElement>(null);

  // Transparan di atas logo pembuka, berlatar gelap setelah digulir
  useEffect(() => {
    const cek = () => setTurun(scrollY > 40);
    cek();
    addEventListener("scroll", cek, { passive: true });
    return () => removeEventListener("scroll", cek);
  }, []);

  // Nama baru muncul setelah logo besar hilang di balik navbar (tinggi 64px)
  useEffect(() => {
    const logo = document.getElementById("logo");
    if (!logo) return;
    const mata = new IntersectionObserver(([x]) => setLewatLogo(!x.isIntersecting), { rootMargin: "-64px 0px 0px" });
    mata.observe(logo);
    return () => mata.disconnect();
  }, []);

  // Menandai bagian yang sedang dibaca
  useEffect(() => {
    const mata = new IntersectionObserver(
      (daftar) => {
        for (const x of daftar) {
          const id = x.target.id;
          setAktif((lama) => (x.isIntersecting ? id : lama === id ? "" : lama));
        }
      },
      { rootMargin: "-20% 0px -75% 0px" },
    );
    for (const { id } of MENU) {
      const el = document.getElementById(id);
      if (el) mata.observe(el);
    }
    return () => mata.disconnect();
  }, []);

  // Selama menu HP terbuka: halaman tidak ikut tergulir, Escape menutup menu
  useEffect(() => {
    if (!buka) return;
    const akar = document.documentElement;
    const lebar = matchMedia("(min-width: 760px)");
    const tutup = () => setBuka(false);
    const saatTombol = (v: KeyboardEvent) => {
      if (v.key !== "Escape") return;
      tutup();
      tombol.current?.focus();
    };
    akar.style.overflow = "hidden";
    addEventListener("keydown", saatTombol);
    lebar.addEventListener("change", tutup);
    return () => {
      akar.style.overflow = "";
      removeEventListener("keydown", saatTombol);
      lebar.removeEventListener("change", tutup);
    };
  }, [buka]);

  return (
    <header
      className={`bar ${turun || buka ? "gelap" : ""}`}
      onBlur={(v) => { if (v.relatedTarget && !v.currentTarget.contains(v.relatedTarget)) setBuka(false); }}
    >
      <div className="bar-isi">
        <a className={`merek ${lewatLogo ? "tampak" : ""}`} href="#buka" onClick={() => setBuka(false)}>Topenk Party XIX</a>
        {musik && <Musik src={alamat(musik)} />}
        <button ref={tombol} type="button" className="bar-tombol" aria-label={buka ? "Tutup menu" : "Buka menu"} aria-expanded={buka} aria-controls="menu" onClick={() => setBuka(!buka)}>
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
        </button>
        <nav id="menu" className={buka ? "buka" : ""} aria-label="Navigasi utama">
          {MENU.map((m) => (
            <a key={m.id} href={`#${m.id}`} aria-current={aktif === m.id ? "true" : undefined} onClick={() => setBuka(false)}>{m.teks}</a>
          ))}
        </nav>
      </div>
    </header>
  );
}
