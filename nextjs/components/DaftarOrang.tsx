import Gambar from "@/components/Gambar";
import type { CSSProperties } from "react";
import Muncul from "@/components/Muncul";
import type { Orang } from "@/lib/data";

export default function DaftarOrang({ orang, className }: { orang: Orang[]; className: string }) {
  return (
    <div className={`orang ${className}`}>
      {orang.map((o, i) => (
        <Muncul key={o.nama} as="figure" n={i}>
          {/* Tiap kartu mengambil potongan latar yang berbeda */}
          <div className="foto" style={{ "--x": `${(i * 37 + 12) % 100}%`, "--y": `${(i * 23 + 18) % 80}%` } as CSSProperties}>
            {o.foto ? (
              <Gambar src={o.foto} alt={o.nama} fill sizes="(min-width: 760px) 25vw, 50vw" />
            ) : (
              o.panggilan && <b aria-hidden="true">{o.panggilan[0]}</b>
            )}
          </div>
          <figcaption>
            <strong>{!o.panggilan || o.panggilan === o.nama ? o.nama : `${o.nama} (${o.panggilan})`}</strong>
            <span>{o.peran}</span>
          </figcaption>
        </Muncul>
      ))}
    </div>
  );
}
