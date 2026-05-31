import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  HandHeart,
  LifeBuoy,
  Utensils,
  Stethoscope,
  GraduationCap,
  Sprout,
  Users,
  ShieldAlert,
  Quote,
} from "lucide-react";
import { assets } from "@/lib/assets";
import { DonateSection } from "@/components/site/DonateSection";
import { SectionHeader } from "@/components/site/Section";

export const metadata: Metadata = {
  title: "Nanmamaram — Humanity Beyond Boundaries",
  description:
    "Serving people with food, care, emergency support and hope across Kerala. Donate, volunteer or request help today.",
  openGraph: {
    title: "Nanmamaram — Humanity Beyond Boundaries",
    description: "Serving people with food, care, emergency support and hope across Kerala.",
    url: "/",
  },
  alternates: { canonical: "/" },
};

const initiatives = [
  { title: "Food Distribution", desc: "Daily hot meals to the hungry and migrant workers.", img: assets.initiativeFood, icon: Utensils },
  { title: "Medical & Palliative Care", desc: "Home visits, medicine and dignity for the seriously ill.", img: assets.initiativeMedical, icon: Stethoscope },
  { title: "Education Support", desc: "Books, fees and tuition for children who deserve a future.", img: assets.initiativeEducation, icon: GraduationCap },
  { title: "Disaster Relief", desc: "Rapid response during floods, fires and emergencies.", img: assets.heroCommunity, icon: LifeBuoy },
];

const stories = [
  { img: assets.initiativeMedical, name: "Ammini Amma, 74", quote: "When I had no one, Nanmamaram brought me food and medicine every single day." },
  { img: assets.story2, name: "Fathima, Class 10", quote: "They paid for my books and tuition. Today I top my class." },
  { img: assets.story3, name: "Rajan's Family", quote: "After the flood took our home, volunteers helped us rebuild — and our hope." },
];

export default function HomePage() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={assets.heroCommunity}
            alt="Volunteers sharing food with community members at golden hour"
            width={1920}
            height={1280}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/55 to-foreground/20" />
        </div>
        <div className="container-page relative flex min-h-[88vh] flex-col justify-end py-16 text-background md:min-h-[92vh]">
          <div className="max-w-3xl animate-fade-up">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest backdrop-blur-sm">
              <span className="h-2 w-2 animate-ticker rounded-full bg-primary-glow" />
              Live: 142 meals served today
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] text-balance text-background md:text-7xl">
              Humanity Beyond Boundaries
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-background/85 md:text-xl">
              Serving people with food, care, emergency support and hope across Kerala.
              Join a movement of compassion rooted in Kanhangad.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elevated)] transition hover:scale-[1.02] hover:bg-primary/90"
              >
                <HeartHandshake className="h-4 w-4" /> Donate Now
              </Link>
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-background backdrop-blur-sm transition hover:bg-white/20"
              >
                <HandHeart className="h-4 w-4" /> Become a Volunteer
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-warm px-6 py-3.5 text-sm font-semibold text-warm-foreground transition hover:opacity-95"
              >
                <LifeBuoy className="h-4 w-4" /> Request Support
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="About Nanmamaram"
              title="Born from Kanhangad. Built by neighbours."
              description="Nanmamaram — 'the tree of goodness' — began as a small circle of friends inspired by the Salam Kerala spirit. Today we are a community of over a thousand volunteers serving with food, medical care, education and emergency relief."
            />
            <Link
              href="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
            >
              Read our story <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              { icon: Sprout, t: "Compassion", d: "We meet every person with dignity." },
              { icon: Users, t: "Community", d: "Local people, lifting up local lives." },
              { icon: HeartHandshake, t: "Trust", d: "Transparent reporting on every rupee." },
              { icon: ShieldAlert, t: "Action", d: "We move fast when crisis strikes." },
            ].map((v) => (
              <div key={v.t} className="surface-card p-5">
                <v.icon className="h-5 w-5 text-primary" />
                <p className="mt-3 font-display text-lg font-semibold">{v.t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <DonateSection showHeader className="border-b border-border bg-secondary/30 md:py-20" />

      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="container-page">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeader
              eyebrow="What we do"
              title="Featured initiatives"
              description="From a hot meal to a hospital bed, our programs meet people exactly where they need us most."
            />
            <Link href="/initiatives" className="hidden text-sm font-semibold text-primary hover:underline md:inline-flex md:items-center md:gap-1">
              View all programs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {initiatives.map((i) => (
              <article key={i.title} className="surface-card group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={i.img} alt={i.title} loading="lazy" width={1024} height={768} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="p-5">
                  <i.icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-3 font-display text-xl font-semibold">{i.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{i.desc}</p>
                  <Link href="/initiatives" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                    Learn more <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-16">
        <div className="overflow-hidden rounded-3xl bg-warm p-8 text-warm-foreground shadow-[var(--shadow-card)] md:p-12">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-warm-foreground/10 px-3 py-1 text-xs font-bold uppercase tracking-widest">
                <ShieldAlert className="h-3.5 w-3.5" /> Emergency Helpline
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold md:text-4xl">Need urgent help? Call us 24/7.</h3>
              <p className="mt-2 max-w-xl text-base opacity-85">
                Food, medical evacuation, palliative care or shelter — we respond within the hour anywhere in Kasaragod district.
              </p>
            </div>
            <a
              href="tel:+919000000000"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition hover:opacity-90"
            >
              Call +91 90000 00000
            </a>
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <SectionHeader eyebrow="Stories of hope" title="Real people. Real transformation." align="center" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stories.map((s) => (
            <figure key={s.name} className="surface-card overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <img src={s.img} alt={s.name} loading="lazy" width={800} height={800} className="h-full w-full object-cover" />
              </div>
              <figcaption className="p-6">
                <Quote className="h-5 w-5 text-primary" />
                <blockquote className="mt-3 text-base leading-relaxed text-foreground/90">&ldquo;{s.quote}&rdquo;</blockquote>
                <p className="mt-4 text-sm font-semibold text-muted-foreground">— {s.name}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/stories" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline">
            Read more impact stories <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="container-page pb-24">
        <div className="gradient-hero relative overflow-hidden rounded-[2rem] p-10 text-primary-foreground md:p-16">
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-primary-glow/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-12 h-72 w-72 rounded-full bg-primary-glow/20 blur-3xl" />
          <div className="relative grid items-center gap-8 md:grid-cols-2">
            <div>
              <h2 className="font-display text-4xl font-semibold leading-tight text-balance md:text-5xl">
                ₹500 feeds a family for a week.
              </h2>
              <p className="mt-4 text-base opacity-90 md:text-lg">
                Your contribution becomes a hot meal, a doctor&apos;s visit, a child&apos;s school bag.
                100% transparency. 80G tax benefit.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link href="/donate" className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground shadow-[var(--shadow-elevated)] transition hover:scale-[1.02]">
                <HeartHandshake className="h-4 w-4" /> Donate now
              </Link>
              <Link href="/volunteer" className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold backdrop-blur-sm hover:bg-white/10">
                Join as volunteer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
