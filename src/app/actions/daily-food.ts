"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import {
  DAILY_FOOD_AMOUNT,
  DAILY_FOOD_PURPOSE,
  type DailyFoodActionResult,
  type DailyFoodSponsor,
} from "@/lib/daily-food";

type SponsorRow = {
  id: string;
  donor_name: string;
  amount: number | string;
  donated_at: string;
  note: string | null;
  status: "received" | "pending";
};

export async function listDailyFoodSponsorsAction(): Promise<
  DailyFoodActionResult<DailyFoodSponsor[]>
> {
  try {
    if (!isSupabaseConfigured()) {
      return { ok: false, error: "Supabase is not configured." };
    }
    const supabase = await createClient();
    const { data, error } = await supabase.rpc("get_daily_food_sponsors");
    if (error) {
      return { ok: false, error: error.message };
    }

    const sponsors = ((data || []) as SponsorRow[]).map((row) => ({
      id: row.id,
      name: row.donor_name,
      amount: Number(row.amount),
      note: row.note || undefined,
      sponsoredAt: row.donated_at,
      status: row.status,
    }));

    return { ok: true, data: sponsors };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Could not load calendar.",
    };
  }
}

export async function sponsorDailyFoodAction(input: {
  donorName: string;
  email?: string;
  phone?: string;
  note?: string;
  donatedAt: string;
}): Promise<DailyFoodActionResult<DailyFoodSponsor>> {
  try {
    if (!isSupabaseConfigured()) {
      return { ok: false, error: "Supabase is not configured." };
    }

    const donorName = input.donorName.trim();
    const donatedAt = input.donatedAt.trim();
    if (!donorName) return { ok: false, error: "Donor name is required." };
    if (!/^\d{4}-\d{2}-\d{2}$/.test(donatedAt)) {
      return { ok: false, error: "Choose a valid date." };
    }

    const supabase = await createClient();

    const { data: taken, error: takenError } = await supabase.rpc(
      "is_daily_food_day_taken",
      { p_day: donatedAt },
    );
    if (takenError) return { ok: false, error: takenError.message };
    if (taken) {
      return { ok: false, error: "This day is already sponsored." };
    }

    const { error } = await supabase.from("donations").insert({
      donor_name: donorName,
      email: input.email?.trim() || "",
      phone: input.phone?.trim() || "",
      amount: DAILY_FOOD_AMOUNT,
      type: "meal-sponsor",
      purpose: DAILY_FOOD_PURPOSE,
      note: input.note?.trim() || "",
      status: "pending",
      donated_at: donatedAt,
    });

    if (error) return { ok: false, error: error.message };

    revalidatePath("/");
    revalidatePath("/donate");
    revalidatePath("/admin/donations");

    return {
      ok: true,
      data: {
        id: `local-${donatedAt}`,
        name: donorName,
        amount: DAILY_FOOD_AMOUNT,
        note: input.note?.trim() || undefined,
        sponsoredAt: donatedAt,
        status: "pending",
      },
    };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Could not save sponsorship.",
    };
  }
}
