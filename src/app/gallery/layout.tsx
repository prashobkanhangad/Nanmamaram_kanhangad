import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos and event highlights from our food drives, medical visits, education programs and disaster response.",
  openGraph: {
    title: "Gallery",
    description: "Moments from our work across Kerala.",
    url: "/gallery",
  },
  alternates: { canonical: "/gallery" },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
