/** Awalan alamat bila website tidak berada di akar domain, misalnya /topenkpartyxix di
    GitHub Pages. Diisi otomatis oleh .github/workflows/deploy.yml; kosong di tempat lain. */
const AWALAN = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const alamat = (jalur: string) => (jalur.startsWith("/") ? AWALAN + jalur : jalur);
