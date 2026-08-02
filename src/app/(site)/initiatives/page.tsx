import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Droplets,
  GraduationCap,
  LifeBuoy,
  Sprout,
  Stethoscope,
  Store,
  Users,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { assets } from "@/lib/assets";
import { getPublishedInitiatives } from "@/lib/content";

export const metadata: Metadata = {
  title: "Initiatives",
  description:
    "Daily community meals, livelihoods, healthcare and palliative care, education support, environmental conservation and volunteer-led action in Kanhangad.",
  openGraph: {
    title: "Our Initiatives",
    description: "Explore the programmes of Nanmamaram Kanhangad Charitable Society.",
    url: "/initiatives",
  },
  alternates: { canonical: "/initiatives" },
};

const iconFor = (title: string): LucideIcon => {
  const t = title.toLowerCase();
  if (t.includes("meal") || t.includes("food")) return Utensils;
  if (t.includes("livelihood") || t.includes("shop")) return Store;
  if (t.includes("health") || t.includes("palliative") || t.includes("medical")) return Stethoscope;
  if (t.includes("blood")) return Droplets;
  if (t.includes("education") || t.includes("student")) return GraduationCap;
  if (t.includes("ambulance") || t.includes("emergency") || t.includes("pandemic")) return LifeBuoy;
  if (t.includes("environment") || t.includes("tree")) return Sprout;
  if (t.includes("volunteer")) return Users;
  return Sprout;
};

export default async function InitiativesPage() {
  const programs = await getPublishedInitiatives();

  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Humanitarian relief with sustainable pathways."
        description="From a daily meal at Kottachery Circle to livelihoods, healthcare, education and tree planting — every programme meets a need our volunteers see on the ground."
      />
      <section className="container-page py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => {
            const Icon = iconFor(p.title);
            return (
              <article key={p.id} className="surface-card group overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden bg-secondary">
                  <img
                    src={p.image || assets.initiativeFood}
                    alt={p.title}
                    loading="lazy"
                    width={1024}
                    height={768}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between gap-3">
                    <Icon className="h-6 w-6 shrink-0 text-primary" />
                    <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
                      {p.stat || "Programme"}
                    </span>
                  </div>
                  <h2 className="mt-4 font-display text-xl font-semibold">{p.title}</h2>
                  <p className="mt-2 text-sm font-medium text-foreground/80">{p.highlight}</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.description}</p>
                  <Link
                    href="/donate"
                    className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    Support this programme <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-12 overflow-hidden rounded-3xl bg-warm p-8 text-warm-foreground md:p-12">
          <h2 className="font-display text-3xl font-semibold md:text-4xl">
            Urgent need: dedicated ambulance support
          </h2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed opacity-90">
            As healthcare outreach expands, access to a dedicated ambulance has become essential.
            Volunteers currently depend on private vehicles, which can cause dangerous delays. An
            ambulance would enable faster transport for accident victims and critically ill patients,
            reliable hospital transfers for elderly and palliative-care patients, and greater readiness
            during emergencies — a life-saving community asset for Kanhangad.
          </p>
          <Link
            href="/donate"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-semibold text-background transition hover:opacity-90"
          >
            Donate towards an ambulance <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
