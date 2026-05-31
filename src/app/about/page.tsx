import type { Metadata } from "next";
import { Award, Compass, HeartHandshake, Sprout, Target, Users } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/site/Section";

export const metadata: Metadata = {
  title: "About",
  description:
    "Our story, founder, mission, values and journey from a small group of friends in Kanhangad to a movement of thousands.",
  openGraph: {
    title: "About Nanmamaram",
    description: "Our story, mission and values.",
    url: "/about",
  },
  alternates: { canonical: "/about" },
};

const timeline = [
  { year: "2016", title: "A small kitchen, a big idea", desc: "A handful of friends in Kanhangad began cooking and delivering meals to migrant workers." },
  { year: "2018", title: "Registered as a Trust", desc: "Nanmamaram is formally registered as a charitable trust with 80G tax benefits." },
  { year: "2019", title: "Palliative care unit", desc: "Launched home-visit palliative care across Kasaragod district." },
  { year: "2020", title: "Pandemic response", desc: "Served over 200,000 meals and supported 6,000 quarantined families." },
  { year: "2022", title: "Education initiative", desc: "Adopted 350 students with books, fees and mentorship." },
  { year: "2024", title: "1,000 volunteers strong", desc: "Crossed 1,000 active volunteers across four Kerala districts." },
];

const team = [
  { name: "Abdul Rahman", role: "Founder & President" },
  { name: "Dr. Leela Menon", role: "Medical Director" },
  { name: "Suhail Kunhi", role: "Operations Lead" },
  { name: "Anitha Bhaskar", role: "Volunteer Coordinator" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A tree of goodness, planted in Kerala."
        description="Nanmamaram began as friends sharing food at a Kanhangad bus stand. Today we're a movement — bound by compassion and the belief that small acts, multiplied, change the world."
      />

      <section className="container-page py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="md:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Founder&apos;s story</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight">Inspired by Salam Kerala</h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-foreground/85 md:col-span-2">
            <p>
              After witnessing the quiet humanitarian work of Salam Kerala, our founder Abdul Rahman gathered a few friends with a single promise:
              no one in Kanhangad would sleep hungry if we could help it.
            </p>
            <p>
              What began as 30 packed dinners on a scooter has grown into kitchens, medical units, education programs and disaster response teams —
              all run by neighbours, for neighbours.
            </p>
            <p>&ldquo;Nanma&rdquo; means goodness. &ldquo;Maram&rdquo; means tree. We are the tree that goodness builds, one act at a time.</p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="container-page grid gap-6 md:grid-cols-2">
          <div className="surface-card p-8">
            <Target className="h-7 w-7 text-primary" />
            <h3 className="mt-4 font-display text-2xl font-semibold">Our Mission</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              To uphold the dignity of every human being in Kerala through food, healthcare, education and rapid emergency response —
              regardless of caste, creed or circumstance.
            </p>
          </div>
          <div className="surface-card p-8">
            <Compass className="h-7 w-7 text-primary" />
            <h3 className="mt-4 font-display text-2xl font-semibold">Our Vision</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              A Kerala where no one is invisible. Where compassion is infrastructure, and goodness grows in every neighbourhood.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <SectionHeader eyebrow="Our values" title="What we stand for" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Sprout, t: "Compassion", d: "Dignity in every interaction." },
            { i: Users, t: "Community", d: "Local hands, local hope." },
            { i: HeartHandshake, t: "Transparency", d: "Every rupee tracked and reported." },
            { i: Award, t: "Excellence", d: "Doing small things with great care." },
          ].map((v) => (
            <div key={v.t} className="surface-card p-6">
              <v.i className="h-6 w-6 text-primary" />
              <p className="mt-4 font-display text-lg font-semibold">{v.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{v.d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="container-page">
          <SectionHeader eyebrow="Timeline" title="Eight years of goodness" />
          <ol className="mt-12 relative space-y-8 border-l border-border pl-6 md:pl-8">
            {timeline.map((t) => (
              <li key={t.year} className="relative">
                <span className="absolute -left-[34px] grid h-6 w-6 place-items-center rounded-full bg-primary text-primary-foreground md:-left-[42px]">
                  <span className="h-2 w-2 rounded-full bg-primary-foreground" />
                </span>
                <p className="font-display text-sm font-semibold text-primary">{t.year}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{t.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page py-20">
        <SectionHeader eyebrow="Team" title="Led by neighbours" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((m) => (
            <div key={m.name} className="surface-card p-6 text-center">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-secondary font-display text-2xl font-semibold text-primary">
                {m.name.split(" ").map((n) => n[0]).join("")}
              </div>
              <p className="mt-4 font-display text-lg font-semibold">{m.name}</p>
              <p className="text-sm text-muted-foreground">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="surface-card p-8 md:p-12">
          <SectionHeader eyebrow="Recognition" title="Awards & honors" />
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              "Kerala State Humanitarian Award — 2022",
              "District Best NGO — 2023",
              "Salam Kerala Inspiration Honor — 2024",
            ].map((a) => (
              <li key={a} className="flex items-start gap-3 rounded-2xl bg-secondary/60 p-4 text-sm">
                <Award className="mt-0.5 h-5 w-5 text-primary" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
