import Link from "next/link";

export function SetupNotice() {
  return (
    <div className="surface-card mx-auto max-w-2xl p-8">
      <h1 className="font-display text-2xl font-semibold">Connect Supabase</h1>
      <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-foreground/85">
        <li>
          Create a project at{" "}
          <a
            href="https://supabase.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-primary hover:underline"
          >
            supabase.com
          </a>
        </li>
        <li>
          Run <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">supabase/schema.sql</code> in
          the SQL Editor
        </li>
        <li>
          Copy <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">.env.local.example</code> to{" "}
          <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">.env.local</code> and add your URL +
          publishable/anon key
        </li>
        <li>Create an Auth user (Authentication → Users) for admin login</li>
        <li>Restart <code className="rounded bg-secondary px-1.5 py-0.5 text-xs">npm run dev</code></li>
      </ol>
      <Link href="/admin/login" className="mt-6 inline-flex text-sm font-semibold text-primary hover:underline">
        Go to login →
      </Link>
    </div>
  );
}
