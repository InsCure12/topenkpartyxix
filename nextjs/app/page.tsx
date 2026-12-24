import Gambar from "@/components/Gambar";
import DaftarOrang from "@/components/DaftarOrang";
import DaftarSosmed from "@/components/DaftarSosmed";
import Kilau from "@/components/Kilau";
import Latar from "@/components/Latar";
import LogoPembuka from "@/components/LogoPembuka";
import Muncul from "@/components/Muncul";
import Navbar from "@/components/Navbar";
import SponsorCarousel from "@/components/SponsorCarousel";
import Tirai from "@/components/Tirai";
import {
  jadwal,
  judul,
  kostum,
  maps,
  mitra,
  pelatih,
  petaSemat,
  sinopsis,
  sosmed,
  sponsor,
  tim,
} from "@/lib/data";

export default function Halaman() {
  return (
    <>
      <Tirai />
      <Latar />
      <Navbar />
      <main>
        <section id="buka">
          <LogoPembuka />
          <div className="mitra">
            {mitra.map((o) => (
              <a key={o.nama} href={o.link} target="_blank" rel="noopener">
                <Gambar
                  src={o.gambar}
                  alt={o.nama}
                  width={o.lebar}
                  height={o.tinggi}
                  loading="eager"
                />
                <span>{o.teks}</span>
              </a>
            ))}
          </div>
        </section>

        <section id="judul">
          <h1>
            {judul.map((t, i) => (
              <Muncul key={t} as="span" n={i * 3}>{`${t} `}</Muncul>
            ))}
          </h1>
          <Muncul as="p">Pertunjukan musikal dari Teater Topenk</Muncul>
        </section>

        <section id="sinopsis">
          <Kilau />
          <div className="g">
            <Muncul as="h2">Sinopsis</Muncul>
            <div className="isi">
              {sinopsis.map((t) =>
                t.startsWith("*") ? (
                  <Muncul key={t} as="p" className="besar">
                    {t.slice(1)}
                  </Muncul>
                ) : (
                  <Muncul key={t} as="p">
                    {t}
                  </Muncul>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="tim">
          <Kilau />
          <Muncul as="h2">Tim produksi</Muncul>
          <DaftarOrang orang={tim} className="empat" />
        </section>

        <section id="kostum">
          <Kilau />
          <Muncul as="h2">Kostum</Muncul>
          <DaftarOrang orang={kostum} className="empat" />
        </section>

        <section id="pelatih">
          <Kilau />
          <Muncul as="h2">Pelatih</Muncul>
          <DaftarOrang orang={pelatih} className="tiga" />
        </section>

        <section id="sponsor">
          <Kilau />
          <Muncul as="h2">Didukung oleh</Muncul>
          <Muncul>
            <SponsorCarousel sponsor={sponsor} />
          </Muncul>
        </section>

        <section id="lokasi">
          <Kilau />
          <div className="g">
            <Muncul as="h2">Jadwal dan lokasi</Muncul>
            <Muncul>
              <dl>
                {jadwal.map((j) => (
                  <div key={j.label}>
                    <dt>{j.label}</dt>
                    <dd>{j.isi}</dd>
                  </div>
                ))}
              </dl>
              {petaSemat && (
                <div className="peta">
                  <p>Memuat peta</p>
                  <iframe
                    src={petaSemat}
                    title="Peta lokasi Dharma Negara Alaya, Denpasar"
                    width={600}
                    height={600}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                  />
                </div>
              )}
              {maps ? (
                <a className="btn" href={maps} target="_blank" rel="noopener">
                  Buka di Google Maps
                </a>
              ) : (
                <span className="btn off">Titik Google Maps menyusul</span>
              )}
            </Muncul>
          </div>
        </section>
      </main>

      <footer>
        {/* eager: berkasnya sama dengan logo pembuka, jadi sudah terunduh */}
        <Gambar
          src="/img/logo-topenk.webp"
          alt=""
          width={1080}
          height={1387}
          loading="eager"
        />
        <DaftarSosmed sosmed={sosmed} />
        <p>© 2026 Teater Topenk</p>
        <p>Website Oleh Dualism.Dev</p>
      </footer>
    </>
  );
}
