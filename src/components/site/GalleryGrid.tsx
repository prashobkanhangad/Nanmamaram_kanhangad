"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { PageHero } from "@/components/site/Section";

type GalleryItem = {
  id: string;
  alt: string;
  image: string;
};

export function GalleryGrid({ images }: { images: GalleryItem[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments from the Tree of Goodness."
        description="Glimpses of community meals, healthcare support, livelihoods, volunteers and environmental care in Kanhangad."
      />
      <section className="container-page py-16">
        {images.length === 0 ? (
          <p className="text-center text-sm text-muted-foreground">Gallery photos coming soon.</p>
        ) : (
          <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setActive(img.image)}
                className="block w-full overflow-hidden rounded-2xl border border-border bg-card transition hover:shadow-[var(--shadow-elevated)]"
              >
                <img
                  src={img.image}
                  alt={img.alt}
                  loading="lazy"
                  className={`w-full object-cover transition duration-500 hover:scale-[1.03] ${
                    i % 3 === 0 ? "aspect-[3/4]" : "aspect-[4/3]"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </section>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/90 p-4 animate-fade-in"
          onClick={() => setActive(null)}
          role="dialog"
          aria-modal="true"
          aria-label="Image preview"
        >
          <button
            aria-label="Close preview"
            className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-background text-foreground"
            onClick={() => setActive(null)}
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={active}
            alt="Preview"
            className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-[var(--shadow-elevated)]"
          />
        </div>
      )}
    </>
  );
}
