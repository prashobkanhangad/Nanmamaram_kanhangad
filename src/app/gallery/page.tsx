"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { assets } from "@/lib/assets";

const images = [
  { src: assets.heroCommunity, alt: "Community food sharing at golden hour", h: "tall" as const },
  { src: assets.initiativeFood, alt: "Hot meal being shared between hands" },
  { src: assets.initiativeMedical, alt: "Palliative care home visit" },
  { src: assets.initiativeEducation, alt: "Students studying in classroom", h: "tall" as const },
  { src: assets.initiativeDisaster, alt: "Volunteers during flood relief" },
  { src: assets.story1, alt: "Elderly beneficiary portrait", h: "tall" as const },
  { src: assets.story2, alt: "Sponsored student portrait" },
  { src: assets.story3, alt: "Family in front of rebuilt home" },
];

export default function GalleryPage() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="Moments of goodness, captured."
        description="Glimpses from our kitchens, home visits, classrooms and emergency deployments."
      />
      <section className="container-page py-16">
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4 [&>*]:mb-4">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(img.src)}
              className="block w-full overflow-hidden rounded-2xl border border-border bg-card transition hover:shadow-[var(--shadow-elevated)]"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                className={`w-full object-cover transition duration-500 hover:scale-[1.03] ${img.h === "tall" ? "aspect-[3/4]" : "aspect-[4/3]"}`}
              />
            </button>
          ))}
        </div>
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
          <img src={active} alt="Preview" className="max-h-[88vh] max-w-[92vw] rounded-2xl object-contain shadow-[var(--shadow-elevated)]" />
        </div>
      )}
    </>
  );
}
