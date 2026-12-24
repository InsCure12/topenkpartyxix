import Image, { type ImageProps } from "next/image";
import type { Ref } from "react";
import { alamat } from "@/lib/alamat";

type Props = Omit<ImageProps, "src"> & { src: string; ref?: Ref<HTMLImageElement> };

/** next/image yang menambahkan awalan alamat website ke src */
export default function Gambar({ src, alt, ...sisa }: Props) {
  return <Image src={alamat(src)} alt={alt} {...sisa} />;
}
