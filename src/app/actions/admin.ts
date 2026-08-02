"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import {
  mapDonation,
  mapGallery,
  mapInitiative,
  mapStory,
  type DonationRecord,
  type DonationRow,
  type DonationStatus,
  type DonationType,
  type GalleryRecord,
  type GalleryRow,
  type InitiativeRecord,
  type InitiativeRow,
  type PublishStatus,
  type StoryRecord,
  type StoryRow,
} from "@/lib/types/content";

export type ActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string };

async function requireUser() {
  if (!isSupabaseConfigured()) {
    throw new Error("Supabase is not configured. Add credentials to .env.local.");
  }
  const supabase = await createClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user) {
    throw new Error("Unauthorized");
  }
  return supabase;
}

function revalidateContent() {
  revalidatePath("/");
  revalidatePath("/initiatives");
  revalidatePath("/stories");
  revalidatePath("/gallery");
  revalidatePath("/donate");
  revalidatePath("/admin");
  revalidatePath("/admin/initiatives");
  revalidatePath("/admin/stories");
  revalidatePath("/admin/gallery");
  revalidatePath("/admin/donations");
}

export async function signInAction(formData: FormData): Promise<ActionResult> {
  if (!isSupabaseConfigured()) {
    return {
      ok: false,
      error: "Supabase is not configured. Copy .env.local.example to .env.local and add your keys.",
    };
  }

  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");
  const next = String(formData.get("next") || "/admin");

  if (!email || !password) {
    return { ok: false, error: "Email and password are required." };
  }

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    return { ok: false, error: error.message };
  }

  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function signOutAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}

export async function uploadMediaAction(formData: FormData): Promise<ActionResult<{ url: string }>> {
  try {
    const supabase = await requireUser();
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) {
      return { ok: false, error: "Choose an image file to upload." };
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
    const path = `${Date.now()}-${crypto.randomUUID()}.${ext}`;
    const buffer = Buffer.from(await file.arrayBuffer());

    const { error } = await supabase.storage.from("media").upload(path, buffer, {
      contentType: file.type || "image/jpeg",
      upsert: false,
    });

    if (error) {
      return { ok: false, error: error.message };
    }

    const { data } = supabase.storage.from("media").getPublicUrl(path);
    return { ok: true, data: { url: data.publicUrl } };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Upload failed." };
  }
}

/* ---------------- Initiatives ---------------- */

export async function listInitiativesAdmin(): Promise<InitiativeRecord[]> {
  const supabase = await requireUser();
  const { data, error } = await supabase
    .from("initiatives")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data as InitiativeRow[]).map(mapInitiative);
}

export async function saveInitiativeAction(input: {
  id?: string;
  title: string;
  highlight: string;
  description: string;
  stat: string;
  status: PublishStatus;
  image: string;
}): Promise<ActionResult<InitiativeRecord>> {
  try {
    const supabase = await requireUser();
    const payload = {
      title: input.title.trim(),
      highlight: input.highlight.trim(),
      description: input.description.trim(),
      stat: input.stat.trim(),
      status: input.status,
      image_url: input.image.trim(),
    };
    if (!payload.title) return { ok: false, error: "Title is required." };

    if (input.id) {
      const { data, error } = await supabase
        .from("initiatives")
        .update(payload)
        .eq("id", input.id)
        .select("*")
        .single();
      if (error) return { ok: false, error: error.message };
      revalidateContent();
      return { ok: true, data: mapInitiative(data as InitiativeRow) };
    }

    const { data, error } = await supabase.from("initiatives").insert(payload).select("*").single();
    if (error) return { ok: false, error: error.message };
    revalidateContent();
    return { ok: true, data: mapInitiative(data as InitiativeRow) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Save failed." };
  }
}

export async function deleteInitiativeAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await requireUser();
    const { error } = await supabase.from("initiatives").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidateContent();
    return { ok: true, data: undefined };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Delete failed." };
  }
}

/* ---------------- Stories ---------------- */

export async function listStoriesAdmin(): Promise<StoryRecord[]> {
  const supabase = await requireUser();
  const { data, error } = await supabase
    .from("stories")
    .select("*")
    .order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data as StoryRow[]).map(mapStory);
}

export async function saveStoryAction(input: {
  id?: string;
  title: string;
  excerpt: string;
  program: string;
  place: string;
  date: string;
  status: PublishStatus;
  featured: boolean;
  image: string;
}): Promise<ActionResult<StoryRecord>> {
  try {
    const supabase = await requireUser();
    const payload = {
      title: input.title.trim(),
      excerpt: input.excerpt.trim(),
      program: input.program.trim(),
      place: input.place.trim(),
      date_label: input.date.trim(),
      status: input.status,
      featured: input.featured,
      image_url: input.image.trim(),
    };
    if (!payload.title) return { ok: false, error: "Title is required." };

    if (input.id) {
      const { data, error } = await supabase
        .from("stories")
        .update(payload)
        .eq("id", input.id)
        .select("*")
        .single();
      if (error) return { ok: false, error: error.message };
      revalidateContent();
      return { ok: true, data: mapStory(data as StoryRow) };
    }

    const { data, error } = await supabase.from("stories").insert(payload).select("*").single();
    if (error) return { ok: false, error: error.message };
    revalidateContent();
    return { ok: true, data: mapStory(data as StoryRow) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Save failed." };
  }
}

export async function deleteStoryAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await requireUser();
    const { error } = await supabase.from("stories").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidateContent();
    return { ok: true, data: undefined };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Delete failed." };
  }
}

