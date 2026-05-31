import Link from "next/link";
import { HeartHandshake } from "lucide-react";

export function FloatingDonate() {
  return (
    <Link
      href="/donate"
      aria-label="Donate now"
      className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-elevated)] transition hover:scale-105 hover:bg-primary/90"
    >
      <HeartHandshake className="h-4 w-4" />
      Donate
    </Link>
  );
}
