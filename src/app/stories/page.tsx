import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { assets } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Impact Stories",
  description:
    "Real beneficiary stories, transformations and video testimonials from the people we serve across Kerala.",
  openGraph: {
    title: "Impact Stories",
    description: "Real people. Real transformations.",
    url: "/stories",
  },
  alternates: { canonical: "/stories" },
};

const stories = [
  { img: assets.story1, title: "Ammini Amma's daily plate of dignity", excerpt: "At 74 and alone, she had stopped cooking. Today she has a family of volunteers who bring food, medicine and conversation.", place: "Kanhangad", date: "March 2026", program: "Palliative Care" },
  { img: assets.story2, title: "Fathima topped Class 10 — with our books", excerpt: "When her father lost his job, she was about to drop out. A ₹2,000 monthly sponsorship changed her life.", place: "Hosdurg", date: "Feb 2026", program: "Education" },
  { img: assets.story3, title: "Rajan rebuilt after the floods", excerpt: "Three feet of water destroyed everything. Eight months later, his family stands in front of a new home.", place: "Nileshwar", date: "Jan 2026", program: "Housing" },
  { img: assets.initiativeFood, title: "200,000 meals through the pandemic", excerpt: "How a small kitchen kept Kasaragod fed during the lockdown.", place: "District-wide", date: "2020 retrospective", program: "Food" },
  { img: assets.initiativeMedical, title: "Dialysis support for 80 families", excerpt: "Monthly support that keeps people alive — and out of debt.", place: "Kasaragod", date: "2025", program: "Medical" },
  { img: assets.initiativeDisaster, title: "First on the ground in Wayanad", excerpt: "Inside our 72-hour rapid deployment after the landslides.", place: "Wayanad", date: "August 2025", program: "Disaster Relief" },
];

export default function StoriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Impact stories"
        title="The faces behind the numbers."
        description="Real people. Real transformations. Told in their own words, with their permission."
      />

      <section className="container-page py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <article className="surface-card group overflow-hidden md:col-span-2">
            <div className="grid md:grid-cols-2">
              <div className="aspect-[4/3] overflow-hidden md:aspect-auto">
                <img src={stories[0].img} alt={stories[0].title} loading="lazy" width={800} height={800} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="flex flex-col justify-center p-8 md:p-12">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">Featured · {stories[0].program}</p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-tight text-balance md:text-4xl">{stories[0].title}</h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">{stories[0].excerpt}</p>
                <div className="mt-5 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {stories[0].place}</span>
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {stories[0].date}</span>
                </div>
                <Link href="/donate" className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                  Support this work <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </article>

          {stories.slice(1).map((s) => (
            <article key={s.title} className="surface-card group overflow-hidden">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={s.img} alt={s.title} loading="lazy" width={1024} height={640} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">{s.program}</p>
                <h3 className="mt-2 font-display text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.excerpt}</p>
                <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> {s.place}</span>
                  <span className="inline-flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> {s.date}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
