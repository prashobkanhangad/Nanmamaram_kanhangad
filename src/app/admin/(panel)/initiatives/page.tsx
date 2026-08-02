import { InitiativesManager } from "@/components/admin/InitiativesManager";
import { listInitiativesAdmin } from "@/app/actions/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SetupNotice } from "@/components/admin/SetupNotice";

export default async function AdminInitiativesPage() {
  if (!isSupabaseConfigured()) return <SetupNotice />;
  const items = await listInitiativesAdmin().catch(() => [] as Awaited<ReturnType<typeof listInitiativesAdmin>>);
  return <InitiativesManager initialItems={items} />;
}
