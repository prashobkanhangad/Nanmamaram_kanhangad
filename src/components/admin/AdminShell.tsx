"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Camera,
  HeartHandshake,
  LayoutDashboard,
  LogOut,
  Menu,
  Newspaper,
  Sprout,
  X,
} from "lucide-react";
import { useState, useTransition, type ReactNode } from "react";
import { assets } from "@/lib/assets";
import { signOutAction } from "@/app/actions/admin";

const nav = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/initiatives", label: "Initiatives", icon: Sprout },
  { href: "/admin/stories", label: "Stories", icon: Newspaper },
  { href: "/admin/gallery", label: "Gallery", icon: Camera },
  { href: "/admin/donations", label: "Donations", icon: HeartHandshake },
] as const;

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  const isActive = (href: string, exact?: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);

  const NavItems = ({ onNavigate }: { onNavigate?: () => void }) => (
    <nav className="flex flex-col gap-1 p-3">
      {nav.map((item) => {
        const active = isActive(item.href, "exact" in item ? item.exact : false);
        return (
          <Link
            key={item.href}
            href={item.href}
            onClick={onNavigate}
            className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
              active
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-foreground/75 hover:bg-secondary hover:text-foreground"
            }`}
          >
            <item.icon className="h-4 w-4 shrink-0" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <div className="min-h-dvh bg-secondary/40">
      <div className="flex min-h-dvh">
        <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col border-r border-border bg-background lg:flex">
          <div className="flex items-center gap-3 border-b border-border px-4 py-4">
            <img
              src={assets.logo}
              alt="Nanmamaram"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full bg-white object-contain ring-1 ring-border/60"
            />
            <div>
              <p className="font-display text-base font-semibold leading-tight">Admin</p>
              <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
                Tree of Goodness
              </p>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            <NavItems />
          </div>
          <div className="border-t border-border p-3">
            <Link
              href="/"
              className="mb-2 flex items-center justify-center rounded-xl border border-border px-3 py-2 text-sm font-medium hover:bg-secondary"
            >
              View website
            </Link>
            <button
              type="button"
              disabled={pending}
              onClick={() => startTransition(() => signOutAction())}
              className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary hover:text-foreground disabled:opacity-60"
            >
              <LogOut className="h-4 w-4" /> {pending ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/90 px-4 backdrop-blur-lg lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Open menu"
                className="grid h-9 w-9 place-items-center rounded-full border border-border lg:hidden"
                onClick={() => setOpen(true)}
              >
                <Menu className="h-4 w-4" />
              </button>
              <p className="text-sm text-muted-foreground">
                Content & donations · <span className="font-medium text-foreground">Supabase</span>
              </p>
            </div>
            <div className="flex items-center gap-2">
              <span className="hidden rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary sm:inline">
                Admin
              </span>
              <div className="grid h-8 w-8 place-items-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
                NM
              </div>
            </div>
          </header>

          <div className="flex-1 px-4 py-6 lg:px-8 lg:py-8">{children}</div>
        </div>
      </div>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-foreground/40"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute left-0 top-0 flex h-full w-72 flex-col bg-background shadow-[var(--shadow-elevated)]">
            <div className="flex items-center justify-between border-b border-border px-4 py-4">
              <p className="font-display text-lg font-semibold">Admin menu</p>
              <button
                type="button"
                aria-label="Close"
                className="grid h-9 w-9 place-items-center rounded-full border border-border"
                onClick={() => setOpen(false)}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <NavItems onNavigate={() => setOpen(false)} />
            <div className="mt-auto border-t border-border p-3">
              <button
                type="button"
                disabled={pending}
                onClick={() => startTransition(() => signOutAction())}
                className="flex w-full items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-secondary"
              >
                <LogOut className="h-4 w-4" /> Sign out
              </button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
