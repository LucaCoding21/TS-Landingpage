import { Figtree, Lora } from "next/font/google";

const lora = Lora({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-lora",
});
const figtree = Figtree({ subsets: ["latin"], variable: "--font-figtree" });

export default function BodyCheckLayout({
  children,
}: LayoutProps<"/body-check">) {
  return <div className={`${lora.variable} ${figtree.variable}`}>{children}</div>;
}
