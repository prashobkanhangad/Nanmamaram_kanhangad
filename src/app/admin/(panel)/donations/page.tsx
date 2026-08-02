import { DonationsManager } from "@/components/admin/DonationsManager";
import { listDonationsAdmin } from "@/app/actions/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SetupNotice } from "@/components/admin/SetupNotice";

export default async function AdminDonationsPage() {
  if (!isSupabaseConfigured()) return <SetupNotice />;
  const items = await listDonationsAdmin().catch(() => [] as Awaited<ReturnType<typeof listDonationsAdmin>>);
  return <DonationsManager initialItems={items} />;
}
