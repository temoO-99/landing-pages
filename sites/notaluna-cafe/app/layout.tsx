import type { Metadata } from "next";
import { Baloo_Bhaijaan_2, Readex_Pro } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const baloo = Baloo_Bhaijaan_2({ subsets: ["arabic", "latin"], variable: "--font-baloo" });
const readex = Readex_Pro({ subsets: ["arabic", "latin"], variable: "--font-readex" });

export const metadata: Metadata = {
  title: `${brief.name} | Concept demo`,
  description: `Concept landing page for ${brief.name}, a fictional business.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={brief.languages.primary}
      dir={brief.languages.primary === "ar" ? "rtl" : "ltr"}
      className={`${baloo.variable} ${readex.variable}`}
    >
      <body>
        <DemoBanner />
        <SmoothScroll>{children}</SmoothScroll>
        <DemoFooterNote />
      </body>
    </html>
  );
}
