import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const siteDescription =
  "Nanmamaram Kanhangad Charitable Society — Tree of Goodness. Volunteer-led humanitarian service in Kanhangad, Kasaragod through food, healthcare, livelihoods, education and environmental care.";

const ogImage =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0887b233-c26b-4985-bafc-3859358f22c9/id-preview-949bc7da--60ca6bd5-9322-4307-8464-ebed20594025.lovable.app-1780111175004.png";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: "Nanmamaram Kanhangad — Tree of Goodness",
    template: "%s — Nanmamaram",
  },
  description: siteDescription,
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  openGraph: {
    siteName: "Nanmamaram Kanhangad Charitable Society",
    type: "website",
    title: "Nanmamaram Kanhangad — Tree of Goodness",
    description: siteDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nanmamaram Kanhangad — Tree of Goodness",
    description: siteDescription,
    images: [ogImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#2f7a55",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
