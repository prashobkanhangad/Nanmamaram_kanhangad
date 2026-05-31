import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { FloatingDonate } from "@/components/site/FloatingDonate";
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
  "Nanmamaram is a humanitarian NGO from Kanhangad, Kerala serving people with food, care, emergency support and hope.";

const ogImage =
  "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/0887b233-c26b-4985-bafc-3859358f22c9/id-preview-949bc7da--60ca6bd5-9322-4307-8464-ebed20594025.lovable.app-1780111175004.png";

export const metadata: Metadata = {
  title: {
    default: "Nanmamaram — Humanity Beyond Boundaries",
    template: "%s — Nanmamaram",
  },
  description: siteDescription,
  openGraph: {
    siteName: "Nanmamaram",
    type: "website",
    title: "Nanmamaram — Humanity Beyond Boundaries",
    description: siteDescription,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Nanmamaram — Humanity Beyond Boundaries",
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
      <body>
        <div className="flex min-h-dvh flex-col">
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingDonate />
        </div>
      </body>
    </html>
  );
}