/* ---------------- Gallery ---------------- */

export async function listGalleryAdmin(): Promise<GalleryRecord[]> {
  const supabase = await requireUser();
  const { data, error } = await supabase
    .from("gallery_items")
    .select("*")
    .order("uploaded_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data as GalleryRow[]).map(mapGallery);
}

export async function saveGalleryAction(input: {
  id?: string;
  alt: string;
  category: string;
  status: PublishStatus;
  image: string;
}): Promise<ActionResult<GalleryRecord>> {
  try {
    const supabase = await requireUser();
    const payload = {
      alt: input.alt.trim(),
      category: input.category.trim() || "General",
      status: input.status,
      image_url: input.image.trim(),
      uploaded_at: new Date().toISOString().slice(0, 10),
    };
    if (!payload.alt) return { ok: false, error: "Caption is required." };
    if (!payload.image_url) return { ok: false, error: "Image is required." };

    if (input.id) {
      const { data, error } = await supabase
        .from("gallery_items")
        .update({
          alt: payload.alt,
          category: payload.category,
          status: payload.status,
          image_url: payload.image_url,
        })
        .eq("id", input.id)
        .select("*")
        .single();
      if (error) return { ok: false, error: error.message };
      revalidateContent();
      return { ok: true, data: mapGallery(data as GalleryRow) };
    }

    const { data, error } = await supabase
      .from("gallery_items")
      .insert(payload)
      .select("*")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidateContent();
    return { ok: true, data: mapGallery(data as GalleryRow) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Save failed." };
  }
}

export async function deleteGalleryAction(id: string): Promise<ActionResult> {
  try {
    const supabase = await requireUser();
    const { error } = await supabase.from("gallery_items").delete().eq("id", id);
    if (error) return { ok: false, error: error.message };
    revalidateContent();
    return { ok: true, data: undefined };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Delete failed." };
  }
}

/* ---------------- Donations ---------------- */

export async function listDonationsAdmin(): Promise<DonationRecord[]> {
  const supabase = await requireUser();
  const { data, error } = await supabase
    .from("donations")
    .select("*")
    .order("donated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data as DonationRow[]).map(mapDonation);
}

export async function updateDonationStatusAction(
  id: string,
  status: DonationStatus,
): Promise<ActionResult<DonationRecord>> {
  try {
    const supabase = await requireUser();
    const { data, error } = await supabase
      .from("donations")
      .update({ status })
      .eq("id", id)
      .select("*")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidateContent();
    return { ok: true, data: mapDonation(data as DonationRow) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Update failed." };
  }
}

export async function createDonationAction(input: {
  donorName: string;
  email: string;
  phone: string;
  amount: number;
  type: DonationType;
  purpose: string;
  note?: string;
}): Promise<ActionResult<DonationRecord>> {
  try {
    if (!isSupabaseConfigured()) {
      return { ok: false, error: "Supabase is not configured." };
    }
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("donations")
      .insert({
        donor_name: input.donorName.trim(),
        email: input.email.trim(),
        phone: input.phone.trim(),
        amount: input.amount,
        type: input.type,
        purpose: input.purpose.trim() || "General fund",
        note: input.note?.trim() || "",
        status: "pending",
        donated_at: new Date().toISOString().slice(0, 10),
      })
      .select("*")
      .single();
    if (error) return { ok: false, error: error.message };
    revalidatePath("/admin/donations");
    return { ok: true, data: mapDonation(data as DonationRow) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not record donation." };
  }
}

export async function createAdminDonationAction(input: {
  donorName: string;
  email?: string;
  phone?: string;
  amount: number;
  type: DonationType;
  purpose: string;
  note?: string;
  status?: DonationStatus;
  donatedAt?: string;
}): Promise<ActionResult<DonationRecord>> {
  try {
    const supabase = await requireUser();
    const donorName = input.donorName.trim();
    if (!donorName) return { ok: false, error: "Donor name is required." };
    if (!input.amount || input.amount <= 0) {
      return { ok: false, error: "Enter a valid amount." };
    }

    const donatedAt =
      input.donatedAt && /^\d{4}-\d{2}-\d{2}$/.test(input.donatedAt)
        ? input.donatedAt
        : new Date().toISOString().slice(0, 10);

    const { data, error } = await supabase
      .from("donations")
      .insert({
        donor_name: donorName,
        email: input.email?.trim() || "",
        phone: input.phone?.trim() || "",
        amount: input.amount,
        type: input.type,
        purpose: input.purpose.trim() || "Daily community meals",
        note: input.note?.trim() || "",
        status: input.status ?? "received",
        donated_at: donatedAt,
      })
      .select("*")
      .single();

    if (error) return { ok: false, error: error.message };
    revalidateContent();
    return { ok: true, data: mapDonation(data as DonationRow) };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Could not record donation." };
  }
}
