import type { Metadata } from "next";
import { Figtree, Lora } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
});
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export const metadata: Metadata = { title: "Three pillars, five brandings" };

export default function PillarsLayout({ children }: LayoutProps<"/pillars">) {
  return <div className={`${lora.variable} ${figtree.variable}`}>{children}</div>;
}
