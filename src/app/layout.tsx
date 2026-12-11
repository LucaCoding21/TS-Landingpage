import type { Metadata } from "next";
import { Barlow, League_Gothic, Oswald, Poppins } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const oswald = Oswald({ subsets: ["latin"], variable: "--font-oswald" });

// Only weight 400 is loaded on purpose: the original page does the same and lets
// the browser thicken it for bold text. Add "600" here for true semi-bold.
const poppins = Poppins({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-poppins",
});

const palace = localFont({
  src: "../fonts/Palace.woff",
  weight: "400",
  variable: "--font-palace",
});

// Hero fonts
const league = League_Gothic({ subsets: ["latin"], variable: "--font-league" });
const barlow = Barlow({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-barlow",
});

export const metadata: Metadata = {
  title: "14 Days of Small Group Training for $14 | Adults 40+ in Burnaby | Therapeutic Strength",
  description:
    "Small group training for adults 40+ in Burnaby. Six people per class, coached by a certified trainer. Start with 6 classes over 14 days for $14.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={[oswald, poppins, palace, league, barlow]
        .map((font) => font.variable)
        .join(" ")}
    >
      <body>{children}</body>
    </html>
  );
}
