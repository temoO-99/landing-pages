import type { Metadata, Viewport } from "next";
import { Fraunces, Figtree, Amiri, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const fraunces = Fraunces({ subsets: ["latin"], style: ["normal", "italic"], axes: ["SOFT", "WONK", "opsz"], variable: "--f-fraunces" });
const figtree = Figtree({ subsets: ["latin"], variable: "--f-figtree" });
const amiri = Amiri({ subsets: ["arabic"], weight: ["400", "700"], variable: "--f-amiri" });
const plexAr = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--f-plex-ar" });

export const metadata: Metadata = {
  title: `${brief.name} | Concept demo`,
  description: `Concept landing page for ${brief.name}, a fictional business.`,
};

export const viewport: Viewport = { themeColor: "#f3ebdc" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${fraunces.variable} ${figtree.variable} ${amiri.variable} ${plexAr.variable}`}>
      <body>
        <DemoBanner />
        <SmoothScroll>{children}</SmoothScroll>
        <DemoFooterNote />
      </body>
    </html>
  );
}
