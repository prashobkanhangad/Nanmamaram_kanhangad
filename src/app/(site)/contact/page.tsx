"use client";

import { Building2, Camera, MapPin } from "lucide-react";
import { PageHero } from "@/components/site/Section";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Reach the Tree of Goodness."
        description="Nanmamaram serves from Kottachery, Kanhangad. Write to us, visit, or follow our work on Instagram."
      />

      <section className="container-page py-10">
        <div className="overflow-hidden rounded-3xl bg-warm p-6 text-warm-foreground md:p-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <Building2 className="mt-1 h-6 w-6 shrink-0" />
              <div>
                <p className="font-display text-xl font-semibold">Nanmamaram Kanhangad Charitable Society</p>
                <p className="text-sm opacity-85">Registration No.: KSR/CA/178/2020</p>
              </div>
            </div>
            <a
              href="https://www.instagram.com/nanmamaramkanhangad"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background"
            >
              @nanmamaramkanhangad
            </a>
          </div>
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <form className="surface-card p-6 md:p-8" onSubmit={(e) => e.preventDefault()}>
            <h2 className="font-display text-2xl font-semibold">Send us a message</h2>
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
                placeholder="Phone"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2"
              />
              <input
                placeholder="Subject"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2"
              />
              <textarea
                rows={5}
                required
                placeholder="How can we help?"
                className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2"
              />
            </div>
            <button className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground hover:bg-primary/90">
              Send message
            </button>
          </form>

          <div className="space-y-5">
            <div className="surface-card overflow-hidden">
              <iframe
                title="Nanmamaram service location — Kottachery, Kanhangad"
                src="https://www.google.com/maps?q=Kottachery,Kanhangad,Kerala&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
              />
              <div className="p-6">
                <p className="flex items-start gap-3 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  NANMAMARAM KANHANGAD CHARITABLE SOCIETY
                  <br />
                  Kottachery, Kanhangad
                  <br />
                  Kasaragod District, Kerala, India
                </p>
              </div>
            </div>

            <a
              href="https://www.instagram.com/nanmamaramkanhangad"
              target="_blank"
              rel="noopener noreferrer"
              className="surface-card flex items-center gap-4 bg-primary p-6 text-primary-foreground transition hover:scale-[1.01]"
            >
              <div className="grid h-12 w-12 place-items-center rounded-full bg-primary-foreground/15">
                <Camera className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold">Instagram</p>
                <p className="text-sm opacity-85">@nanmamaramkanhangad</p>
              </div>
            </a>

            <div className="surface-card p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                Bank transfer
              </p>
              <ul className="mt-3 space-y-1.5 text-sm text-foreground/85">
                <li>South Indian Bank, Kanhangad</li>
                <li>A/C: 0632073000000326</li>
                <li>IFSC: SIBL0000632</li>
                <li>UPI: nanmamaram@sib</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
