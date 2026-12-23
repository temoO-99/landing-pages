import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans_Arabic, Reem_Kufi, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const kufi = Reem_Kufi({ subsets: ["arabic", "latin"], weight: ["400", "500"], variable: "--font-kufi" });
const mincho = Shippori_Mincho({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mincho" });
const plex = IBM_Plex_Sans_Arabic({ subsets: ["arabic", "latin"], weight: ["300", "400", "500"], variable: "--font-plex" });

export const metadata: Metadata = {
  title: `${brief.name} | Concept demo`,
  description: `Concept landing page for ${brief.name}, a fictional business.`,
};

export const viewport: Viewport = { themeColor: "#e4e6df" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={brief.languages.primary}
      dir={brief.languages.primary === "ar" ? "rtl" : "ltr"}
      className={`${kufi.variable} ${mincho.variable} ${plex.variable}`}
    >
      <body>
        <DemoBanner />
        <SmoothScroll>{children}</SmoothScroll>
        <DemoFooterNote />
      </body>
    </html>
  );
}
