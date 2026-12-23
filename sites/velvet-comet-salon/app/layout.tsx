import type { Metadata, Viewport } from "next";
import { Alexandria, Alfa_Slab_One, Lalezar, Stardos_Stencil, Zilla_Slab } from "next/font/google";
import "./globals.css";
import brief from "@/brief.json";
import { DemoBanner, DemoFooterNote } from "@/components/DemoBanner";
import SmoothScroll from "@/components/SmoothScroll";

const slab = Alfa_Slab_One({ weight: "400", subsets: ["latin"], variable: "--f-slab" });
const stencil = Stardos_Stencil({ weight: "700", subsets: ["latin"], variable: "--f-stencil" });
const body = Zilla_Slab({ weight: ["400", "600"], subsets: ["latin"], variable: "--f-body" });
const arDisplay = Lalezar({ weight: "400", subsets: ["arabic", "latin"], variable: "--f-ar-display", preload: false });
const arBody = Alexandria({ subsets: ["arabic", "latin"], variable: "--f-ar-body", preload: false });

export const metadata: Metadata = {
  title: `${brief.name} | Concept demo`,
  description: `Concept landing page for ${brief.name}, a fictional business.`,
};

export const viewport: Viewport = { themeColor: "#14213d" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [slab, stencil, body, arDisplay, arBody].map((f) => f.variable).join(" ");
  return (
    <html lang={brief.languages.primary} dir="ltr" className={fonts}>
      <body>
        <DemoBanner />
        <SmoothScroll>{children}</SmoothScroll>
        <DemoFooterNote />
      </body>
    </html>
  );
}
