import type { Metadata } from "next";
import {
  Alfa_Slab_One,
  Archivo,
  Big_Shoulders,
  Poppins,
} from "next/font/google";

const slab = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-slab",
});
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
});
const shoulders = Big_Shoulders({
  subsets: ["latin"],
  variable: "--font-shoulders",
});
const poppins = Poppins({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-poppins-hero",
});

export const metadata: Metadata = {
  title: "Men Over 40 hero options",
};

export default function HeroesLayout({ children }: LayoutProps<"/heroes">) {
  return (
    <div
      className={[slab, archivo, shoulders, poppins]
        .map((font) => font.variable)
        .join(" ")}
    >
      {children}
    </div>
  );
}
