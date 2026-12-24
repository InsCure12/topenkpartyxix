import type { CSSProperties } from "react";

/* Dari yang paling jauh ke yang paling dekat. x dan y: titik tengah awan dalam persen layar;
   u: ukuran; p: kemiringan; arah: -1 menyibak ke kiri, 1 ke kanan; o: kepekatan */
const AWAN = [
  { x: 24, y: 14, u: 74, p: -8, arah: -1, o: 0.55 },
  { x: 82, y: 30, u: 80, p: 14, arah: 1, o: 0.6 },
  { x: 14, y: 62, u: 78, p: 6, arah: -1, o: 0.6 },
  { x: 74, y: 84, u: 76, p: -12, arah: 1, o: 0.65 },
  { x: 64, y: 4, u: 56, p: 9, arah: 1, o: 0.9 },
  { x: 2, y: 34, u: 58, p: -14, arah: -1, o: 0.95 },
  { x: 100, y: 58, u: 60, p: -6, arah: 1, o: 0.95 },
  { x: 30, y: 96, u: 62, p: 10, arah: -1, o: 1 },
  { x: 92, y: 102, u: 50, p: 4, arah: 1, o: 1 },
];

/** Awan mimpi yang menutup halaman seperti tirai sampai diketuk. Browser baru mengizinkan suara
    setelah ada ketukan, jadi ketukan ini sekaligus menyalakan lagu. Pembukanya ada di
    app/layout.tsx supaya tetap jalan walau halaman belum selesai dimuat.
    Bintang di depan awan adalah #star di LogoPembuka, jadi selalu tepat di posisi bintang logo. */
export default function Tirai() {
  return (
    <button type="button" className="tirai">
      <span className="langit" aria-hidden="true" />
      {AWAN.map((a, i) => (
        <span
          key={i}
          className="awan"
          aria-hidden="true"
          style={{ "--u": `${a.u}vmax`, "--p": `${a.p}deg`, "--arah": a.arah, "--balik": i % 2 ? -1 : 1, "--o": a.o, "--n": i, left: `${a.x}%`, top: `${a.y}%` } as CSSProperties}
        />
      ))}
      <span className="petunjuk">Pencet bintang untuk mulai bermimpi</span>
    </button>
  );
}
