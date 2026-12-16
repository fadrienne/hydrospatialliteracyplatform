-- Registrations table for the Hydrospatial Literacy Platform (register.html).
-- Run once in the Supabase SQL editor of the project that will hold sign-ups.
-- Visitors can only insert rows. Nobody can read them with the public key;
-- read them in the Supabase dashboard or with the service role key.

create table if not exists public.registrations (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 1 and 200),
  email        text not null check (char_length(email) <= 320 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  organisation text check (char_length(organisation) <= 200),
  sector       text check (sector in ('government','ngo','academic','student','private','other')),
  country      text check (char_length(country) <= 100),
  consent      boolean not null check (consent)
);

alter table public.registrations enable row level security;

revoke all on public.registrations from anon, authenticated;
grant insert (name, email, organisation, sector, country, consent) on public.registrations to anon;

create policy "Anyone can register"
  on public.registrations for insert
  to anon
  with check (true);

-- Funder reporting: unique registrants by sector and by country.
-- select coalesce(sector,'not given') as sector, count(distinct email) from public.registrations group by 1 order by 2 desc;
-- select coalesce(country,'not given') as country, count(distinct email) from public.registrations group by 1 order by 2 desc;
