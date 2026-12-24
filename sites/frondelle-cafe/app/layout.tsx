import type { Metadata } from "next";
import { Amiri, Fraunces, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const fraunces = Fraunces({ subsets: ["latin"], axes: ["opsz", "SOFT"], variable: "--f-fraunces" });
const amiri = Amiri({ subsets: ["arabic", "latin"], weight: ["400", "700"], variable: "--f-amiri" });
const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["400", "500", "600"], variable: "--f-plex" });

export const metadata: Metadata = {
  title: `${brief.name} – concept demo`,
  description: `Concept demo for ${brief.name}, a fictional business.`,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${fraunces.variable} ${amiri.variable} ${plex.variable}`} suppressHydrationWarning>
      <body>
        <DemoBanner />
        <SmoothScroll>{children}</SmoothScroll>
        <DemoFooterNote />
      </body>
    </html>
  );
}
