"use client";

import Gambar from "@/components/Gambar";
import { useEffect, useRef, type FocusEvent, type KeyboardEvent, type MouseEvent, type PointerEvent } from "react";
import type { Sponsor } from "@/lib/data";
import { useGerakMinim } from "@/lib/gerak";

const LAJU = 45; // piksel per detik; perbesar supaya lebih cepat
const REDAM = 0.35; // detik; makin besar, makin lama sisa laju setelah digeser
const KARTU_MINIMUM = 4; // jumlah kartu yang cukup menutupi lebar layar terbesar

/** Deretan logo yang mengalir tanpa putus. Berhenti pelan selama kursor atau
    fokus keyboard ada di atasnya, dan bisa digeser dengan jari, mouse, atau tombol panah. */
export default function SponsorCarousel({ sponsor }: { sponsor: Sponsor[] }) {
  const bingkai = useRef<HTMLDivElement>(null);
  const jalur = useRef<HTMLDivElement>(null);
  const gerak = useRef({ x: 0, v: 0, kursor: false, tarik: false, awalX: 0, akhirX: 0, akhirT: 0, bergeser: false });
  const diam = useGerakMinim();
  const salinan = 1 + Math.ceil(KARTU_MINIMUM / Math.max(1, sponsor.length));

  useEffect(() => {
    const el = bingkai.current;
    const tr = jalur.current;
    if (!el || !tr) return;
    const g = gerak.current;
    let id = 0;
    let lalu = 0;
    const langkah = (kini: number) => {
      const dt = Math.min(0.05, lalu ? (kini - lalu) / 1000 : 0);
      lalu = kini;
      if (!g.tarik) {
        const tujuan = diam || g.kursor || el.matches(":focus-visible, :has(:focus-visible)") ? 0 : LAJU;
        g.v += (tujuan - g.v) * (1 - Math.exp(-dt / REDAM));
        g.x += g.v * dt;
      }
      const panjang = (tr.firstElementChild as HTMLElement).offsetWidth;
      if (panjang) g.x = ((g.x % panjang) + panjang) % panjang;
      tr.style.transform = `translate3d(${-g.x}px,0,0)`;
      id = requestAnimationFrame(langkah);
    };
    // Hanya bergerak selama terlihat di layar
    const mata = new IntersectionObserver(([x]) => {
      cancelAnimationFrame(id);
      lalu = 0;
      if (x.isIntersecting) id = requestAnimationFrame(langkah);
    });
    mata.observe(el);
    return () => {
      cancelAnimationFrame(id);
      mata.disconnect();
    };
  }, [diam]);

  const mulaiTarik = (v: PointerEvent) => {
    if (v.button !== 0) return;
    Object.assign(gerak.current, { tarik: true, bergeser: false, v: 0, awalX: v.clientX, akhirX: v.clientX, akhirT: v.timeStamp });
  };
  const tarik = (v: PointerEvent) => {
    const g = gerak.current;
    if (!g.tarik) return;
    if (!g.bergeser && Math.abs(v.clientX - g.awalX) > 5) {
      g.bergeser = true;
      bingkai.current?.setPointerCapture(v.pointerId);
    }
    const dx = g.akhirX - v.clientX;
    const dt = Math.max(1, v.timeStamp - g.akhirT) / 1000;
    g.x += dx;
    g.v = Math.max(-2000, Math.min(2000, g.v * 0.6 + (dx / dt) * 0.4));
    g.akhirX = v.clientX;
    g.akhirT = v.timeStamp;
  };
  const lepas = (v: PointerEvent) => {
    const g = gerak.current;
    if (g.tarik && (diam || v.timeStamp - g.akhirT > 80)) g.v = 0;
    g.tarik = false;
  };
  const saatTombol = (v: KeyboardEvent) => {
    if (v.key !== "ArrowLeft" && v.key !== "ArrowRight") return;
    v.preventDefault();
    const arah = v.key === "ArrowLeft" ? -1 : 1;
    const kartu = jalur.current?.querySelector("li")?.offsetWidth ?? 0;
    if (diam) gerak.current.x += arah * kartu;
    else gerak.current.v = (arah * kartu) / REDAM; // meluncur kira-kira satu kartu
  };
  const saatFokus = (v: FocusEvent) => {
    const kartu = v.target.closest("li");
    if (kartu && v.target.matches(":focus-visible")) gerak.current.x = kartu.offsetLeft;
  };
  const cegahKlik = (v: MouseEvent) => {
    if (v.detail > 0 && gerak.current.bergeser) v.preventDefault(); // habis digeser, bukan mengklik logo
  };

  return (
    <div
      ref={bingkai}
      className="rel"
      role="group"
      tabIndex={0}
      aria-label="Daftar sponsor"
      onKeyDown={saatTombol}
      onFocus={saatFokus}
      onPointerDown={mulaiTarik}
      onPointerMove={tarik}
      onPointerUp={lepas}
      onPointerCancel={lepas}
      onPointerEnter={(v) => { gerak.current.kursor = v.pointerType === "mouse"; }}
      onPointerLeave={(v) => { gerak.current.kursor = false; lepas(v); }}
      onClickCapture={cegahKlik}
    >
      <div ref={jalur} className="jalur">
        {Array.from({ length: salinan }, (_, s) => (
          // Salinan hanya untuk menyambung putaran, jadi disembunyikan dari pembaca layar
          <ul key={s} aria-hidden={s > 0 || undefined}>
            {sponsor.map((o) => {
              const logo = <Gambar src={o.gambar} alt={o.nama} width={o.lebar} height={o.tinggi} loading="eager" fetchPriority="low" draggable={false} />;
              return (
                <li key={o.nama}>
                  {o.link ? (
                    <a href={o.link} target="_blank" rel="noopener" tabIndex={s > 0 ? -1 : undefined} draggable={false}>{logo}</a>
                  ) : (
                    <div>{logo}</div>
                  )}
                </li>
              );
            })}
          </ul>
        ))}
      </div>
    </div>
  );
}
