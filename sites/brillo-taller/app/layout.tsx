import type { Metadata } from "next";
import { Barlow, Big_Shoulders_Stencil } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const display = Big_Shoulders_Stencil({ subsets: ["latin"], variable: "--f-display" });
const body = Barlow({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--f-body" });

export const metadata: Metadata = {
  title: `${brief.name} | Concept demo`,
  description: `Concept landing page for ${brief.name}, a fictional business.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={brief.languages.primary} className={`${display.variable} ${body.variable}`}>
      <body>
        <DemoBanner />
        <SmoothScroll>{children}</SmoothScroll>
        <DemoFooterNote />
      </body>
    </html>
  );
}
