export const DAILY_FOOD_AMOUNT = 1000;
export const DAILY_FOOD_PURPOSE = "Daily community meals";

export type DailyFoodSponsor = {
  id: string;
  name: string;
  amount: number;
  note?: string;
  sponsoredAt: string;
  status: "received" | "pending";
};

export type DailyFoodActionResult<T = void> =
  | { ok: true; data: T }
  | { ok: false; error: string };
