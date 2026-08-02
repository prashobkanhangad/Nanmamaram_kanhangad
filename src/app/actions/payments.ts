"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import {
  createRazorpayClient,
  getRazorpayKeyId,
  isRazorpayConfigured,
  rupeesToPaise,
  verifyRazorpaySignature,
} from "@/lib/razorpay";
import { DAILY_FOOD_AMOUNT, DAILY_FOOD_PURPOSE } from "@/lib/daily-food";
import type { DonationType } from "@/lib/types/content";

export type PaymentActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string };

export type PaymentOrder = {
  keyId: string;
  orderId: string;
  amountPaise: number;
  currency: string;
  amountRupees: number;
};

export async function createDonationOrderAction(input: {
  amountRupees: number;
  donorName: string;
  email?: string;
  phone?: string;
  purpose: string;
  type: DonationType;
  donatedAt?: string;
  note?: string;
}): Promise<PaymentActionResult<PaymentOrder>> {
  try {
    if (!isRazorpayConfigured()) {
      return {
        ok: false,
        error:
          "Razorpay is not configured. Add NEXT_PUBLIC_RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to .env.local.",
      };
    }
    if (!isSupabaseConfigured()) {
      return { ok: false, error: "Supabase is not configured." };
    }

    const donorName = input.donorName.trim();
    const amountRupees = Number(input.amountRupees);
    if (!donorName) return { ok: false, error: "Donor name is required." };
    if (!Number.isFinite(amountRupees) || amountRupees < 1) {
      return { ok: false, error: "Enter a valid amount (minimum ₹1)." };
    }

    if (input.type === "meal-sponsor") {
      const donatedAt = (input.donatedAt || "").trim();
      if (!/^\d{4}-\d{2}-\d{2}$/.test(donatedAt)) {
        return { ok: false, error: "Choose a valid sponsorship date." };
      }
      const supabase = await createClient();
      const { data: taken, error: takenError } = await supabase.rpc(
        "is_daily_food_day_taken",
        { p_day: donatedAt },
      );
      if (takenError) return { ok: false, error: takenError.message };
      if (taken) return { ok: false, error: "This day is already sponsored." };
    }

    const amountPaise = rupeesToPaise(amountRupees);
    const razorpay = createRazorpayClient();
    const order = await razorpay.orders.create({
      amount: amountPaise,
      currency: "INR",
      receipt: `nm_${Date.now()}`.slice(0, 40),
      notes: {
        donorName,
        email: input.email?.trim() || "",
        phone: input.phone?.trim() || "",
        purpose: input.purpose,
        type: input.type,
        donatedAt: input.donatedAt || "",
        note: input.note?.trim() || "",
      },
    });

    return {
      ok: true,
      data: {
        keyId: getRazorpayKeyId(),
        orderId: order.id,
        amountPaise,
        currency: "INR",
        amountRupees,
      },
    };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Could not create payment order.",
    };
  }
}

export async function verifyDonationPaymentAction(input: {
  razorpayOrderId: string;
  razorpayPaymentId: string;
  razorpaySignature: string;
  donorName: string;
  email?: string;
  phone?: string;
  amountRupees: number;
  purpose: string;
  type: DonationType;
  donatedAt?: string;
  note?: string;
}): Promise<
  PaymentActionResult<{
    donationId: string;
    status: "received";
    sponsoredAt?: string;
  }>
> {
  try {
    if (!isRazorpayConfigured()) {
      return { ok: false, error: "Razorpay is not configured." };
    }
    if (!isSupabaseConfigured()) {
      return { ok: false, error: "Supabase is not configured." };
    }

    const valid = verifyRazorpaySignature({
      orderId: input.razorpayOrderId,
      paymentId: input.razorpayPaymentId,
      signature: input.razorpaySignature,
    });
    if (!valid) {
      return { ok: false, error: "Payment verification failed. Contact support if money was deducted." };
    }

    const donorName = input.donorName.trim();
    if (!donorName) return { ok: false, error: "Donor name is required." };

    const donatedAt =
      input.type === "meal-sponsor" && input.donatedAt
        ? input.donatedAt
        : new Date().toISOString().slice(0, 10);

    if (input.type === "meal-sponsor") {
      const supabaseCheck = await createClient();
      const { data: taken, error: takenError } = await supabaseCheck.rpc(
        "is_daily_food_day_taken",
        { p_day: donatedAt },
      );
      if (takenError) return { ok: false, error: takenError.message };
      if (taken) {
        return {
          ok: false,
          error:
            "This day was just sponsored by someone else. Your payment succeeded — contact Nanmamaram for help assigning another day.",
        };
      }
    }

    const paymentNote = [
      input.note?.trim(),
      `Paid via Razorpay · ${input.razorpayPaymentId}`,
    ]
      .filter(Boolean)
      .join(" · ");

    const supabase = await createClient();
    const { error } = await supabase.from("donations").insert({
      donor_name: donorName,
      email: input.email?.trim() || "",
      phone: input.phone?.trim() || "",
      amount: input.amountRupees,
      type: input.type,
      purpose:
        input.purpose.trim() ||
        (input.type === "meal-sponsor" ? DAILY_FOOD_PURPOSE : "General fund"),
      note: paymentNote,
      status: "received",
      donated_at: donatedAt,
    });

    if (error) return { ok: false, error: error.message };

    revalidatePaths();
    return {
      ok: true,
      data: {
        donationId: input.razorpayPaymentId,
        status: "received",
        sponsoredAt: donatedAt,
      },
    };
  } catch (e) {
    return {
      ok: false,
      error: e instanceof Error ? e.message : "Could not verify payment.",
    };
  }
}

function revalidatePaths() {
  revalidatePath("/");
  revalidatePath("/donate");
  revalidatePath("/admin/donations");
}

export async function createDailyFoodOrderAction(input: {
  donorName: string;
  email?: string;
  phone?: string;
  note?: string;
  donatedAt: string;
}): Promise<PaymentActionResult<PaymentOrder>> {
  return createDonationOrderAction({
    amountRupees: DAILY_FOOD_AMOUNT,
    donorName: input.donorName,
    email: input.email,
    phone: input.phone,
    note: input.note,
    donatedAt: input.donatedAt,
    purpose: DAILY_FOOD_PURPOSE,
    type: "meal-sponsor",
  });
}
