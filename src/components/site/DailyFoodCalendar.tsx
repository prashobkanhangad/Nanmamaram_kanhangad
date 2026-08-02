"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { Calendar, ChevronLeft, ChevronRight, HeartHandshake, Utensils, User, X } from "lucide-react";
import {
  listDailyFoodSponsorsAction,
} from "@/app/actions/daily-food";
import {
  createDailyFoodOrderAction,
  verifyDonationPaymentAction,
} from "@/app/actions/payments";
import { DAILY_FOOD_AMOUNT, type DailyFoodSponsor } from "@/lib/daily-food";
import { openRazorpayCheckout } from "@/lib/razorpay-checkout";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

type DayDonors = Record<string, DailyFoodSponsor>;
type ModalMode = "view" | "add" | "empty";

function dateKey(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function parseDateKey(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(y, m - 1, d);
}

function isSameDay(a: Date, b: Date) {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function formatDateLabel(key: string) {
  return parseDateKey(key).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function toDayMap(sponsors: DailyFoodSponsor[]): DayDonors {
  const map: DayDonors = {};
  for (const sponsor of sponsors) {
    // First sponsor for a day wins (one donor per day)
    if (!map[sponsor.sponsoredAt]) {
      map[sponsor.sponsoredAt] = sponsor;
    }
  }
  return map;
}

const emptyForm = () => ({
  name: "",
  phone: "",
  email: "",
  note: "",
});

export function DailyFoodCalendar({ matchHeight }: { matchHeight?: number }) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [viewDate, setViewDate] = useState(() => new Date(today.getFullYear(), today.getMonth(), 1));
  const [donors, setDonors] = useState<DayDonors>({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [modalMode, setModalMode] = useState<ModalMode | null>(null);
  const [form, setForm] = useState(emptyForm);
  const [pending, startTransition] = useTransition();

  const reload = () => {
    startTransition(async () => {
      setLoading(true);
      const result = await listDailyFoodSponsorsAction();
      setLoading(false);
      if (!result.ok) {
        setLoadError(result.error);
        setDonors({});
        return;
      }
      setLoadError(null);
      setDonors(toDayMap(result.data));
    });
  };

  useEffect(() => {
    reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const viewYear = viewDate.getFullYear();
  const viewMonth = viewDate.getMonth();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();

  const selectedKey = selectedDay ? dateKey(viewYear, viewMonth, selectedDay) : null;
  const selectedDonor = selectedKey ? donors[selectedKey] : undefined;
  const selectedDateLabel = selectedKey ? formatDateLabel(selectedKey) : "";

  const closeModal = () => {
    setSelectedDay(null);
    setModalMode(null);
    setForm(emptyForm());
    setFormError(null);
  };

  const handleDayClick = (day: number) => {
    const key = dateKey(viewYear, viewMonth, day);
    const cellDate = parseDateKey(key);
    const donor = donors[key];

    setSelectedDay(day);
    setFormError(null);

    if (donor) {
      setModalMode("view");
      return;
    }

    if (cellDate >= today) {
      setModalMode("add");
      setForm(emptyForm());
      return;
    }

    setModalMode("empty");
  };

  const confirmDonor = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDay || !form.name.trim()) return;

    const key = dateKey(viewYear, viewMonth, selectedDay);
    startTransition(async () => {
      setFormError(null);
      const orderResult = await createDailyFoodOrderAction({
        donorName: form.name,
        phone: form.phone,
        email: form.email,
        note: form.note,
        donatedAt: key,
      });
      if (!orderResult.ok) {
        setFormError(orderResult.error);
        return;
      }

      try {
        await openRazorpayCheckout({
          key: orderResult.data.keyId,
          amount: orderResult.data.amountPaise,
          currency: orderResult.data.currency,
          name: "Nanmamaram Kanhangad",
          description: `Daily meal sponsorship · ${key}`,
          order_id: orderResult.data.orderId,
          prefill: {
            name: form.name.trim(),
            email: form.email.trim() || undefined,
            contact: form.phone.trim() || undefined,
          },
          notes: {
            type: "meal-sponsor",
            donatedAt: key,
          },
          theme: { color: "#2f7a55" },
          handler: (response) => {
            startTransition(async () => {
              const verified = await verifyDonationPaymentAction({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                donorName: form.name,
                email: form.email,
                phone: form.phone,
                note: form.note,
                amountRupees: DAILY_FOOD_AMOUNT,
                purpose: "Daily community meals",
                type: "meal-sponsor",
                donatedAt: key,
              });
              if (!verified.ok) {
                setFormError(verified.error);
                return;
              }
              setDonors((prev) => ({
                ...prev,
                [key]: {
                  id: verified.data.donationId,
                  name: form.name.trim(),
                  amount: DAILY_FOOD_AMOUNT,
                  note: form.note.trim() || undefined,
                  sponsoredAt: key,
                  status: "received",
                },
              }));
              closeModal();
            });
          },
          modal: {
            ondismiss: () => {
              setFormError("Payment cancelled. You can try again when ready.");
            },
          },
        });
      } catch (err) {
        setFormError(err instanceof Error ? err.message : "Could not open Razorpay.");
      }
    });
  };

  const goToMonth = (offset: number) => {
    setViewDate(new Date(viewYear, viewMonth + offset, 1));
    closeModal();
  };

  return (
    <>
      <div
        className="surface-card box-border flex min-h-0 flex-col overflow-hidden p-6 md:p-8"
        style={
          matchHeight
            ? { height: matchHeight, maxHeight: matchHeight }
            : undefined
        }
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold uppercase tracking-widest text-primary">
              <Utensils className="h-3 w-3" />
              Daily food
            </p>
            <h2 className="mt-2 font-display text-xl font-semibold">Food donation calendar</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground sm:text-sm">
              One donor per day · ₹{DAILY_FOOD_AMOUNT.toLocaleString("en-IN")} per day · pay securely with Razorpay
            </p>
          </div>
        </div>

        {loadError && (
          <p className="mt-3 rounded-xl bg-destructive/10 px-3 py-2 text-xs text-destructive">
            {loadError.includes("get_daily_food_sponsors")
              ? "Run supabase/daily-food.sql in the Supabase SQL Editor, then refresh."
              : loadError}
          </p>
        )}

        <div className="mt-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => goToMonth(-1)}
            aria-label="Previous month"
            className="grid h-9 w-9 place-items-center rounded-full border border-border transition hover:bg-secondary"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <p className="font-display text-base font-semibold">
            {MONTHS[viewMonth]} {viewYear}
          </p>
          <button
            type="button"
            onClick={() => goToMonth(1)}
            aria-label="Next month"
            className="grid h-9 w-9 place-items-center rounded-full border border-border transition hover:bg-secondary"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-7 gap-0.5 text-center text-[10px] font-semibold uppercase tracking-wide text-muted-foreground sm:gap-1 sm:text-xs">
          {WEEKDAYS.map((d) => (
            <div key={d} className="py-1">
              {d}
            </div>
          ))}
        </div>

        <div className="mt-2 grid min-h-0 flex-1 auto-rows-fr grid-cols-7 gap-0.5 sm:gap-1">
          {loading && Object.keys(donors).length === 0 ? (
            <div className="col-span-7 grid place-items-center text-sm text-muted-foreground">
              Loading calendar…
            </div>
          ) : (
            <>
              {Array.from({ length: firstWeekday }).map((_, i) => (
                <div key={`empty-${i}`} />
              ))}
              {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => {
                const key = dateKey(viewYear, viewMonth, day);
                const cellDate = parseDateKey(key);
                const donor = donors[key];
                const isPast = cellDate < today;
                const isToday = isSameDay(cellDate, today);
                const isAvailable = !donor && !isPast;
                const isClickable = !!donor || isAvailable || isPast;

                return (
                  <button
                    key={day}
                    type="button"
                    disabled={!isClickable}
                    onClick={() => handleDayClick(day)}
                    className={`flex h-full min-h-0 flex-col items-center justify-center rounded-lg border px-0.5 py-0.5 text-left transition ${
                      donor
                        ? "cursor-pointer border-primary/30 bg-primary/10 hover:border-primary hover:bg-primary/15"
                        : isAvailable
                          ? "cursor-pointer border-border bg-background hover:border-primary hover:bg-secondary/60"
                          : isPast
                            ? "cursor-pointer border-transparent bg-muted/40 opacity-70 hover:bg-muted/60"
                            : "cursor-default border-transparent bg-muted/40 opacity-60"
                    } ${isToday ? "ring-2 ring-inset ring-primary/40" : ""}`}
                  >
                    <span className={`text-xs font-semibold sm:text-sm ${isToday ? "text-primary" : ""}`}>
                      {day}
                    </span>
                    {donor ? (
                      <span className="mt-0.5 line-clamp-2 w-full text-center text-[9px] font-medium leading-tight text-primary sm:text-[10px]">
                        {donor.name}
                      </span>
                    ) : isAvailable ? (
                      <span className="mt-0.5 text-[9px] font-medium text-muted-foreground sm:text-[10px]">
                        Open
                      </span>
                    ) : (
                      <span className="mt-0.5 text-[9px] text-muted-foreground sm:text-[10px]">—</span>
                    )}
                  </button>
                );
              })}
            </>
          )}
        </div>

        <div className="mt-auto flex flex-wrap gap-3 pt-3 text-[10px] text-muted-foreground sm:text-xs">
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm border border-primary/30 bg-primary/10" />
            Sponsored
          </span>
          <span className="inline-flex items-center gap-2">
            <span className="h-3 w-3 rounded-sm border border-border bg-background" />
            Available
          </span>
        </div>
      </div>

      {selectedDay && modalMode && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-foreground/50 p-4 animate-fade-in"
          onClick={closeModal}
          role="dialog"
          aria-modal="true"
          aria-labelledby="day-modal-title"
        >
          <div
            className="surface-card max-h-[90vh] w-full max-w-md overflow-y-auto p-6 md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                  {modalMode === "view"
                    ? "Donor details"
                    : modalMode === "add"
                      ? "Sponsor a day"
                      : "No sponsor"}
                </p>
                <h3 id="day-modal-title" className="mt-2 font-display text-xl font-semibold">
                  {modalMode === "view" ? selectedDonor?.name : "Daily food donation"}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{selectedDateLabel}</p>
              </div>
              <button
                type="button"
                aria-label="Close"
                onClick={closeModal}
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-border hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {modalMode === "view" && selectedDonor && (
              <div className="mt-6 space-y-4">
                <div className="rounded-2xl bg-primary/10 p-4 text-center">
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">
                    Amount sponsored
                  </p>
                  <p className="mt-1 font-display text-3xl font-semibold text-primary">
                    ₹{selectedDonor.amount.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Daily community meals
                    {selectedDonor.status === "pending" ? " · pending confirmation" : ""}
                  </p>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-start gap-3 rounded-xl bg-secondary/50 p-3">
                    <User className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Donor</p>
                      <p className="text-sm font-semibold">{selectedDonor.name}</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 rounded-xl bg-secondary/50 p-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Sponsored date</p>
                      <p className="text-sm font-semibold">
                        {formatDateLabel(selectedDonor.sponsoredAt)}
                      </p>
                    </div>
                  </li>
                  {selectedDonor.note && (
                    <li className="rounded-xl bg-secondary/50 p-3">
                      <p className="text-xs text-muted-foreground">Message</p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/90">
                        {selectedDonor.note}
                      </p>
                    </li>
                  )}
                </ul>

                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                >
                  Close
                </button>
              </div>
            )}

            {modalMode === "empty" && (
              <div className="mt-6 space-y-4 text-center">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-muted">
                  <Utensils className="h-6 w-6 text-muted-foreground" />
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  No donor sponsored meals on this day. Future dates can still be claimed.
                </p>
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full rounded-full border border-border px-4 py-3 text-sm font-semibold hover:bg-secondary"
                >
                  Close
                </button>
              </div>
            )}

            {modalMode === "add" && (
              <form onSubmit={confirmDonor} className="mt-6 space-y-3">
                {formError && (
                  <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">
                    {formError}
                  </p>
                )}
                <label className="block text-sm font-medium">
                  Donor name *
                  <input
                    required
                    autoFocus
                    value={form.name}
                    onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                    placeholder="Your name or organisation"
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Phone (private)
                  <input
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="WhatsApp number"
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Email (private)
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                    placeholder="hello@email.com"
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Message (optional)
                  <textarea
                    rows={2}
                    value={form.note}
                    onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
                    placeholder="Dedications or notes"
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <p className="text-xs text-muted-foreground">
                  ₹{DAILY_FOOD_AMOUNT.toLocaleString("en-IN")} · one donor per day · Razorpay checkout
                </p>
                <div className="flex gap-3 pt-1">
                  <button
                    type="button"
                    onClick={closeModal}
                    className="flex-1 rounded-full border border-border px-4 py-3 text-sm font-semibold hover:bg-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={pending}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
                  >
                    <HeartHandshake className="h-4 w-4" />
                    {pending ? "Opening…" : "Pay & sponsor"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
