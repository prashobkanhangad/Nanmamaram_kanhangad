import Link from "next/link";
import {
  ArrowUpRight,
  Camera,
  HeartHandshake,
  Newspaper,
  Sprout,
  TrendingUp,
} from "lucide-react";
import {
  listDonationsAdmin,
  listGalleryAdmin,
  listInitiativesAdmin,
  listStoriesAdmin,
} from "@/app/actions/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SetupNotice } from "@/components/admin/SetupNotice";
import { AdminPageHeader, StatusBadge } from "@/components/admin/AdminUI";

export default async function AdminDashboardPage() {
  if (!isSupabaseConfigured()) return <SetupNotice />;

  const [initiatives, stories, gallery, donations] = await Promise.all([
    listInitiativesAdmin().catch(() => []),
    listStoriesAdmin().catch(() => []),
    listGalleryAdmin().catch(() => []),
    listDonationsAdmin().catch(() => []),
  ]);

  const receivedAmount = donations
    .filter((d) => d.status === "received")
    .reduce((sum, d) => sum + d.amount, 0);

  const stats = [
    {
      label: "Initiatives",
      value: initiatives.length,
      hint: `${initiatives.filter((i) => i.status === "published").length} published`,
      icon: Sprout,
      href: "/admin/initiatives",
    },
    {
      label: "Stories",
      value: stories.length,
      hint: `${stories.filter((s) => s.status === "published").length} published`,
      icon: Newspaper,
      href: "/admin/stories",
    },
    {
      label: "Gallery items",
      value: gallery.length,
      hint: `${gallery.filter((g) => g.status === "published").length} live`,
      icon: Camera,
      href: "/admin/gallery",
    },
    {
      label: "Donations (₹)",
      value: receivedAmount.toLocaleString("en-IN"),
      hint: `${donations.filter((d) => d.status === "pending").length} pending`,
      icon: HeartHandshake,
      href: "/admin/donations",
    },
  ];

  const recentDonations = donations.slice(0, 4);

  return (
    <div>
      <AdminPageHeader
        title="Dashboard"
        description="Live data from Supabase — content, media and donations."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="surface-card group p-5 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-elevated)]"
          >
            <div className="flex items-start justify-between">
              <s.icon className="h-5 w-5 text-primary" />
              <ArrowUpRight className="h-4 w-4 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
            </div>
            <p className="mt-4 font-display text-3xl font-semibold">{s.value}</p>
            <p className="mt-1 text-sm font-semibold">{s.label}</p>
            <p className="mt-0.5 text-xs text-muted-foreground">{s.hint}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-5">
        <section className="surface-card p-5 lg:col-span-3">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-display text-lg font-semibold">Recent donations</h2>
            <Link href="/admin/donations" className="text-sm font-semibold text-primary hover:underline">
              View all
            </Link>
          </div>
          {recentDonations.length === 0 ? (
            <p className="text-sm text-muted-foreground">No donations recorded yet.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[480px] text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                    <th className="pb-3 font-semibold">Donor</th>
                    <th className="pb-3 font-semibold">Amount</th>
                    <th className="pb-3 font-semibold">Purpose</th>
                    <th className="pb-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentDonations.map((d) => (
                    <tr key={d.id} className="border-b border-border/70 last:border-0">
                      <td className="py-3">
                        <p className="font-medium">{d.donorName}</p>
                        <p className="text-xs text-muted-foreground">{d.date}</p>
                      </td>
                      <td className="py-3 font-semibold">₹{d.amount.toLocaleString("en-IN")}</td>
                      <td className="py-3 text-muted-foreground">{d.purpose}</td>
                      <td className="py-3">
                        <StatusBadge status={d.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        <section className="surface-card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-primary" />
            <h2 className="font-display text-lg font-semibold">Quick actions</h2>
          </div>
          <div className="space-y-2">
            {[
              { href: "/admin/initiatives", label: "Add initiative", desc: "New programme or update" },
              { href: "/admin/stories", label: "Publish a story", desc: "Impact highlight for the site" },
              { href: "/admin/gallery", label: "Upload photos", desc: "Add gallery images" },
              { href: "/admin/donations", label: "Review donations", desc: "Confirm pending transfers" },
            ].map((a) => (
              <Link
                key={a.href}
                href={a.href}
                className="block rounded-2xl border border-border px-4 py-3 transition hover:bg-secondary"
              >
                <p className="text-sm font-semibold">{a.label}</p>
                <p className="text-xs text-muted-foreground">{a.desc}</p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
