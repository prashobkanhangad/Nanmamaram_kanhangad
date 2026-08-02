import Link from "next/link";
import { Camera, MapPin } from "lucide-react";
import { assets } from "@/lib/assets";

export function Footer() {
  return (
    <footer className="mt-24 border-t border-border bg-secondary/40">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <img
              src={assets.logo}
              alt="Nanmamaram Kanhangad"
              width={56}
              height={56}
              className="h-14 w-14 rounded-full bg-white object-contain shadow-sm ring-1 ring-border/60"
            />
            <div>
              <h3 className="font-display text-2xl font-semibold">Nanmamaram</h3>
              <p className="text-sm font-medium text-primary">Tree of Goodness</p>
            </div>
          </div>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-muted-foreground">
            Nanmamaram Kanhangad Charitable Society — volunteer-led humanitarian service in
            Kanhangad, Kasaragod through food, healthcare, livelihoods, education and environmental
            care. Guided by compassion with sustainability.
          </p>
          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://www.instagram.com/nanmamaramkanhangad"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram @nanmamaramkanhangad"
              className="grid h-9 w-9 place-items-center rounded-full border border-border bg-background transition hover:bg-primary hover:text-primary-foreground"
            >
              <Camera className="h-4 w-4" />
            </a>
          </div>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link href="/about" className="hover:text-primary">
                About us
              </Link>
            </li>
            <li>
              <Link href="/initiatives" className="hover:text-primary">
                Initiatives
              </Link>
            </li>
            <li>
              <Link href="/stories" className="hover:text-primary">
                Impact stories
              </Link>
            </li>
            <li>
              <Link href="/gallery" className="hover:text-primary">
                Gallery
              </Link>
            </li>
            <li>
              <Link href="/volunteer" className="hover:text-primary">
                Volunteer
              </Link>
            </li>
            <li>
              <Link href="/donate" className="hover:text-primary">
                Donate
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-foreground/80">
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              Kottachery, Kanhangad, Kasaragod District, Kerala, India
            </li>
            <li className="flex items-center gap-2">
              <Camera className="h-4 w-4 shrink-0 text-primary" />
              <a
                href="https://www.instagram.com/nanmamaramkanhangad"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
              >
                @nanmamaramkanhangad
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-page flex flex-col items-center justify-between gap-2 py-5 text-xs text-muted-foreground md:flex-row">
          <p>
            © {new Date().getFullYear()} Nanmamaram Kanhangad Charitable Society. All rights
            reserved.
          </p>
          <p>Reg. No. KSR/CA/178/2020 · Tree of Goodness</p>
        </div>
      </div>
    </footer>
  );
}
