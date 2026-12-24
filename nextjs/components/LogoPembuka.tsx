"use client";

import Gambar from "@/components/Gambar";
import { useEffect, useRef } from "react";

export default function LogoPembuka() {
  const ref = useRef<HTMLImageElement>(null);

  // Animasi pembuka menunggu logo siap; batas 4 detiknya ada di app/layout.tsx
  useEffect(() => {
    const mulai = () => document.documentElement.classList.add("mulai");
    ref.current?.decode().then(mulai, mulai);
  }, []);

  return (
    <div id="logo">
      <Gambar ref={ref} src="/img/logo-topenk.webp" alt="Topenk Party XIX" width={1080} height={1387} loading="eager" fetchPriority="high" />
      <div id="star" aria-hidden="true"><span className="sinar"><i /></span></div>
    </div>
  );
}
