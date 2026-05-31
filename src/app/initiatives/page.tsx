import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, GraduationCap, HomeIcon, LifeBuoy, Sprout, Stethoscope, Users, Utensils, HeartPulse } from "lucide-react";
import { PageHero } from "@/components/site/Section";
import { assets } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Initiatives",
  description:
    "Food, medical, palliative, education, housing, disaster relief, environment and volunteer programs across Kerala.",
  openGraph: {
    title: "Our Initiatives",
    description: "Explore the eight programs powering Nanmamaram.",
    url: "/initiatives",
  },
  alternates: { canonical: "/initiatives" },
};

const programs = [
  { title: "Food Distribution", icon: Utensils, img: assets.initiativeFood, stat: "482,000+ meals", highlight: "Daily hot meals at hospitals, bus stands and homes.", desc: "Our community kitchens serve breakfast, lunch and dinner to those in need — every single day of the year." },
  { title: "Medical Assistance", icon: Stethoscope, img: assets.initiativeMedical, stat: "5,700+ cases", highlight: "Medicines, hospital bills and surgeries supported.", desc: "We bridge the gap between government healthcare and what families can afford — covering critical surgeries, dialysis and chronic care." },
  { title: "Palliative Care", icon: HeartPulse, img: assets.initiativeMedical, stat: "320+ patients", highlight: "Home visits with dignity for the terminally ill.", desc: "Trained nurses and volunteers visit bedridden patients across the district, offering medical care, food and human presence." },
  { title: "Education Support", icon: GraduationCap, img: assets.initiativeEducation, stat: "1,200+ students", highlight: "Books, fees, uniforms and mentorship.", desc: "From Class 1 to professional college, we fund and mentor students whose families cannot afford to keep them in school." },
  { title: "Housing Support", icon: HomeIcon, img: assets.initiativeDisaster, stat: "84 homes rebuilt", highlight: "Safe shelter for displaced families.", desc: "We rebuild damaged homes and provide temporary shelter for families affected by disaster, fire or extreme poverty." },
  { title: "Disaster Relief", icon: LifeBuoy, img: assets.initiativeDisaster, stat: "12 deployments", highlight: "First responders during floods and fires.", desc: "Our rapid-response volunteers mobilize within hours during natural disasters across Kerala." },
  { title: "Environmental Activities", icon: Sprout, img: assets.initiativeFood, stat: "8,400 trees", highlight: "Tree planting and beach cleanups.", desc: "We believe goodness must include the earth. Our youth wing plants trees and runs monthly clean-up drives." },
  { title: "Volunteer Programs", icon: Users, img: assets.initiativeEducation, stat: "1,280 active", highlight: "Skill-based and emergency volunteering.", desc: "From doctors to college students, anyone can give time. We match your skills to people who need them most." },
];

export default function InitiativesPage() {
  return (
    <>
      <PageHero
        eyebrow="What we do"
        title="Eight programs. One mission: dignity."
        description="Every program is designed to meet a real need our volunteers see every day — from a hungry child to a flooded home."
      />
      <section className="container-page py-16 md:py-20">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {programs.map((p) => (
            <article key={p.title} className="surface-card group overflow-hidden">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={p.img} alt={p.title} loading="lazy" width={1024} height={768} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <p.icon className="h-6 w-6 text-primary" />
                  <span className="rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">{p.stat}</span>
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold">{p.title}</h2>
                <p className="mt-2 text-sm font-medium text-foreground/80">{p.highlight}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.desc}</p>
                <Link href="/donate" className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline">
                  Donate to this program <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
