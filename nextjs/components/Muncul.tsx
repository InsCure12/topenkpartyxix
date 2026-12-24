"use client";

import type { CSSProperties, ReactNode, Ref } from "react";
import { useTerlihat } from "@/lib/gerak";

type Props = {
  as?: "div" | "span" | "p" | "h2" | "figure";
  /** Urutan muncul: tiap angka menambah jeda 110 ms */
  n?: number;
  className?: string;
  children: ReactNode;
};

export default function Muncul({ as = "div", n = 0, className = "", children }: Props) {
  const [ref, terlihat] = useTerlihat<HTMLElement>();
  const Tag = as as "div";
  return (
    <Tag
      ref={ref as Ref<HTMLDivElement>}
      className={`m ${className} ${terlihat ? "lihat" : ""}`}
      style={{ "--n": n } as CSSProperties}
    >
      {children}
    </Tag>
  );
}
