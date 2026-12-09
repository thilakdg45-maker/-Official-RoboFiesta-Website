-- RoboFiesta'26: registrations database (Supabase / PostgreSQL)
-- Run this once in Supabase > SQL Editor.

create extension if not exists pgcrypto;

-- Registrations: server-side validation through constraints.
create table if not exists public.registrations (
  id                uuid primary key default gen_random_uuid(),
  registration_code text not null unique
                    check (registration_code ~ '^RF26-[A-Z]{1,3}-[A-Z0-9]{5}$'),
  event_id          text not null check (event_id ~ '^[a-z0-9-]{2,40}$'),
  event_name        text not null check (char_length(event_name) between 2 and 60),
  participant_name  text not null check (char_length(participant_name) between 2 and 80),
  email             text not null check (email ~* '^[^[:space:]@]+@[^[:space:]@]+\.[a-z]{2,}$'),
  phone             text not null check (phone ~ '^[6-9][0-9]{9}$'),
  college           text not null check (char_length(college) between 2 and 120),
  team_name         text check (team_name is null or char_length(team_name) <= 60),
  team_size         int  not null check (team_size between 1 and 5),
  team_members      jsonb not null default '[]'::jsonb,
  status            text not null default 'registered'
                    check (status in ('registered', 'checked_in', 'cancelled')),
  created_at        timestamptz not null default now(),
  unique (email, event_id)                       -- duplicate registration protection
);
create index if not exists registrations_event_idx on public.registrations (event_id);
create index if not exists registrations_created_idx on public.registrations (created_at desc);

-- Organizers: link Supabase Auth users who may read registrations.
create table if not exists public.organizers (
  user_id uuid primary key references auth.users (id) on delete cascade,
  role    text not null default 'organizer'
);

-- Row Level Security
alter table public.registrations enable row level security;
alter table public.organizers   enable row level security;

-- Anyone may register (insert only, always as 'registered').
drop policy if exists "public can register" on public.registrations;
create policy "public can register" on public.registrations
  for insert to anon, authenticated
  with check (status = 'registered');

-- Only organizers may read or update registrations. The public can never read them.
drop policy if exists "organizers can read" on public.registrations;
create policy "organizers can read" on public.registrations
  for select to authenticated
  using (exists (select 1 from public.organizers o where o.user_id = auth.uid()));

drop policy if exists "organizers can update" on public.registrations;
create policy "organizers can update" on public.registrations
  for update to authenticated
  using (exists (select 1 from public.organizers o where o.user_id = auth.uid()))
  with check (exists (select 1 from public.organizers o where o.user_id = auth.uid()));

drop policy if exists "organizers see own row" on public.organizers;
create policy "organizers see own row" on public.organizers
  for select to authenticated using (user_id = auth.uid());

-- After creating an organizer user in Authentication > Users, make them an organizer:
--   insert into public.organizers (user_id) select id from auth.users where email = 'organizer@example.com';
