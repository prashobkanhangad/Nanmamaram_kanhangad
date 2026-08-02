-- Nanmamaram Kanhangad — Supabase schema
-- Run this in the Supabase SQL Editor (Dashboard → SQL → New query)

-- Enums
create type public.publish_status as enum ('draft', 'published');
create type public.donation_status as enum ('pending', 'received', 'failed');
create type public.donation_type as enum ('one-time', 'monthly', 'meal-sponsor', 'bank-transfer');

-- Initiatives
create table public.initiatives (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  highlight text not null default '',
  description text not null default '',
  stat text not null default '',
  status public.publish_status not null default 'draft',
  image_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Stories
create table public.stories (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  excerpt text not null default '',
  program text not null default '',
  place text not null default '',
  date_label text not null default '',
  status public.publish_status not null default 'draft',
  featured boolean not null default false,
  image_url text not null default '',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Gallery
create table public.gallery_items (
  id uuid primary key default gen_random_uuid(),
  alt text not null,
  category text not null default 'General',
  status public.publish_status not null default 'draft',
  image_url text not null default '',
  uploaded_at date not null default (current_date),
  created_at timestamptz not null default now()
);

-- Donations
create table public.donations (
  id uuid primary key default gen_random_uuid(),
  donor_name text not null,
  email text not null default '',
  phone text not null default '',
  amount numeric(12, 2) not null check (amount >= 0),
  type public.donation_type not null default 'one-time',
  purpose text not null default 'General fund',
  status public.donation_status not null default 'pending',
  note text not null default '',
  donated_at date not null default (current_date),
  created_at timestamptz not null default now()
);

-- updated_at helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger initiatives_set_updated_at
before update on public.initiatives
for each row execute function public.set_updated_at();

create trigger stories_set_updated_at
before update on public.stories
for each row execute function public.set_updated_at();

-- Indexes
create index initiatives_status_idx on public.initiatives (status);
create index stories_status_idx on public.stories (status);
create index gallery_items_status_idx on public.gallery_items (status);
create index donations_status_idx on public.donations (status);
create index donations_donated_at_idx on public.donations (donated_at desc);

-- RLS
alter table public.initiatives enable row level security;
alter table public.stories enable row level security;
alter table public.gallery_items enable row level security;
alter table public.donations enable row level security;

-- Public read of published content
create policy "Public can read published initiatives"
  on public.initiatives for select
  using (status = 'published');

create policy "Public can read published stories"
  on public.stories for select
  using (status = 'published');

create policy "Public can read published gallery items"
  on public.gallery_items for select
  using (status = 'published');

-- Authenticated admins: full access
create policy "Authenticated manage initiatives"
  on public.initiatives for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated manage stories"
  on public.stories for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated manage gallery"
  on public.gallery_items for all
  to authenticated
  using (true)
  with check (true);

create policy "Authenticated manage donations"
  on public.donations for all
  to authenticated
  using (true)
  with check (true);

-- Optional: allow anonymous donation submissions later
create policy "Anyone can insert donations"
  on public.donations for insert
  to anon, authenticated
  with check (true);

-- Storage bucket for media
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "Public read media"
  on storage.objects for select
  using (bucket_id = 'media');

create policy "Authenticated upload media"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'media');

create policy "Authenticated update media"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'media')
  with check (bucket_id = 'media');

create policy "Authenticated delete media"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'media');

-- Daily food calendar helpers (safe public read; no email/phone)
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
