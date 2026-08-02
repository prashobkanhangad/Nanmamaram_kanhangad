# Supabase setup

1. Create a project at [supabase.com](https://supabase.com).
2. Open **SQL Editor** and run `supabase/schema.sql`.
3. Copy `.env.local.example` → `.env.local` and fill:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` (or `NEXT_PUBLIC_SUPABASE_ANON_KEY`)
4. In Supabase **Authentication → Users**, create an admin user (email + password).
5. Run `supabase/daily-food.sql` (calendar RPCs) if you already ran the main schema earlier.
6. Restart `npm run dev`.
7. Sign in at `/admin/login`.

## What this wires up

| Feature | Where |
|--------|--------|
| Auth | Supabase Auth + `src/proxy.ts` |
| DB | tables: `initiatives`, `stories`, `gallery_items`, `donations` |
| Images | Storage bucket `media` |
| Admin CRUD | Server Actions in `src/app/actions/admin.ts` |
| Daily food calendar | `donations` (meal-sponsor) via `src/app/actions/daily-food.ts` |
| Payments | Razorpay Checkout via `src/app/actions/payments.ts` |
| Public site | Reads published rows via `src/lib/content.ts` |

## Razorpay setup

1. Create keys in [Razorpay Dashboard](https://dashboard.razorpay.com/) (use Test keys first).
2. Add to `.env.local`:
   - `NEXT_PUBLIC_RAZORPAY_KEY_ID`
   - `RAZORPAY_KEY_SECRET`
3. Restart `npm run dev`.
4. Donate / Pay & sponsor will open Razorpay Checkout; successful payments are saved as `received` in Supabase.

Until Supabase is configured, the public site falls back to built-in sample content for initiatives/stories/gallery. The food calendar loads live meal-sponsor rows once `daily-food.sql` is applied.
