"use client";

import { Mail, MapPin, MessageCircle, Phone, ShieldAlert } from "lucide-react";
import { PageHero } from "@/components/site/Section";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Come talk to us."
        description="Our doors in Kanhangad are open every day. For urgent help, call our 24/7 helpline."
      />

      <section className="container-page py-10">
        <div className="overflow-hidden rounded-3xl bg-warm p-6 text-warm-foreground md:p-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <ShieldAlert className="mt-1 h-6 w-6 shrink-0" />
              <div>
                <p className="font-display text-xl font-semibold">24/7 Emergency Helpline</p>
                <p className="text-sm opacity-85">Food, medical, palliative or shelter emergencies — anywhere in Kasaragod.</p>
              </div>
            </div>
            <a href="tel:+919000000000" className="rounded-full bg-foreground px-5 py-3 text-sm font-semibold text-background">
              Call +91 90000 00000
            </a>
          </div>
        </div>
      </section>

      <section className="container-page pb-16">
        <div className="grid gap-8 lg:grid-cols-2">
          <form className="surface-card p-6 md:p-8" onSubmit={(e) => e.preventDefault()}>
            <h2 className="font-display text-2xl font-semibold">Send us a message</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <input required placeholder="Full name" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <input required type="email" placeholder="Email" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" />
              <input placeholder="Phone" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2" />
              <input placeholder="Subject" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2" />
              <textarea rows={5} required placeholder="How can we help?" className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2" />
            </div>
            <button className="mt-6 w-full rounded-full bg-primary px-6 py-3.5 text-base font-semibold text-primary-foreground hover:bg-primary/90">
              Send message
            </button>
          </form>

          <div className="space-y-5">
            <div className="surface-card overflow-hidden">
              <iframe
                title="Nanmamaram office location"
                src="https://www.google.com/maps?q=Kanhangad,Kerala&output=embed"
                className="h-64 w-full border-0"
                loading="lazy"
              />
              <div className="p-6">
                <p className="flex items-start gap-3 text-sm">
                  <MapPin className="mt-0.5 h-4 w-4 text-primary" />
                  Nanmamaram Charitable Trust, Hosdurg Road, Kanhangad, Kasaragod, Kerala 671315
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a href="tel:+919000000000" className="surface-card flex items-center gap-3 p-5 transition hover:-translate-y-0.5">
                <Phone className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Call us</p>
                  <p className="text-sm font-semibold">+91 90000 00000</p>
                </div>
              </a>
              <a href="mailto:hello@nanmamaram.org" className="surface-card flex items-center gap-3 p-5 transition hover:-translate-y-0.5">
                <Mail className="h-5 w-5 text-primary" />
                <div>
                  <p className="text-xs text-muted-foreground">Email</p>
                  <p className="text-sm font-semibold">hello@nanmamaram.org</p>
                </div>
              </a>
            </div>

            <a
              href="https://wa.me/919000000000"
              className="surface-card flex items-center gap-4 bg-primary p-6 text-primary-foreground transition hover:scale-[1.01]"
            >
              <div className="grid h-12 w-12 place-items-center rounded-full bg-primary-foreground/15">
                <MessageCircle className="h-5 w-5" />
              </div>
              <div>
                <p className="font-display text-lg font-semibold">Chat on WhatsApp</p>
                <p className="text-sm opacity-85">Fastest way to reach our team</p>
              </div>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
