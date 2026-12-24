import type { Metadata, Viewport } from "next";
import { Aref_Ruqaa, Bodoni_Moda, Readex_Pro } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const display = Bodoni_Moda({ subsets: ["latin"], style: ["italic"], variable: "--f-display", display: "swap" });
const body = Readex_Pro({ subsets: ["latin", "arabic"], variable: "--f-body", display: "swap" });
const ruqaa = Aref_Ruqaa({ subsets: ["arabic"], weight: "700", variable: "--f-ruqaa", display: "swap", preload: false });

export const metadata: Metadata = {
  title: `${brief.name} – concept demo`,
  description: `Concept demo for ${brief.name}, a fictional business.`,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#000000" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={brief.languages.primary} dir="ltr" className={`${display.variable} ${body.variable} ${ruqaa.variable}`}>
      <body>
        <DemoBanner />
        <SmoothScroll>{children}</SmoothScroll>
        <DemoFooterNote />
      </body>
    </html>
  );
}
