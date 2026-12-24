"use client";

import { useEffect, useRef } from "react";
import { useGerakMinim } from "@/lib/gerak";

/** Latar yang bergeser lebih lambat daripada isi halaman */
export default function Latar() {
  const ref = useRef<HTMLDivElement>(null);
  const diam = useGerakMinim();

  useEffect(() => {
    const el = ref.current;
    if (!el || diam) return;
    let antre = 0;
    const geser = () => {
      antre = 0;
      const max = document.documentElement.scrollHeight - innerHeight;
      const maju = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
      el.style.transform = `translate3d(0,${-maju * 25}%,0)`;
    };
    const saatScroll = () => {
      antre ||= requestAnimationFrame(geser);
    };
    geser();
    addEventListener("scroll", saatScroll, { passive: true });
    return () => {
      removeEventListener("scroll", saatScroll);
      cancelAnimationFrame(antre);
      el.style.transform = "";
    };
  }, [diam]);

  return <div id="latar" ref={ref} aria-hidden="true" />;
}
