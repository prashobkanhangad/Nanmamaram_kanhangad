"use client";

import { GraduationCap, MessageCircle, ShieldAlert, Sparkles } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/site/Section";

const tracks = [
  { i: Sparkles, t: "Skill-based volunteering", d: "Doctors, designers, drivers, teachers — match your skill to a real need." },
  { i: ShieldAlert, t: "Emergency response team", d: "Be on-call for floods, fires and rescue operations." },
  { i: GraduationCap, t: "College ambassador", d: "Lead your campus drive and earn community service credits." },
];

const stories = [
  { name: "Anu, Volunteer since 2019", quote: "I came to give one Saturday. I stayed because I found my people." },
  { name: "Dr. Vinod, Palliative team", quote: "These home visits remind me why I became a doctor." },
];

export default function VolunteerPage() {
  return (
    <>
      <PageHero
        eyebrow="Volunteer"
        title="Give an hour. Change a life."
        description="From cooking meals to coding our website, there's a place for everyone in Nanmamaram."
      />

      <section className="container-page py-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <form className="surface-card p-6 md:p-8" onSubmit={(e) => e.preventDefault()}>
            <h2 className="font-display text-2xl font-semibold">Register as a volunteer</h2>
            <p className="mt-1 text-sm text-muted-foreground">We&apos;ll match you with a team within 48 hours.</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <input required placeholder="Full name" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <input required type="email" placeholder="Email" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <input required placeholder="Phone / WhatsApp" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <input placeholder="City / town" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <select className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2">
                <option>Interested in… Food kitchen</option>
                <option>Medical / palliative</option>
                <option>Education & mentoring</option>
                <option>Emergency response</option>
                <option>Design / tech / social media</option>
                <option>College ambassador</option>
              </select>
              <textarea rows={4} placeholder="Tell us about yourself & availability" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2" />
            </div>
            <button className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground hover:bg-primary/90">
              Submit registration
            </button>
          </form>

          <div className="space-y-5">
            <a
              href="https://wa.me/919000000000"
              className="block surface-card overflow-hidden bg-primary text-primary-foreground transition hover:scale-[1.01]"
            >
              <div className="flex items-center gap-4 p-6">
                <div className="grid h-14 w-14 place-items-center rounded-full bg-primary-foreground/15">
                  <MessageCircle className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-display text-xl font-semibold">Join the WhatsApp community</p>
                  <p className="text-sm opacity-85">1,200+ volunteers · Kerala-wide</p>
                </div>
              </div>
            </a>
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
          <SectionHeader eyebrow="Volunteer voices" title="Why our people stay" />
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
