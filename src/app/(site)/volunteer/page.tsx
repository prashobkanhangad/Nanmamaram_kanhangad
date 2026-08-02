"use client";

import { GraduationCap, Sparkles, Users } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/site/Section";

const tracks = [
  {
    i: Sparkles,
    t: "Daily service",
    d: "Help with community meals at Kottachery Circle, logistics and on-ground distribution.",
  },
  {
    i: Users,
    t: "Healthcare & palliative support",
    d: "Assist with patient coordination, equipment delivery and compassionate home visits.",
  },
  {
    i: GraduationCap,
    t: "Skills & networks",
    d: "Share professional skills, vehicles, contacts or organise community sponsorships.",
  },
];

const stories = [
  {
    name: "Our volunteer culture",
    quote:
      "Volunteers contribute time, professional skills, vehicles, networks and personal resources. Donors provide financial assistance, food, equipment and sponsorship for individual projects.",
  },
  {
    name: "A growing support network",
    quote:
      "What began as a small WhatsApp group grew into a wide community. The Better India reported more than 1,000 active supporters across four WhatsApp groups — often responding within a short time when a genuine need is shared.",
  },
];

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Volunteer"
        title="Join volunteer-led community action."
        description="Nanmamaram operates without paid staff. Every hour, skill and act of goodwill helps someone in Kanhangad rebuild with dignity."
      />

      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <form className="surface-card p-6 md:p-8" onSubmit={(e) => e.preventDefault()}>
            <h2 className="font-display text-2xl font-semibold">Register as a volunteer</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Tell us how you can help — we&apos;ll connect you with the right team.
            </p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <input
                required
                placeholder="Full name"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <input
                required
                placeholder="Phone / WhatsApp"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <input
                placeholder="City / town"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
              />
              <select className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2">
                <option>Interested in… Daily community meals</option>
                <option>Healthcare / palliative support</option>
                <option>Livelihood projects</option>
                <option>Education support</option>
                <option>Environmental / tree planting</option>
                <option>Ambulance & emergency logistics</option>
                <option>Fundraising / sponsorship</option>
              </select>
              <textarea
                rows={4}
                placeholder="Tell us about yourself & availability"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2"
              />
            </div>
            <button className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground hover:bg-primary/90">
              Submit registration
            </button>
          </form>

          <div className="space-y-5">
            {tracks.map((t) => (
              <div key={t.t} className="surface-card p-6">
                <t.i className="h-6 w-6 text-primary" />
                <p className="mt-3 font-display text-lg font-semibold">{t.t}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="container-page">
          <SectionHeader eyebrow="Our network" title="Why collective responsibility matters" />
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {stories.map((s) => (
              <blockquote key={s.name} className="surface-card p-6">
                <p className="text-base leading-relaxed text-foreground/90">&ldquo;{s.quote}&rdquo;</p>
                <footer className="mt-4 text-sm font-semibold text-muted-foreground">— {s.name}</footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
