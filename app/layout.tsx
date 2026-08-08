import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { SmoothScroll } from "@/components/smooth-scroll";
import { brand } from "@/content/brand";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${brand.name} | Custom Resin Keepsakes`,
  description:
    "Custom handmade resin frames, nameplates, pendants, clocks, trays, and flower preservation by Resin Eleganceee.",
  openGraph: {
    title: `${brand.name} | Custom Resin Keepsakes`,
    description:
      "Handmade resin keepsakes for photos, flowers, names, dates, and gifts.",
    images: ["/photos/25-DX4B-d9hOxE.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${cormorant.variable} ${manrope.variable} font-body antialiased`}>
        <SmoothScroll />
        <div className="grain" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
