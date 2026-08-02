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
  Store,
  Quote,
} from "lucide-react";
import { assets } from "@/lib/assets";
import { DonateSection } from "@/components/site/DonateSection";
import { SectionHeader } from "@/components/site/Section";
import { getHomeFeatured } from "@/lib/content";

export const metadata: Metadata = {
  title: "Nanmamaram Kanhangad — Tree of Goodness",
  description:
    "Volunteer-led humanitarian service in Kanhangad, Kasaragod. Food assistance, healthcare, livelihoods, education and environmental conservation.",
  openGraph: {
    title: "Nanmamaram Kanhangad — Tree of Goodness",
    description:
      "Volunteer-led humanitarian service in Kanhangad, Kasaragod. Registration No.: KSR/CA/178/2020",
    url: "/",
  },
  alternates: { canonical: "/" },
};

const initiativeIcons = [Utensils, Stethoscope, Store, GraduationCap];

export default async function HomePage() {
  const { initiatives, stories } = await getHomeFeatured();
  const initiativeCards = initiatives.map((i, idx) => ({
    ...i,
    icon: initiativeIcons[idx % initiativeIcons.length],
  }));
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src={assets.heroCommunity}
            alt="Volunteers and community members coming together in service"
            width={1920}
            height={1280}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 via-foreground/55 to-foreground/20" />
        </div>
        <div className="container-page relative flex min-h-[88vh] flex-col justify-end py-16 text-background md:min-h-[92vh]">
          <div className="max-w-3xl animate-fade-up">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-background/80">
              Nanmamaram Kanhangad Charitable Society
            </p>
            <h1 className="font-display text-5xl font-semibold leading-[1.05] text-balance text-background md:text-7xl">
              Tree of Goodness
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-background/85 md:text-xl">
              Volunteer-led humanitarian service in Kanhangad, Kasaragod — food, healthcare,
              livelihoods, education and environmental care, guided by compassion with sustainability.
            </p>
            <p className="mt-3 text-sm text-background/70">Registration No.: KSR/CA/178/2020</p>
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
                href="/initiatives"
                className="inline-flex items-center gap-2 rounded-full bg-warm px-6 py-3.5 text-sm font-semibold text-warm-foreground transition hover:opacity-95"
              >
                <LifeBuoy className="h-4 w-4" /> Our Work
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
              title="A volunteer-led Tree of Goodness in Kanhangad."
              description="Nanmamaram Kanhangad Charitable Society serves disadvantaged and vulnerable people through food assistance, healthcare and palliative support, livelihood rehabilitation, education, emergency response, community engagement and environmental conservation — without paid staff, sustained by donors and well-wishers."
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
              { icon: Sprout, t: "Compassion", d: "Every person deserves dignity and a chance to rebuild." },
              { icon: Users, t: "Community", d: "Volunteers, donors and local partners, serving together." },
              { icon: HeartHandshake, t: "Sustainability", d: "Relief today, pathways to independence tomorrow." },
              { icon: Store, t: "Action", d: "From daily meals to livelihoods and urgent medical care." },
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
              description="Immediate humanitarian relief paired with sustainable pathways — healthcare, rehabilitation, education and collective community action."
            />
            <Link
              href="/initiatives"
              className="hidden text-sm font-semibold text-primary hover:underline md:inline-flex md:items-center md:gap-1"
            >
              View all programs <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {initiativeCards.map((i) => (
              <article key={i.title} className="surface-card group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={i.img}
                    alt={i.title}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <i.icon className="h-5 w-5 text-primary" />
                  <h3 className="mt-3 font-display text-xl font-semibold">{i.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{i.desc}</p>
                  <Link
                    href="/initiatives"
                    className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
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
                <LifeBuoy className="h-3.5 w-3.5" /> Urgent Need
              </p>
              <h3 className="mt-3 font-display text-3xl font-semibold md:text-4xl">
                Help us secure a dedicated ambulance
              </h3>
              <p className="mt-2 max-w-xl text-base opacity-85">
                Volunteers currently rely on private vehicles for emergency transfers. A dedicated
                ambulance would mean faster, safer care for accident victims, elderly and
                palliative-care patients across Kanhangad.
              </p>
            </div>
            <Link
              href="/donate"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition hover:opacity-90"
            >
              Support the ambulance
            </Link>
          </div>
        </div>
      </section>

      <section className="container-page py-20 md:py-28">
        <SectionHeader
          eyebrow="Impact"
          title="Grassroots service that touches thousands of lives."
          align="center"
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {stories.map((s) => (
            <figure key={s.name} className="surface-card overflow-hidden">
              <div className="aspect-square overflow-hidden">
                <img
                  src={s.img}
                  alt={s.name}
                  loading="lazy"
                  width={800}
                  height={800}
                  className="h-full w-full object-cover"
                />
              </div>
              <figcaption className="p-6">
                <Quote className="h-5 w-5 text-primary" />
                <blockquote className="mt-3 text-base leading-relaxed text-foreground/90">
                  &ldquo;{s.quote}&rdquo;
                </blockquote>
                <p className="mt-4 text-sm font-semibold text-muted-foreground">— {s.name}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/stories"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Read more about our impact <ArrowRight className="h-4 w-4" />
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
                Together, we can save more lives.
              </h2>
              <p className="mt-4 text-base opacity-90 md:text-lg">
                Every meal served, every patient supported, every livelihood established and every
                tree planted adds another branch to the Tree of Goodness.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <Link
                href="/donate"
                className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3.5 text-sm font-semibold text-foreground shadow-[var(--shadow-elevated)] transition hover:scale-[1.02]"
              >
                <HeartHandshake className="h-4 w-4" /> Donate now
              </Link>
              <Link
                href="/volunteer"
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3.5 text-sm font-semibold backdrop-blur-sm hover:bg-white/10"
              >
                Join as volunteer
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
