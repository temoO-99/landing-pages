import type { Metadata, Viewport } from "next";
import { Baloo_Bhaijaan_2, Rubik } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const display = Baloo_Bhaijaan_2({ subsets: ["arabic", "latin"], variable: "--font-baloo" });
const body = Rubik({ subsets: ["arabic", "latin"], variable: "--font-rubik" });

export const metadata: Metadata = {
  title: `${brief.name} | Concept demo`,
  description: `Concept landing page for ${brief.name}, a fictional business.`,
};

export const viewport: Viewport = { themeColor: "#173a8f" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={brief.languages.primary} dir="rtl" className={`${display.variable} ${body.variable}`}>
      <body>
        <DemoBanner />
        <SmoothScroll>{children}</SmoothScroll>
        <DemoFooterNote />
      </body>
    </html>
  );
}
