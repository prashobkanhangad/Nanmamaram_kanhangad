"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { HeartHandshake } from "lucide-react";
import { DailyFoodCalendar } from "@/components/site/DailyFoodCalendar";
import { SectionHeader } from "@/components/site/Section";
import {
  createDonationOrderAction,
  verifyDonationPaymentAction,
} from "@/app/actions/payments";
import { openRazorpayCheckout } from "@/lib/razorpay-checkout";

const presets = [500, 1000, 2500, 5000, 10000];

type DonateSectionProps = {
  showHeader?: boolean;
  className?: string;
};

export function DonateSection({ showHeader = false, className = "" }: DonateSectionProps) {
  const [type, setType] = useState<"one" | "monthly">("one");
  const [amount, setAmount] = useState<number>(1000);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();
  const formRef = useRef<HTMLDivElement>(null);
  const [formHeight, setFormHeight] = useState<number>();

  useEffect(() => {
    const el = formRef.current;
    if (!el) return;

    const mq = window.matchMedia("(min-width: 1024px)");

    const updateHeight = () => {
      if (mq.matches) {
        setFormHeight(Math.round(el.getBoundingClientRect().height));
      } else {
        setFormHeight(undefined);
      }
    };

    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    mq.addEventListener("change", updateHeight);
    window.addEventListener("resize", updateHeight);

    return () => {
      observer.disconnect();
      mq.removeEventListener("change", updateHeight);
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const onDonate = () => {
    setError(null);
    setSuccess(null);

    if (!name.trim()) {
      setError("Please enter your full name.");
      return;
    }
    if (!amount || amount < 1) {
      setError("Enter a valid donation amount.");
      return;
    }

    startTransition(async () => {
      const purpose =
        type === "monthly"
          ? "Monthly donation (first payment via Razorpay)"
          : city.trim()
            ? `General fund · ${city.trim()}`
            : "General fund";

      const orderResult = await createDonationOrderAction({
        amountRupees: amount,
        donorName: name,
        email,
        phone,
        purpose,
        type: type === "monthly" ? "monthly" : "one-time",
        note: city.trim() ? `City: ${city.trim()}` : "",
      });

      if (!orderResult.ok) {
        setError(orderResult.error);
        return;
      }

      try {
        await openRazorpayCheckout({
          key: orderResult.data.keyId,
          amount: orderResult.data.amountPaise,
          currency: orderResult.data.currency,
          name: "Nanmamaram Kanhangad",
          description: purpose,
          order_id: orderResult.data.orderId,
          prefill: {
            name: name.trim(),
            email: email.trim() || undefined,
            contact: phone.trim() || undefined,
          },
          theme: { color: "#2f7a55" },
          handler: (response) => {
            startTransition(async () => {
              const verified = await verifyDonationPaymentAction({
                razorpayOrderId: response.razorpay_order_id,
                razorpayPaymentId: response.razorpay_payment_id,
                razorpaySignature: response.razorpay_signature,
                donorName: name,
                email,
                phone,
                amountRupees: amount,
                purpose,
                type: type === "monthly" ? "monthly" : "one-time",
                note: city.trim() ? `City: ${city.trim()}` : "",
              });
              if (!verified.ok) {
                setError(verified.error);
                return;
              }
              setSuccess(
                `Thank you! Payment ${response.razorpay_payment_id} received for ₹${amount.toLocaleString("en-IN")}.`,
              );
              setName("");
              setEmail("");
              setPhone("");
              setCity("");
            });
          },
          modal: {
            ondismiss: () => setError("Payment cancelled. You can try again when ready."),
          },
        });
      } catch (err) {
        setError(err instanceof Error ? err.message : "Could not open Razorpay.");
      }
    });
  };

  return (
    <section className={`container-page py-16 ${className}`}>
      {showHeader && (
        <div className="mb-10">
          <SectionHeader
            eyebrow="Donate"
            title="Support the Tree of Goodness."
            description="Your contribution strengthens daily meals, healthcare, livelihoods, education and community action in Kanhangad."
            align="center"
          />
        </div>
      )}

      <div className="grid items-start gap-8 lg:grid-cols-2">
        <div ref={formRef} className="surface-card box-border flex flex-col self-start p-6 md:p-8">
          <h2 className="font-display text-2xl font-semibold">Make a donation</h2>
          <div className="mt-6 inline-flex rounded-full bg-secondary p-1">
            {(["one", "monthly"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setType(t)}
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${
                  type === t ? "bg-primary text-primary-foreground shadow-sm" : "text-foreground/70"
                }`}
              >
                {t === "one" ? "One-time" : "Monthly"}
              </button>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-5">
            {presets.map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setAmount(p)}
                className={`rounded-xl border px-3 py-3 text-sm font-semibold transition ${
                  amount === p ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-secondary"
                }`}
              >
                ₹{p.toLocaleString("en-IN")}
              </button>
            ))}
          </div>

          <label className="mt-4 block text-sm font-medium">
            Custom amount (₹)
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              className="mt-1 w-full rounded-xl border border-border bg-background px-4 py-3 text-base outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </label>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <input
              placeholder="Full name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <input
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
            <input
              placeholder="Phone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2"
            />
            <input
              placeholder="City / town (optional)"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 sm:col-span-2"
            />
          </div>

          {error && (
            <p className="mt-4 rounded-xl bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>
          )}
          {success && (
            <p className="mt-4 rounded-xl bg-primary/10 px-3 py-2 text-sm text-primary">{success}</p>
          )}

          <div className="mt-6">
            <button
              type="button"
              disabled={pending}
              onClick={onDonate}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-base font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-60"
            >
              <HeartHandshake className="h-5 w-5" />
              {pending
                ? "Opening Razorpay…"
                : `Donate ₹${amount.toLocaleString("en-IN")}${type === "monthly" ? " / month" : ""}`}
            </button>
            <p className="mt-3 text-center text-xs text-muted-foreground">
              Secured by Razorpay · Prefer bank transfer? UPI{" "}
              <span className="font-semibold text-foreground">nanmamaram@sib</span>
            </p>
          </div>
        </div>

        <DailyFoodCalendar matchHeight={formHeight} />
      </div>
    </section>
  );
}
