import { GalleryManager } from "@/components/admin/GalleryManager";
import { listGalleryAdmin } from "@/app/actions/admin";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { SetupNotice } from "@/components/admin/SetupNotice";

export default async function AdminGalleryPage() {
  if (!isSupabaseConfigured()) return <SetupNotice />;
  const items = await listGalleryAdmin().catch(() => [] as Awaited<ReturnType<typeof listGalleryAdmin>>);
  return <GalleryManager initialItems={items} />;
}
