"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const KUERI = "(prefers-reduced-motion: reduce)";

/** true bila pengunjung meminta animasi dikurangi lewat pengaturan perangkatnya */
export function useGerakMinim() {
  return useSyncExternalStore(
    (kabari) => {
      const m = matchMedia(KUERI);
      m.addEventListener("change", kabari);
      return () => m.removeEventListener("change", kabari);
    },
    () => matchMedia(KUERI).matches,
    () => false,
  );
}

/** Menjadi true sekali, saat elemen pertama kali masuk layar */
export function useTerlihat<T extends Element>() {
  const ref = useRef<T>(null);
  const [terlihat, setTerlihat] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const mata = new IntersectionObserver(
      ([x]) => {
        if (!x.isIntersecting) return;
        setTerlihat(true);
        mata.disconnect();
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    mata.observe(ref.current);
    return () => mata.disconnect();
  }, []);
  return [ref, terlihat] as const;
}
