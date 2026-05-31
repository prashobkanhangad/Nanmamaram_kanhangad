"use client";

import { useMemo, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, HeartHandshake, Mail, Phone, Utensils, User, X } from "lucide-react";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const DAILY_FOOD_AMOUNT = 500;

type DonorRecord = {
  name: string;
  phone?: string;
  email?: string;
  amount: number;
  note?: string;
  sponsoredAt: string;
};

type DayDonors = Record<string, DonorRecord>;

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

function buildSampleDonors(viewYear: number, viewMonth: number): DayDonors {
  const today = startOfDay(new Date());
  const samples: DonorRecord[] = [
    {
      name: "Priya R.",
      phone: "+91 98470 12345",
      email: "priya.r@email.com",
      amount: DAILY_FOOD_AMOUNT,
      note: "In memory of my grandmother — meals for Kanhangad kitchen.",
      sponsoredAt: "2026-05-01",
    },
    {
      name: "Mohammed A.",
      phone: "+971 50 123 4567",
      email: "m.a.dubai@email.com",
      amount: DAILY_FOOD_AMOUNT,
      note: "Monthly food drive from Dubai chapter.",
      sponsoredAt: "2026-05-05",
    },
    {
      name: "Anu K.",
      email: "anu.volunteer@email.com",
      amount: DAILY_FOOD_AMOUNT,
      note: "Volunteer team sponsorship.",
      sponsoredAt: "2026-05-09",
    },
    {
      name: "Dr. Vinod",
      phone: "+91 98950 67890",
      amount: DAILY_FOOD_AMOUNT,
      note: "Palliative care team — linked daily meal support.",
      sponsoredAt: "2026-05-13",
    },
    {
      name: "Fathima S.",
      phone: "+91 95678 43210",
      email: "fathima@email.com",
      amount: DAILY_FOOD_AMOUNT,
      sponsoredAt: "2026-05-17",
    },
    {
      name: "Rajan P.",
      phone: "+91 94470 99887",
      amount: DAILY_FOOD_AMOUNT,
      note: "Flood relief follow-up — daily meals for displaced families.",
      sponsoredAt: "2026-05-21",
    },
  ];

  const donors: DayDonors = {};
  let sampleIndex = 0;

  for (let day = 1; day <= 28; day += 4) {
    const date = new Date(viewYear, viewMonth, day);
    if (date < today) {
      donors[dateKey(viewYear, viewMonth, day)] = samples[sampleIndex % samples.length];
      sampleIndex++;
    }
  }

  return donors;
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
  const [donors, setDonors] = useState<DayDonors>(() =>
    buildSampleDonors(today.getFullYear(), today.getMonth()),
  );
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const [modalMode, setModalMode] = useState<ModalMode | null>(null);
  const [form, setForm] = useState(emptyForm);

  const viewYear = viewDate.getFullYear();
  const viewMonth = viewDate.getMonth();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();

  const sponsoredCount = useMemo(() => {
    let count = 0;
    for (let day = 1; day <= daysInMonth; day++) {
      if (donors[dateKey(viewYear, viewMonth, day)]) count++;
    }
    return count;
  }, [donors, viewYear, viewMonth, daysInMonth]);

  const selectedKey = selectedDay ? dateKey(viewYear, viewMonth, selectedDay) : null;
  const selectedDonor = selectedKey ? donors[selectedKey] : undefined;
  const selectedDateLabel = selectedKey ? formatDateLabel(selectedKey) : "";

  const closeModal = () => {
    setSelectedDay(null);
    setModalMode(null);
    setForm(emptyForm());
  };

  const handleDayClick = (day: number) => {
    const key = dateKey(viewYear, viewMonth, day);
    const cellDate = parseDateKey(key);
    const donor = donors[key];

    setSelectedDay(day);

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
    setDonors((prev) => ({
      ...prev,
      [key]: {
        name: form.name.trim(),
        phone: form.phone.trim() || undefined,
        email: form.email.trim() || undefined,
        note: form.note.trim() || undefined,
        amount: DAILY_FOOD_AMOUNT,
        sponsoredAt: new Date().toISOString().slice(0, 10),
      },
    }));
    closeModal();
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
              One donor per day · ₹{DAILY_FOOD_AMOUNT.toLocaleString("en-IN")} per day · tap a date for details
            </p>
          </div>
          <div className="rounded-xl bg-primary/10 px-3 py-2 text-center">
            <p className="font-display text-xl font-semibold text-primary">{sponsoredCount}</p>
            <p className="text-[10px] text-muted-foreground">sponsored</p>
          </div>
        </div>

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
                <span className={`text-xs font-semibold sm:text-sm ${isToday ? "text-primary" : ""}`}>{day}</span>
                {donor ? (
                  <span className="mt-0.5 line-clamp-2 w-full text-center text-[9px] font-medium leading-tight text-primary sm:text-[10px]">
                    {donor.name}
                  </span>
                ) : isAvailable ? (
                  <span className="mt-0.5 text-[9px] font-medium text-muted-foreground sm:text-[10px]">Open</span>
                ) : (
                  <span className="mt-0.5 text-[9px] text-muted-foreground sm:text-[10px]">—</span>
                )}
              </button>
            );
          })}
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
                  {modalMode === "view" ? "Donor details" : modalMode === "add" ? "Sponsor a day" : "No sponsor"}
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
                  <p className="text-xs font-semibold uppercase tracking-widest text-primary">Amount sponsored</p>
                  <p className="mt-1 font-display text-3xl font-semibold text-primary">
                    ₹{selectedDonor.amount.toLocaleString("en-IN")}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">Daily community meals</p>
                </div>

                <ul className="space-y-3">
                  <li className="flex items-start gap-3 rounded-xl bg-secondary/50 p-3">
                    <User className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Donor</p>
                      <p className="text-sm font-semibold">{selectedDonor.name}</p>
                    </div>
                  </li>
                  {selectedDonor.phone && (
                    <li className="flex items-start gap-3 rounded-xl bg-secondary/50 p-3">
                      <Phone className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Phone</p>
                        <a href={`tel:${selectedDonor.phone.replace(/\s/g, "")}`} className="text-sm font-semibold hover:text-primary">
                          {selectedDonor.phone}
                        </a>
                      </div>
                    </li>
                  )}
                  {selectedDonor.email && (
                    <li className="flex items-start gap-3 rounded-xl bg-secondary/50 p-3">
                      <Mail className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                      <div>
                        <p className="text-xs text-muted-foreground">Email</p>
                        <a href={`mailto:${selectedDonor.email}`} className="text-sm font-semibold hover:text-primary">
                          {selectedDonor.email}
                        </a>
                      </div>
                    </li>
                  )}
                  <li className="flex items-start gap-3 rounded-xl bg-secondary/50 p-3">
                    <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Sponsored on</p>
                      <p className="text-sm font-semibold">
                        {formatDateLabel(selectedDonor.sponsoredAt)}
                      </p>
                    </div>
                  </li>
                  {selectedDonor.note && (
                    <li className="rounded-xl bg-secondary/50 p-3">
                      <p className="text-xs text-muted-foreground">Message</p>
                      <p className="mt-1 text-sm leading-relaxed text-foreground/90">{selectedDonor.note}</p>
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
                  No donor sponsored meals on this day. Future dates can still be claimed — tap an open slot to add a donor.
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
                  Phone
                  <input
                    value={form.phone}
                    onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
                    placeholder="+91 90000 00000"
                    className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </label>
                <label className="block text-sm font-medium">
                  Email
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
                  ₹{DAILY_FOOD_AMOUNT.toLocaleString("en-IN")} · one donor per day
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
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-semibold text-primary-foreground hover:bg-primary/90"
                  >
                    <HeartHandshake className="h-4 w-4" />
                    Add donor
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
