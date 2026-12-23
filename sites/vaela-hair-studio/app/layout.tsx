import type { Metadata } from "next";
import { Bodoni_Moda, Jost } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const bodoni = Bodoni_Moda({ subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz"], variable: "--font-bodoni" });
const jost = Jost({ subsets: ["latin"], variable: "--font-jost" });

export const metadata: Metadata = {
  title: `${brief.name} | Concept demo`,
  description: `Concept landing page for ${brief.name}, a fictional business.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={brief.languages.primary} dir="ltr" className={`${bodoni.variable} ${jost.variable}`}>
      <body>
        <DemoBanner />
        <SmoothScroll>{children}</SmoothScroll>
        <DemoFooterNote />
      </body>
    </html>
  );
}
