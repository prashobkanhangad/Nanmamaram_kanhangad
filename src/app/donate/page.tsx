"use client";

import { BadgeCheck, Receipt, ShieldCheck } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/site/Section";
import { DonateSection } from "@/components/site/DonateSection";

const sponsorships = [
  { title: "Sponsor a meal", amount: "₹50", desc: "One full hot meal for a person in need." },
  { title: "Sponsor a medical visit", amount: "₹1,200", desc: "One home palliative visit with medicines." },
  { title: "Sponsor a student / month", amount: "₹2,000", desc: "Books, tuition and mentorship for a child." },
];

const testimonials = [
  { name: "Priya R., Bengaluru", quote: "I've been donating monthly for two years. The transparency reports are unmatched." },
  { name: "Mohammed A., Dubai", quote: "Watching what they did during the floods made me a lifetime supporter." },
];

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="Turn compassion into action."
        description="100% of your contribution funds our programs. Every donation is reported, receipted and 80G tax-eligible."
      />

      <DonateSection className="pt-0" />

      <section className="bg-secondary/40 py-20">
        <div className="container-page">
          <SectionHeader eyebrow="Sponsorships" title="Sponsor exactly what matters to you" align="center" />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {sponsorships.map((s) => (
              <div key={s.title} className="surface-card p-6 text-center">
                <p className="font-display text-4xl font-semibold text-primary">{s.amount}</p>
                <p className="mt-2 font-display text-lg font-semibold">{s.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                <button type="button" className="mt-5 w-full rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                  Sponsor now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { i: ShieldCheck, t: "100% transparency", d: "Every rupee tracked and reported quarterly." },
            { i: Receipt, t: "80G tax benefit", d: "Eligible for tax deduction under section 80G." },
            { i: BadgeCheck, t: "Registered Trust", d: "Audited annually by an independent CA firm." },
          ].map((f) => (
            <div key={f.t} className="surface-card p-6">
              <f.i className="h-6 w-6 text-primary" />
              <p className="mt-3 font-display text-lg font-semibold">{f.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-20">
        <SectionHeader eyebrow="Donor voices" title="Trusted by people across the world" />
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="surface-card p-6">
              <p className="text-base leading-relaxed text-foreground/90">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4 text-sm font-semibold text-muted-foreground">— {t.name}</footer>
            </blockquote>
          ))}
        </div>
      </section>
    </>
  );
}
