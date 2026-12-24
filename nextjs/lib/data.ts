/* ====================================================================
   DATA WEBSITE: cukup ubah file ini.
   - Gambar: taruh di folder public/img, lalu tulis contohnya "/img/galang.jpg"
     (jpg, png, atau webp; foto HEIC dari iPhone tidak tampil di kebanyakan browser)
   - lebar dan tinggi: ukuran asli gambar dalam piksel
   - Link: tulis lengkap dengan https://
   - Dibiarkan "" berarti belum ada
   ==================================================================== */

export type Mitra = {
  nama: string;
  gambar: string;
  lebar: number;
  tinggi: number;
  teks: string;
  link: string;
};
export type Orang = {
  nama: string;
  panggilan: string;
  peran: string;
  foto: string;
};
export type Sponsor = {
  nama: string;
  gambar: string;
  lebar: number;
  tinggi: number;
  link: string;
};
export type Sosmed = {
  ikon: "instagram" | "tiktok" | "youtube";
  teks: string;
  link: string;
};

/* Musik latar: taruh mp3 di folder public/audio. "" berarti tanpa musik */
export const musik = "/audio/terbuang-saci.mp3";

export const judul = ["Dariku,", "Untukmu,", "Untuk Kalian"];

/* Kalimat yang diawali tanda * tampil besar */
export const sinopsis = [
  "Di sebuah taman di atas bukit Los Angeles, pada sore yang biasa saja, Lucas dan Mia mengikat sebuah janji dengan kelingking: membuat pertunjukan yang tidak hanya ditonton, tetapi bisa dimasuki siapa saja. Mimpi itu terdengar terlalu besar untuk dua perantau dengan tabungan seadanya. Tapi ada Diego, sahabat yang selalu muncul di saat paling tidak tepat, ada kafe kecil milik Bli Tut tempat mereka berkumpul, dan ada janji yang tidak boleh dilanggar.",
  "*Lalu satu malam mengubah segalanya.",
  "Berbulan-bulan kemudian, Lucas berdiri sendirian di atas panggung dan berkata bahwa malam ini adalah malam terakhirnya. Mengapa? Siapa yang ia tunggu? Dan apa yang sebenarnya ia bayar dengan pertunjukan ini?",
  "Dariku, Untukmu, Untuk Kalian adalah pertunjukan musikal tentang mimpi, persahabatan, dan satu kata yang sering kita ucapkan tanpa sadar harganya.",
];

export const mitra: Mitra[] = [
  {
    nama: "Rimaaproduction",
    gambar: "/img/logo-rimaa.webp",
    lebar: 900,
    tinggi: 255,
    teks: "Dengarkan di Spotify",
    link: "https://open.spotify.com/artist/4jzHvIynBJPvpJGoPxYRkw",
  },
  {
    nama: "Nattama",
    gambar: "/img/logo-nattama.webp",
    lebar: 400,
    tinggi: 334,
    teks: "Lihat di Instagram",
    link: "https://www.instagram.com/nattama.vsl",
  },
];

export const tim: Orang[] = [
  {
    nama: "Galang Prabu Hanindrio",
    panggilan: "Galang",
    peran: "Sutradara",
    foto: "/img/timpro/sutradara.webp",
  },
  {
    nama: "Kadek Mutiara Cinta",
    panggilan: "Cinta",
    peran: "Astrada 1",
    foto: "/img/timpro/astrada-1.webp",
  },
  {
    nama: "Kadek Daneshwaree Regina Putri",
    panggilan: "Regina",
    peran: "Astrada 2",
    foto: "/img/timpro/astrada-2.webp",
  },
  {
    nama: "Ngakan Putu Rama Satya Ananta",
    panggilan: "Rama",
    peran: "Pimpinan produksi",
    foto: "/img/timpro/pimpro.webp",
  },
];

/* Contoh isi: { nama: "Nama Lengkap", panggilan: "Panggilan", peran: "Koordinator kostum", foto: "" }, */
export const kostum: Orang[] = [
  {
    nama: "Arellya Nabilah Zahra",
    panggilan: "Zahra",
    peran: "Sie kostum",
    foto: "/img/timpro/kostum.webp",
  },
];

export const pelatih: Orang[] = [
  {
    nama: "Satya Janardana",
    panggilan: "Iyonk",
    peran: "Script writer",
    foto: "/img/pelatih/iyonk.webp",
  },
  {
    nama: "God'em Prananja",
    panggilan: "Goddem",
    peran: "Koreografer",
    foto: "/img/pelatih/goddem.webp",
  },
  {
    nama: "I Gede Raditya Mahendra Putra",
    panggilan: "Doyok",
    peran: "Coach actor",
    foto: "/img/pelatih/doyok.webp",
  },
];

export const sponsor: Sponsor[] = [
  {
    nama: "BKS LPD Provinsi Bali",
    gambar: "/img/sponsor-bks-lpd.webp",
    lebar: 640,
    tinggi: 640,
    link: "",
  },
  {
    nama: "Bali Luggage Service",
    gambar: "/img/sponsor-bali-luggage-service.webp",
    lebar: 1000,
    tinggi: 475,
    link: "",
  },
  {
    nama: "Fisioterapi & Massage",
    gambar: "/img/sponsor-fisioterapi-massage.webp",
    lebar: 720,
    tinggi: 349,
    link: "",
  },
  {
    nama: "Avocado Resto",
    gambar: "/img/sponsor-avocado-resto.webp",
    lebar: 738,
    tinggi: 198,
    link: "",
  },
  {
    nama: "Purnama Emas",
    gambar: "/img/sponsor-purnama-emas.webp",
    lebar: 374,
    tinggi: 87,
    link: "",
  },
];

export const jadwal = [
  { label: "Day 1", isi: "20 Januari, pukul 20.20" },
  { label: "Day 2", isi: "21 Januari, pukul 18.00" },
  { label: "Tempat", isi: "Dharma Negara Alaya, Denpasar" },
];

export const maps = "https://maps.app.goo.gl/ynGVd9SxDZ7gkigm8";
/* Peta di dalam kotak. Ambil dari Google Maps: Bagikan, Sematkan peta, lalu salin isi src="..." */
export const petaSemat =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3944!2d115.2122893!3d-8.6369695!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd23f2289afc625%3A0xc86379ba09c7dd2a!2sDharma%20Negara%20Alaya!5e0!3m2!1sid!2sid";

export const sosmed: Sosmed[] = [
  {
    ikon: "instagram",
    teks: "Instagram",
    link: "https://www.instagram.com/teatertopenk",
  },
  {
    ikon: "tiktok",
    teks: "TikTok",
    link: "https://www.tiktok.com/@teatertopenk_?_r=1&_t=ZS-9CUyjAhZJ92",
  },
  {
    ikon: "youtube",
    teks: "YouTube",
    link: "https://www.youtube.com/@teatertopenk5571",
  },
];
