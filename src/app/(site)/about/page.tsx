import type { Metadata } from "next";
import { Award, Compass, HeartHandshake, Sprout, Target, Users } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/site/Section";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Nanmamaram Kanhangad Charitable Society — Tree of Goodness. Our story, vision, mission and volunteer-led journey in Kasaragod.",
  openGraph: {
    title: "About Nanmamaram",
    description: "Our story, vision, mission and guiding principle: Compassion with Sustainability.",
    url: "/about",
  },
  alternates: { canonical: "/about" },
};

const timeline = [
  {
    year: "Early days",
    title: "Tree of Goodness takes root",
    desc: "Saplings planted after roadside trees were removed during development work inspired the name Nanmamaram — symbolising growth, shelter, hope and service.",
  },
  {
    year: "March 2020",
    title: "Meals during lockdown",
    desc: "When homeless people, migrant workers and daily-wage earners lost access to food, Mr. Abdul Salam began cooking and serving meals. Friends and volunteers soon formed a support network.",
  },
  {
    year: "15 Aug 2020",
    title: "Formal registration",
    desc: "Registered as Nanmamaram Kanhangad Charitable Society (Reg. No. KSR/CA/178/2020). A small food-support effort grew into broader grassroots service.",
  },
  {
    year: "2020–22",
    title: "Pandemic response expands",
    desc: "Daily meals, educational devices for students, vaccination support with the IMA, oxygen equipment and sanitisation of schools and public spaces.",
  },
  {
    year: "2022",
    title: "National recognition",
    desc: "Featured by The Better India for community-led action on hunger, healthcare, livelihoods and social inclusion — with more than 1,000 active supporters.",
  },
  {
    year: "Today",
    title: "Still volunteer-led",
    desc: "The Society continues without paid staff, relying on collective responsibility and public goodwill across food, healthcare, livelihoods, education and the environment.",
  },
];

const team = [
  { name: "Mr. Abdul Salam", role: "Founder & leader" },
  { name: "Mr. Sreehari", role: "Founder (Hari North Kottachery)" },
  { name: "Volunteer network", role: "Dedicated community partners" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="Nanmamaram — Tree of Goodness."
        description="A volunteer-led charitable organisation based in Kanhangad, Kasaragod District, Kerala. We serve disadvantaged and vulnerable people through food, healthcare, livelihoods, education, emergency response and environmental conservation."
      />

      <section className="container-page py-20">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="md:col-span-1">
            <p className="text-xs font-semibold uppercase tracking-widest text-primary">Our story</p>
            <h2 className="mt-3 font-display text-3xl font-semibold leading-tight">
              From saplings to a grassroots movement
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-foreground/85 md:col-span-2">
            <p>
              Nanmamaram began with a commitment to environmental and social responsibility. The
              planting of saplings following the removal of roadside trees during development work
              helped inspire the name &ldquo;Nanmamaram&rdquo; — the Tree of Goodness — symbolising
              growth, shelter, hope and service.
            </p>
            <p>
              Humanitarian work expanded during the COVID-19 lockdown that began in March 2020.
              Homeless people, migrant workers, street dwellers and daily-wage earners suddenly lost
              access to food. Mr. Abdul Salam began cooking and serving meals. As the need grew,
              friends, social workers and volunteers contributed funds and food.
            </p>
            <p>
              The initiative was formally registered on 15 August 2020. What began as a small
              food-support effort developed into a broad movement addressing hunger, healthcare,
              palliative care, education, livelihoods and environmental protection — founded through
              the leadership of Mr. Abdul Salam, Mr. Sreehari (Hari North Kottachery) and a dedicated
              network of volunteers.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="container-page grid gap-6 md:grid-cols-3">
          <div className="surface-card p-8">
            <Target className="h-7 w-7 text-primary" />
            <h3 className="mt-4 font-display text-2xl font-semibold">Our Mission</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              To provide immediate humanitarian relief while creating sustainable pathways through
              healthcare support, rehabilitation, livelihood development, education, environmental
              responsibility and collective community action.
            </p>
          </div>
          <div className="surface-card p-8">
            <Compass className="h-7 w-7 text-primary" />
            <h3 className="mt-4 font-display text-2xl font-semibold">Our Vision</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              To build a compassionate and inclusive society in which nobody is denied food,
              healthcare, dignity or the opportunity to live independently.
            </p>
          </div>
          <div className="surface-card p-8">
            <HeartHandshake className="h-7 w-7 text-primary" />
            <h3 className="mt-4 font-display text-2xl font-semibold">Guiding Principle</h3>
            <p className="mt-3 text-base leading-relaxed text-muted-foreground">
              &ldquo;Compassion with Sustainability&rdquo; — every person deserves dignity,
              compassion and a genuine opportunity to rebuild their life.
            </p>
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <SectionHeader eyebrow="Our values" title="What we stand for" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { i: Sprout, t: "Compassion", d: "Dignity in every act of service." },
            { i: Users, t: "Community", d: "Ordinary people making an extraordinary difference." },
            { i: HeartHandshake, t: "Sustainability", d: "From relief to lasting self-reliance." },
            { i: Award, t: "Collective care", d: "No paid staff — powered by public goodwill." },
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
          <SectionHeader eyebrow="Timeline" title="How the Tree of Goodness grew" />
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
        <SectionHeader eyebrow="Leadership" title="Founded by neighbours, sustained by volunteers" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((m) => (
            <div key={m.name} className="surface-card p-6 text-center">
              <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-secondary font-display text-2xl font-semibold text-primary">
                {m.name
                  .replace(/^Mr\.\s*/, "")
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <p className="mt-4 font-display text-lg font-semibold">{m.name}</p>
              <p className="text-sm text-muted-foreground">{m.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="surface-card p-8 md:p-12">
          <SectionHeader eyebrow="Recognition" title="Featured for community-led action" />
          <ul className="mt-8 grid gap-4 md:grid-cols-1">
            {[
              "The Better India (30 November 2022) — “In Kerala, A ‘Tree of Goodness’ Helps Thousands Get Free Food, Palliative Care, Jobs”",
              "Recognised as an inspiring example of community-led action addressing hunger, healthcare, livelihoods and social inclusion",
              "Registration No.: KSR/CA/178/2020 · Nanmamaram Kanhangad Charitable Society",
            ].map((a) => (
              <li key={a} className="flex items-start gap-3 rounded-2xl bg-secondary/60 p-4 text-sm">
                <Award className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
