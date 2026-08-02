"use client";

import { BadgeCheck, Building2, HeartHandshake } from "lucide-react";
import { PageHero, SectionHeader } from "@/components/site/Section";
import { DonateSection } from "@/components/site/DonateSection";

const sponsorships = [
  {
    title: "Sponsor a daily meal",
    amount: "Meals",
    desc: "Sponsor the Daily Community Meal Programme at Kottachery Circle — for birthdays, festivals or in loving memory.",
  },
  {
    title: "Medical & palliative support",
    amount: "Care",
    desc: "Help fund treatment, transport, wheelchairs, beds, oxygen concentrators and palliative care.",
  },
  {
    title: "Livelihood project",
    amount: "Hope",
    desc: "Fund a small shop or micro-enterprise so a family can rebuild independence with dignity.",
  },
];

const supportWays = [
  "Donate towards the purchase and operation of an ambulance",
  "Sponsor a daily community meal",
  "Support a patient’s medical treatment or transport",
  "Donate wheelchairs, beds or palliative-care equipment",
  "Fund a sustainable livelihood project",
  "Support educational equipment for students",
  "Participate in environmental and tree-planting initiatives",
  "Volunteer time, skills or professional services",
  "Share Nanmamaram’s work with potential supporters",
];

export default function DonatePage() {
  return (
    <>
      <PageHero
        eyebrow="Donate"
        title="How you can support the Tree of Goodness."
        description="Individuals, families, businesses and organisations can strengthen Nanmamaram’s work by supporting one or more of its programmes."
      />

      <DonateSection className="pt-0" />

      <section className="container-page pb-8">
        <div className="surface-card p-6 md:p-8">
          <div className="flex items-start gap-3">
            <Building2 className="mt-1 h-6 w-6 shrink-0 text-primary" />
            <div>
              <h2 className="font-display text-2xl font-semibold">Bank details</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Direct transfers help power daily meals, healthcare and livelihoods.
              </p>
            </div>
          </div>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2">
            {[
              ["Account Name", "Nanmamaram Kanhangad Charitable Society"],
              ["Bank", "South Indian Bank"],
              ["Branch", "Kanhangad"],
              ["Account Number", "0632073000000326"],
              ["IFSC Code", "SIBL0000632"],
              ["UPI ID", "nanmamaram@sib"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-2xl bg-secondary/60 p-4">
                <dt className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                  {label}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-secondary/40 py-20">
        <div className="container-page">
          <SectionHeader
            eyebrow="Sponsorships"
            title="Support what matters most to you"
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {sponsorships.map((s) => (
              <div key={s.title} className="surface-card p-6 text-center">
                <p className="font-display text-3xl font-semibold text-primary">{s.amount}</p>
                <p className="mt-2 font-display text-lg font-semibold">{s.title}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.desc}</p>
                <a
                  href="#donate"
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Contribute
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-page py-20">
        <SectionHeader eyebrow="Ways to help" title="Every contribution strengthens our service" />
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {supportWays.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 text-sm leading-relaxed"
            >
              <HeartHandshake className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              i: BadgeCheck,
              t: "Registered Society",
              d: "Nanmamaram Kanhangad Charitable Society · Reg. No. KSR/CA/178/2020",
            },
            {
              i: HeartHandshake,
              t: "Volunteer-powered",
              d: "No paid staff — sustained by donors, sponsors and well-wishers in India and abroad.",
            },
            {
              i: Building2,
              t: "Transparent purpose",
              d: "Contributions fund meals, medical care, livelihoods, education and community action.",
            },
          ].map((f) => (
            <div key={f.t} className="surface-card p-6">
              <f.i className="h-6 w-6 text-primary" />
              <p className="mt-3 font-display text-lg font-semibold">{f.t}</p>
              <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
