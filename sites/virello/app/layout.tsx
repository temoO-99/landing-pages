import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/hooks/useLanguage";

export const metadata: Metadata = {
  title: "Virello | Concept demo",
  description: "Bilingual digital agency website. A concept demo by Hatem Mohamed, not a real agency.",
  keywords: ["web development", "ERP", "UI/UX design", "digital agency", "business automation"],
  authors: [{ name: "Hatem Mohamed" }],
  openGraph: {
    title: "Virello | Concept demo",
    description: "Bilingual digital agency website. A concept demo, not a real agency.",
    type: "website",
    locale: "en_US",
    alternateLocale: "ar_SA",
  },
  twitter: {
    card: "summary_large_image",
    title: "Virello | Concept demo",
    description: "Bilingual digital agency website. A concept demo, not a real agency.",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="overflow-x-hidden">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
