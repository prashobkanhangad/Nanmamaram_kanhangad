-- Run in Supabase SQL Editor to expose daily-food calendar data safely (no email/phone).

create or replace function public.get_daily_food_sponsors()
returns table (
  id uuid,
  donor_name text,
  amount numeric,
  donated_at date,
  note text,
  status public.donation_status
)
language sql
security definer
set search_path = public
as $$
  select
    d.id,
    d.donor_name,
    d.amount,
    d.donated_at,
    d.note,
    d.status
  from public.donations d
  where d.type = 'meal-sponsor'
    and d.status in ('received', 'pending')
  order by d.donated_at asc;
$$;

revoke all on function public.get_daily_food_sponsors() from public;
grant execute on function public.get_daily_food_sponsors() to anon, authenticated;

create or replace function public.is_daily_food_day_taken(p_day date)
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.donations d
    where d.type = 'meal-sponsor'
      and d.status in ('received', 'pending')
      and d.donated_at = p_day
  );
$$;

revoke all on function public.is_daily_food_day_taken(date) from public;
grant execute on function public.is_daily_food_day_taken(date) to anon, authenticated;
