import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const display = Fredoka({ subsets: ["latin"], variable: "--font-fredoka" });
const body = Nunito({ subsets: ["latin"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: `${brief.name} – concept demo`,
  description: `Concept demo for ${brief.name}, a fictional business.`,
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#b7c4a6" };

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
