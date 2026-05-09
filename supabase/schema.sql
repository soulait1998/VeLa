-- VeLa: core directory schema
-- Run this in Supabase SQL Editor (or `supabase db push` if using CLI).

create extension if not exists pgcrypto;

-- Updated-at trigger helper
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Businesses
create table if not exists public.businesses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null,
  subcategory text,
  city text,
  address text,
  latitude double precision,
  longitude double precision,
  phone text,
  website text,
  instagram text,
  description text,
  founded_year integer,
  claimed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists businesses_set_updated_at on public.businesses;
create trigger businesses_set_updated_at
before update on public.businesses
for each row
execute function public.set_updated_at();

create index if not exists businesses_category_idx on public.businesses (category);
create index if not exists businesses_city_idx on public.businesses (city);

-- Scores (AI visibility scoring snapshots)
create table if not exists public.scores (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  score integer not null,
  queries_run integer not null default 0,
  mentions_count integer not null default 0,
  scored_at timestamptz not null default now()
);

create index if not exists scores_business_id_scored_at_idx
  on public.scores (business_id, scored_at desc);

-- Competitors (observed competitors in model answers)
create table if not exists public.competitors (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  competitor_name text not null,
  frequency integer not null default 0,
  last_seen_at timestamptz
);

create index if not exists competitors_business_id_idx
  on public.competitors (business_id);

-- Claims (business ownership claims)
create table if not exists public.claims (
  id uuid primary key default gen_random_uuid(),
  business_id uuid not null references public.businesses(id) on delete cascade,
  user_email text not null,
  verified boolean not null default false,
  verified_at timestamptz,
  created_at timestamptz not null default now()
);

create index if not exists claims_business_id_idx on public.claims (business_id);
create index if not exists claims_user_email_idx on public.claims (user_email);

