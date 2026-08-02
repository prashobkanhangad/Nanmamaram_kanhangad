"use client";

import { useMemo, useState, useTransition } from "react";
import { CheckCircle2, Filter, Plus, Search, Utensils } from "lucide-react";
import {
  createAdminDonationAction,
  updateDonationStatusAction,
} from "@/app/actions/admin";
import type { DonationRecord, DonationStatus } from "@/lib/types/content";
import {
  AdminModal,
  AdminPageHeader,
  EmptyState,
  Field,
  StatusBadge,
  inputClass,
  textareaClass,
} from "@/components/admin/AdminUI";

const DAILY_FOOD_AMOUNT = 1000;

type StatusFilter = "all" | DonationStatus;

const emptyDailyFoodForm = {
  donorName: "",
  phone: "",
  email: "",
  amount: String(DAILY_FOOD_AMOUNT),
  donatedAt: new Date().toISOString().slice(0, 10),
  status: "received" as DonationStatus,
  note: "",
};

export function DonationsManager({ initialItems }: { initialItems: DonationRecord[] }) {
  const [items, setItems] = useState(initialItems);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [selected, setSelected] = useState<DonationRecord | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [form, setForm] = useState(emptyDailyFoodForm);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((d) => {
      const matchStatus = status === "all" || d.status === status;
      const matchQuery =
        !q ||
        d.donorName.toLowerCase().includes(q) ||
        d.purpose.toLowerCase().includes(q) ||
        d.email.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    });
  }, [items, query, status]);

  const totals = useMemo(() => {
    const received = items.filter((d) => d.status === "received");
    return {
      count: received.length,
      amount: received.reduce((sum, d) => sum + d.amount, 0),
      pending: items.filter((d) => d.status === "pending").length,
      dailyFood: items.filter(
        (d) =>
          d.type === "meal-sponsor" ||
          d.purpose.toLowerCase().includes("daily") ||
          d.purpose.toLowerCase().includes("meal"),
      ).length,
    };
  }, [items]);

  const markStatus = (id: string, next: DonationStatus) => {
    startTransition(async () => {
      const result = await updateDonationStatusAction(id, next);
      if (!result.ok) {
        alert(result.error);
        return;
      }
      setItems((prev) => prev.map((d) => (d.id === id ? result.data : d)));
      setSelected(result.data);
    });
  };

  const openDailyFood = () => {
    setForm({
      ...emptyDailyFoodForm,
      donatedAt: new Date().toISOString().slice(0, 10),
    });
    setError(null);
    setAddOpen(true);
  };

  const saveDailyFood = () => {
    startTransition(async () => {
      const result = await createAdminDonationAction({
        donorName: form.donorName,
        phone: form.phone,
        email: form.email,
        amount: Number(form.amount),
        type: "meal-sponsor",
        purpose: "Daily community meals",
        note: form.note,
        status: form.status,
        donatedAt: form.donatedAt,
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      setItems((prev) => [result.data, ...prev]);
      setAddOpen(false);
    });
  };

  return (
    <div>
      <AdminPageHeader
        title="Donations"
        description="Review gifts and record daily food sponsorships."
        actions={
          <button
            type="button"
            onClick={openDailyFood}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
          >
            <Plus className="h-4 w-4" /> Add daily food payment
          </button>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Received
          </p>
          <p className="mt-2 font-display text-3xl font-semibold">
            ₹{totals.amount.toLocaleString("en-IN")}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{totals.count} confirmed gifts</p>
        </div>
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Pending
          </p>
          <p className="mt-2 font-display text-3xl font-semibold">{totals.pending}</p>
          <p className="mt-1 text-xs text-muted-foreground">Awaiting confirmation</p>
        </div>
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Daily food
          </p>
          <p className="mt-2 font-display text-3xl font-semibold">{totals.dailyFood}</p>
          <p className="mt-1 text-xs text-muted-foreground">Meal sponsorships recorded</p>
        </div>
        <div className="surface-card p-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Bank details
          </p>
          <p className="mt-2 text-sm font-semibold">UPI · nanmamaram@sib</p>
          <p className="mt-1 text-xs text-muted-foreground">South Indian Bank · Kanhangad</p>
        </div>
      </div>

      <div className="mb-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative max-w-md flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search donor, email or purpose…"
            className={`${inputClass} pl-9`}
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Filter className="h-4 w-4 text-muted-foreground" />
          {(["all", "received", "pending", "failed"] as const).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStatus(s)}
              className={`rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                status === s ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground/70"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="No donations found"
          description="Add a daily food payment or adjust filters."
        />
      ) : (
        <div className="surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/50 text-xs uppercase tracking-wider text-muted-foreground">
                  <th className="px-4 py-3 font-semibold">Donor</th>
                  <th className="px-4 py-3 font-semibold">Amount</th>
                  <th className="px-4 py-3 font-semibold">Type</th>
                  <th className="px-4 py-3 font-semibold">Purpose</th>
                  <th className="px-4 py-3 font-semibold">Status</th>
                  <th className="px-4 py-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((d) => (
                  <tr
                    key={d.id}
                    className="cursor-pointer border-b border-border/70 last:border-0 hover:bg-secondary/40"
                    onClick={() => setSelected(d)}
                  >
                    <td className="px-4 py-3">
                      <p className="font-medium">{d.donorName}</p>
                      <p className="text-xs text-muted-foreground">{d.email || d.phone || "—"}</p>
                    </td>
                    <td className="px-4 py-3 font-semibold">₹{d.amount.toLocaleString("en-IN")}</td>
                    <td className="px-4 py-3 capitalize text-muted-foreground">
                      {d.type.replace("-", " ")}
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{d.purpose}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={d.status} />
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{d.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <AdminModal
        open={addOpen}
        title="Add daily food payment"
        onClose={() => setAddOpen(false)}
        footer={
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setAddOpen(false)}
              className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary"
            >
              Cancel
            </button>
            <button
              type="button"
              disabled={pending}
              onClick={saveDailyFood}
              className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
            >
              <Utensils className="h-4 w-4" />
              {pending ? "Saving…" : "Save payment"}
            </button>
          </div>
        }
      >
        <div className="grid gap-4">
          <div className="rounded-2xl bg-primary/10 px-4 py-3 text-sm text-primary">
            Records a meal sponsorship for the Daily Community Meal Programme (default ₹
            {DAILY_FOOD_AMOUNT.toLocaleString("en-IN")}).
          </div>
          {error && (
            <p className="rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
          )}
          <Field label="Donor name *">
            <input
              className={inputClass}
              value={form.donorName}
              onChange={(e) => setForm((f) => ({ ...f, donorName: e.target.value }))}
              placeholder="Name or organisation"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Phone (private)">
              <input
                className={inputClass}
                value={form.phone}
                onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                placeholder="WhatsApp number"
              />
            </Field>
            <Field label="Email (private)">
              <input
                type="email"
                className={inputClass}
                value={form.email}
                onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                placeholder="optional"
              />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Amount (₹)">
              <input
                type="number"
                min={1}
                className={inputClass}
                value={form.amount}
                onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
              />
            </Field>
            <Field label="Sponsored date">
              <input
                type="date"
                className={inputClass}
                value={form.donatedAt}
                onChange={(e) => setForm((f) => ({ ...f, donatedAt: e.target.value }))}
              />
            </Field>
          </div>
          <Field label="Status">
            <select
              className={inputClass}
              value={form.status}
              onChange={(e) =>
                setForm((f) => ({ ...f, status: e.target.value as DonationStatus }))
              }
            >
              <option value="received">Received</option>
              <option value="pending">Pending</option>
              <option value="failed">Failed</option>
            </select>
          </Field>
          <Field label="Note">
            <textarea
              className={textareaClass}
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              placeholder="Dedication, festival sponsorship, etc."
            />
          </Field>
        </div>
      </AdminModal>

      <AdminModal
        open={!!selected}
        title="Donation details"
        onClose={() => setSelected(null)}
        footer={
          selected ? (
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                disabled={pending}
                onClick={() => markStatus(selected.id, "pending")}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium hover:bg-secondary disabled:opacity-60"
              >
                Mark pending
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => markStatus(selected.id, "failed")}
                className="rounded-full border border-border px-4 py-2 text-sm font-medium text-destructive hover:bg-destructive/10 disabled:opacity-60"
              >
                Mark failed
              </button>
              <button
                type="button"
                disabled={pending}
                onClick={() => markStatus(selected.id, "received")}
                className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-60"
              >
                <CheckCircle2 className="h-4 w-4" /> Mark received
              </button>
            </div>
          ) : null
        }
      >
        {selected && (
          <div className="grid gap-4">
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Donor name">
                <input className={inputClass} defaultValue={selected.donorName} readOnly />
              </Field>
              <Field label="Amount (₹)">
                <input
                  className={inputClass}
                  defaultValue={selected.amount.toLocaleString("en-IN")}
                  readOnly
                />
              </Field>
              <Field label="Email">
                <input className={inputClass} defaultValue={selected.email || "—"} readOnly />
              </Field>
              <Field label="Phone">
                <input className={inputClass} defaultValue={selected.phone || "—"} readOnly />
              </Field>
              <Field label="Type">
                <input className={inputClass} defaultValue={selected.type} readOnly />
              </Field>
              <Field label="Status">
                <div className="pt-2">
                  <StatusBadge status={selected.status} />
                </div>
              </Field>
            </div>
            <Field label="Purpose">
              <input className={inputClass} defaultValue={selected.purpose} readOnly />
            </Field>
            <Field label="Note">
              <textarea className={textareaClass} defaultValue={selected.note || "—"} readOnly />
            </Field>
          </div>
        )}
      </AdminModal>
    </div>
  );
}
