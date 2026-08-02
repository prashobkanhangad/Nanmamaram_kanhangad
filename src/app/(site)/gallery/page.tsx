import type { Metadata } from "next";
import { GalleryGrid } from "@/components/site/GalleryGrid";
import { getPublishedGallery } from "@/lib/content";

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

export default async function GalleryPage() {
  const items = await getPublishedGallery();
  return (
    <GalleryGrid
      images={items.map((i) => ({
        id: i.id,
        alt: i.alt,
        image: i.image,
      }))}
    />
  );
}
