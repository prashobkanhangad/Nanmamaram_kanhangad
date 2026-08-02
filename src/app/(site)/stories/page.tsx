import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { assets } from "@/lib/assets";
import { getPublishedStories } from "@/lib/content";

export const metadata: Metadata = {
  title: "Impact Stories",
  description:
    "Impact highlights from Nanmamaram’s daily meals, livelihoods, healthcare, education and environmental work in Kanhangad.",
  openGraph: {
    title: "Impact Stories",
    description: "Grassroots service that has touched thousands of lives across Kasaragod.",
    url: "/stories",
  },
  alternates: { canonical: "/stories" },
};

export default async function StoriesPage() {
  const stories = await getPublishedStories();
  const featured = stories.find((s) => s.featured) ?? stories[0];
  const rest = stories.filter((s) => s.id !== featured?.id);

  return (
    <>
      <PageHero
        eyebrow="Impact"
        title="Thousands of lives, one Tree of Goodness."
        description="Immediate assistance paired with long-term rehabilitation and public participation — as documented in organisational materials and national media."
      />

      <section className="container-page py-16">
        {!featured ? (
          <p className="text-center text-sm text-muted-foreground">Stories coming soon.</p>
        ) : (
          <div className="grid gap-8 md:grid-cols-2">
            <article className="surface-card group overflow-hidden md:col-span-2">
              <div className="grid md:grid-cols-2">
                <div className="aspect-[4/3] overflow-hidden bg-secondary md:aspect-auto">
                  <img
                    src={featured.image || assets.initiativeFood}
                    alt={featured.title}
                    loading="lazy"
                    width={800}
                    height={800}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col justify-center p-8 md:p-12">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Featured · {featured.program}
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-balance md:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                    {featured.excerpt}
                  </p>
                  <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {featured.place}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {featured.date}
                    </span>
                  </div>
                  <Link
                    href="/donate"
                    className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    Support this work <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>

            {rest.map((s) => (
              <article key={s.id} className="surface-card group overflow-hidden">
                <div className="aspect-[16/10] overflow-hidden bg-secondary">
                  <img
                    src={s.image || assets.story1}
                    alt={s.title}
                    loading="lazy"
                    width={1024}
                    height={640}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">{s.program}</p>
                  <h3 className="mt-2 font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.excerpt}</p>
                  <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="h-3.5 w-3.5" /> {s.place}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" /> {s.date}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
