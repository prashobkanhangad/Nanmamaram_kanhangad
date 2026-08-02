"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { assets } from "@/lib/assets";

const nav = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/initiatives", label: "Initiatives" },
  { href: "/stories", label: "Stories" },
  { href: "/gallery", label: "Gallery" },
  { href: "/volunteer", label: "Volunteer" },
  { href: "/contact", label: "Contact" },
] as const;

function NavLink({
  href,
  label,
  exact,
  onClick,
  className,
  activeClassName,
}: {
  href: string;
  label: string;
  exact?: boolean;
  onClick?: () => void;
  className: string;
  activeClassName: string;
}) {
  const pathname = usePathname();
  const active = exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link href={href} onClick={onClick} className={active ? activeClassName : className}>
      {label}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-lg">
      <div className="container-page flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-semibold tracking-tight">
          <img
            src={assets.logo}
            alt="Nanmamaram Kanhangad"
            width={44}
            height={44}
            className="h-11 w-11 rounded-full bg-white object-contain shadow-sm ring-1 ring-border/60"
          />
          <span className="leading-tight">
            Nanmamaram
            <span className="block text-[10px] font-sans font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              Tree of Goodness
            </span>
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) => (
            <NavLink
              key={n.href}
              href={n.href}
              label={n.label}
              exact={n.href === "/"}
              className="rounded-full px-3 py-2 text-sm font-medium text-foreground/75 transition-colors hover:bg-secondary hover:text-foreground"
              activeClassName="rounded-full px-3 py-2 text-sm font-medium bg-secondary text-foreground"
            />
          ))}
        </nav>
        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/volunteer"
            className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary"
          >
            Volunteer
          </Link>
          <Link
            href="/donate"
            className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm transition hover:bg-primary/90"
          >
            Donate
          </Link>
        </div>
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
          className="grid h-10 w-10 place-items-center rounded-full border border-border lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="container-page flex flex-col gap-1 py-3">
            {nav.map((n) => (
              <NavLink
                key={n.href}
                href={n.href}
                label={n.label}
                exact={n.href === "/"}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-base font-medium text-foreground/80 hover:bg-secondary"
                activeClassName="rounded-lg px-3 py-2 text-base font-medium bg-secondary text-foreground"
              />
            ))}
            <div className="mt-2 flex gap-2">
              <Link href="/volunteer" onClick={() => setOpen(false)} className="flex-1 rounded-full border border-border px-4 py-2 text-center text-sm font-medium">
                Volunteer
              </Link>
              <Link href="/donate" onClick={() => setOpen(false)} className="flex-1 rounded-full bg-primary px-4 py-2 text-center text-sm font-semibold text-primary-foreground">
                Donate
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
