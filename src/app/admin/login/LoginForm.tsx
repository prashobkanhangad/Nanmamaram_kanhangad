"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, useTransition } from "react";
import { assets } from "@/lib/assets";
import { signInAction } from "@/app/actions/admin";
import { Field, inputClass } from "@/components/admin/AdminUI";

export default function AdminLoginForm() {
  const searchParams = useSearchParams();
  const next = searchParams.get("next") || "/admin";
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex min-h-dvh items-center justify-center bg-secondary/50 px-4 py-10">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <img
            src={assets.logo}
            alt="Nanmamaram"
            width={72}
            height={72}
            className="mx-auto h-[72px] w-[72px] rounded-full bg-white object-contain shadow-sm ring-1 ring-border/60"
          />
          <h1 className="mt-4 font-display text-3xl font-semibold">Admin sign in</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Sign in with your Supabase Auth admin account.
          </p>
        </div>

        <form
          className="surface-card p-6 md:p-8"
          onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            startTransition(async () => {
              setError(null);
              const result = await signInAction(formData);
              if (result && !result.ok) setError(result.error);
            });
          }}
        >
          <input type="hidden" name="next" value={next} />
          <div className="grid gap-4">
            <Field label="Email">
              <input
                name="email"
                type="email"
                required
                autoComplete="email"
                className={inputClass}
                placeholder="admin@example.com"
              />
            </Field>
            <Field label="Password">
              <input
                name="password"
                type="password"
                required
                autoComplete="current-password"
                className={inputClass}
                placeholder="••••••••"
              />
            </Field>
          </div>
          {error && (
            <p className="mt-4 rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
          )}
          <button
            type="submit"
            disabled={pending}
            className="mt-6 w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-muted-foreground">
          <Link href="/" className="font-semibold text-primary hover:underline">
            ← Back to website
          </Link>
        </p>
      </div>
    </div>
  );
}
