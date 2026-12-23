import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ninth Ember Coffee Roasters | Concept demo",
  description: "Concept ordering page for Ninth Ember Coffee Roasters, a fictional roastery.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        {children}
        <p className="fixed bottom-4 left-1/2 z-[60] -translate-x-1/2 whitespace-nowrap rounded-full bg-black/85 px-4 py-2 text-xs text-white">
          Concept demo, not a real business
        </p>
      </body>
    </html>
  );
}
