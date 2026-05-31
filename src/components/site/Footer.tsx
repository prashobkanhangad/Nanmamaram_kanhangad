import Link from "next/link";
import { Mail, MapPin, Phone, Share2, Camera, Video } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <h3 className="font-display text-2xl font-semibold">Nanmamaram</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            A humanitarian movement from Kanhangad, Kerala — serving people with food, care,
            emergency support and hope. Inspired by Salam Kerala, driven by community.
          </p>
          <div className="mt-5 flex items-center gap-3">
            {[Share2, Camera, Video].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background transition hover:bg-primary hover:text-primary-foreground"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-primary">About us</Link></li>
            <li><Link href="/initiatives" className="hover:text-primary">Initiatives</Link></li>
            <li><Link href="/stories" className="hover:text-primary">Impact stories</Link></li>
            <li><Link href="/gallery" className="hover:text-primary">Gallery</Link></li>
            <li><Link href="/volunteer" className="hover:text-primary">Volunteer</Link></li>
            <li><Link href="/donate" className="hover:text-primary">Donate</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-foreground/80">
            <li className="flex items-start gap-2"><MapPin className="mt-0.5 h-4 w-4 text-primary" /> Hosdurg Road, Kanhangad, Kerala 671315</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-primary" /> +91 90000 00000</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-primary" /> hello@nanmamaram.org</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground md:flex-row">
          <p>© {new Date().getFullYear()} Nanmamaram Charitable Trust. All rights reserved.</p>
          <p>Registered NGO · Donations eligible under 80G</p>
        </div>
      </div>
    </footer>
  );
}
