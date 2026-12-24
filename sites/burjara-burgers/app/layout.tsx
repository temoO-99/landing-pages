import type { Metadata } from "next";
import { Reem_Kufi, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const kufi = Reem_Kufi({ subsets: ["arabic", "latin"], variable: "--font-kufi", display: "swap" });
const plex = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${brief.name} – concept demo`,
  description: `Concept demo for ${brief.name}, a fictional business.`,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang={brief.languages.primary}
      dir={brief.languages.primary === "ar" ? "rtl" : "ltr"}
      className={`${kufi.variable} ${plex.variable}`}
      suppressHydrationWarning
    >
      <body>
        <DemoBanner />
        <SmoothScroll>{children}</SmoothScroll>
        <DemoFooterNote />
      </body>
    </html>
  );
}
