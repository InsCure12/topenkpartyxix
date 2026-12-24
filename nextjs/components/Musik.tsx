"use client";

import { useCallback, useEffect, useRef, useState } from "react";

/** Musik latar yang berulang, dengan tombol nyala/mati.
    Browser umumnya melarang suara sebelum pengunjung menyentuh halaman. Jadi lagu dicoba
    saat halaman dibuka; kalau ditolak, lagu mulai pada klik, sentuhan, atau tombol pertama. */
export default function Musik({ src }: { src: string }) {
  const audio = useRef<HTMLAudioElement>(null);
  const tombol = useRef<HTMLButtonElement>(null);
  const mau = useRef(true); // false setelah pengunjung mematikan musik
  const [bunyi, setBunyi] = useState(false);

  // Berhenti saat tab tidak terlihat, misalnya ketika link Spotify dibuka
  const selaraskan = useCallback(() => {
    const a = audio.current;
    if (!a) return;
    if (mau.current && !document.hidden) a.play().catch(() => {});
    else a.pause();
  }, []);

  useEffect(() => {
    const a = audio.current;
    if (!a) return;
    a.volume = 0.6;
    setBunyi(!a.paused); // bisa sudah menyala dari ketukan pada tirai
    selaraskan();
    const saatSentuh = (v: Event) => {
      if (tombol.current?.contains(v.target as Node)) return; // tombol musik mengatur sendiri
      if (a.paused && mau.current) selaraskan();
    };
    // Refresh dari tombol browser memblokir suara lagi. Lewat F5 atau Ctrl+R halaman dimuat ulang
    // dari skrip, sehingga izin suara dari tombol yang ditekan terbawa dan lagu mulai dari awal.
    const saatRefresh = (v: KeyboardEvent) => {
      const tekanR = (v.ctrlKey || v.metaKey) && v.key.toLowerCase() === "r";
      if (!mau.current || v.shiftKey || v.altKey || !(tekanR || (v.key === "F5" && !v.ctrlKey))) return;
      v.preventDefault();
      if (!v.repeat) location.reload();
    };
    addEventListener("keydown", saatRefresh);
    const pemicu = ["pointerdown", "touchend", "click", "keydown"];
    for (const p of pemicu) addEventListener(p, saatSentuh, { passive: true });
    document.addEventListener("visibilitychange", selaraskan);
    return () => {
      removeEventListener("keydown", saatRefresh);
      for (const p of pemicu) removeEventListener(p, saatSentuh);
      document.removeEventListener("visibilitychange", selaraskan);
      a.pause();
    };
  }, [selaraskan]);

  const saatJeda = () => {
    setBunyi(false);
    // Dijeda dari luar, misalnya tombol media di keyboard atau headset
    if (audio.current?.paused && !document.hidden) mau.current = false;
  };

  return (
    <>
      <audio ref={audio} src={src} loop preload="metadata" onPlay={() => setBunyi(true)} onPause={saatJeda} />
      <button
        ref={tombol}
        type="button"
        className="musik"
        aria-label={bunyi ? "Matikan musik" : "Nyalakan musik"}
        onClick={() => {
          mau.current = !bunyi;
          selaraskan();
        }}
      >
        <svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
          <path className="badan" d="M4 9.5h3.5L12 5.5v13l-4.500-4H4z" />
          <path d={bunyi ? "M15.500 9a4.200 4.200 0 0 1 0 6M18.200 6.500a7.800 7.800 0 0 1 0 11" : "M16 9.500l5 5M21 9.500l-5 5"} />
        </svg>
      </button>
    </>
  );
}
