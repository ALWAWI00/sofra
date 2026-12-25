import type { Metadata, Viewport } from "next";
import { DM_Serif_Display, Inter } from "next/font/google";

import { ScrollReveal } from "@/components/marketing/ScrollReveal";
import { brand } from "@/config/brand";

import "./globals.css";

/**
 * Brand typefaces. `next/font` downloads and self-hosts these at build time,
 * so there is no request to Google at runtime — faster, and no third-party
 * origin to allow through the Content-Security-Policy.
 */
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSerifDisplay = DM_Serif_Display({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-dm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(brand.baseUrl),
  title: {
    default: `${brand.name} — Pay at the table in Jordan`,
    template: `%s · ${brand.name}`,
  },
  description: brand.description,
  applicationName: brand.shortName,
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#173D32",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" className={`${inter.variable} ${dmSerifDisplay.variable}`}>
      <body>
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
