import type { Metadata, Viewport } from "next";
import {
  DM_Serif_Display,
  IBM_Plex_Sans_Arabic,
  Inter,
  Noto_Kufi_Arabic,
} from "next/font/google";

import { ScrollReveal } from "@/components/marketing/ScrollReveal";
import { brand } from "@/config/brand";

import "./globals.css";

/**
 * Brand typefaces. `next/font` downloads and self-hosts these at build time,
 * so there is no request to Google at runtime — faster, and no third-party
 * origin to allow through the Content-Security-Policy.
 *
 * Latin and Arabic are separate families because neither DM Serif Display
 * nor Inter draws Arabic. The CSS picks the right pair from the writing
 * direction, so a page never falls back to a system font mid-sentence.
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

/** Arabic body text: the closest counterpart to Inter that reads well small. */
const plexArabic = IBM_Plex_Sans_Arabic({
  subsets: ["arabic"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-arabic",
  display: "swap",
});

/** Arabic display: Kufi has the weight and calm that DM Serif has in Latin. */
const kufiArabic = Noto_Kufi_Arabic({
  subsets: ["arabic"],
  weight: ["400", "600"],
  variable: "--font-kufi-arabic",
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
    <html
      lang="en"
      dir="ltr"
      className={`${inter.variable} ${dmSerifDisplay.variable} ${plexArabic.variable} ${kufiArabic.variable}`}
    >
      <body>
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}
