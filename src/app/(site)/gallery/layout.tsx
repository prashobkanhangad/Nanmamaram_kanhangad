import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from Nanmamaram’s community meals, healthcare support, livelihoods, volunteers and environmental care in Kanhangad.",
  openGraph: {
    title: "Gallery",
    description: "Moments from the Tree of Goodness.",
    url: "/gallery",
  },
  alternates: { canonical: "/gallery" },
};

export default function GalleryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
