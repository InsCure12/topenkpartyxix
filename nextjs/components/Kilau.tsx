"use client";

import { useTerlihat } from "@/lib/gerak";

export default function Kilau() {
  const [ref, terlihat] = useTerlihat<HTMLDivElement>();
  return <div ref={ref} className={`kilau ${terlihat ? "lihat" : ""}`} />;
}
