import type { Metadata, Viewport } from "next";

import { brand } from "@/config/brand";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(brand.baseUrl),
  title: {
    default: brand.name,
    template: `%s · ${brand.name}`,
  },
  description: brand.description,
  applicationName: brand.shortName,
  // Guest pages are reached by scanning a table QR code and carry an opaque
  // token, so nothing here should ever appear in a search index.
  robots: { index: false, follow: false },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  // Pinch-zoom stays enabled; disabling it fails WCAG 1.4.4.
  viewportFit: "cover",
  themeColor: "#ffffff",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr">
      <body>{children}</body>
    </html>
  );
}
