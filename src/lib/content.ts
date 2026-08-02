import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { assets } from "@/lib/assets";
import {
  mapGallery,
  mapInitiative,
  mapStory,
  type GalleryRecord,
  type GalleryRow,
  type InitiativeRecord,
  type InitiativeRow,
  type StoryRecord,
  type StoryRow,
} from "@/lib/types/content";
import {
  mockGallery,
  mockInitiatives,
  mockStories,
} from "@/lib/admin-data";

export async function getPublishedInitiatives(): Promise<InitiativeRecord[]> {
  if (!isSupabaseConfigured()) return mockInitiatives.filter((i) => i.status === "published");
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("initiatives")
      .select("*")
      .eq("status", "published")
      .order("updated_at", { ascending: false });
    if (error || !data?.length) {
      return mockInitiatives.filter((i) => i.status === "published");
    }
    return (data as InitiativeRow[]).map(mapInitiative);
  } catch {
    return mockInitiatives.filter((i) => i.status === "published");
  }
}

export async function getPublishedStories(): Promise<StoryRecord[]> {
  if (!isSupabaseConfigured()) return mockStories.filter((s) => s.status === "published");
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("stories")
      .select("*")
      .eq("status", "published")
      .order("featured", { ascending: false })
      .order("updated_at", { ascending: false });
    if (error || !data?.length) {
      return mockStories.filter((s) => s.status === "published");
    }
    return (data as StoryRow[]).map(mapStory);
  } catch {
    return mockStories.filter((s) => s.status === "published");
  }
}

export async function getPublishedGallery(): Promise<GalleryRecord[]> {
  if (!isSupabaseConfigured()) return mockGallery.filter((g) => g.status === "published");
  try {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("gallery_items")
      .select("*")
      .eq("status", "published")
      .order("uploaded_at", { ascending: false });
    if (error || !data?.length) {
      return mockGallery.filter((g) => g.status === "published");
    }
    return (data as GalleryRow[]).map(mapGallery);
  } catch {
    return mockGallery.filter((g) => g.status === "published");
  }
}

export async function getHomeFeatured() {
  const [initiatives, stories] = await Promise.all([
    getPublishedInitiatives(),
    getPublishedStories(),
  ]);

  return {
    initiatives: initiatives.slice(0, 4).map((i) => ({
      title: i.title,
      desc: i.highlight || i.description,
      img: i.image || assets.initiativeFood,
    })),
    stories: stories.slice(0, 3).map((s) => ({
      img: s.image || assets.story1,
      name: s.title,
      quote: s.excerpt,
    })),
  };
}
