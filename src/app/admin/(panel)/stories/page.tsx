import { StoriesManager } from "@/components/admin/StoriesManager";
import { listStoriesAdmin } from "@/app/actions/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SetupNotice } from "@/components/admin/SetupNotice";

export default async function AdminStoriesPage() {
  if (!isSupabaseConfigured()) return <SetupNotice />;
  const items = await listStoriesAdmin().catch(() => [] as Awaited<ReturnType<typeof listStoriesAdmin>>);
  return <StoriesManager initialItems={items} />;
}
