-- Registrations table for the Hydrospatial Literacy Platform (register.html).
-- Applied to the CommandCentre Supabase project on 16/12/2026 as public.hlp_registrations.
-- Visitors can only insert rows. Nobody can read them with the public key;
-- read them in the Supabase dashboard or with the service role key.

create table if not exists public.hlp_registrations (
  id           bigint generated always as identity primary key,
  created_at   timestamptz not null default now(),
  name         text not null check (char_length(name) between 1 and 200),
  email        text not null check (char_length(email) <= 320 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  organisation text check (char_length(organisation) <= 200),
  sector       text check (sector in ('government','ngo','academic','student','private','other')),
  country      text check (char_length(country) <= 100),
  consent      boolean not null check (consent)
);

alter table public.hlp_registrations enable row level security;

revoke all on public.hlp_registrations from anon, authenticated;
grant insert (name, email, organisation, sector, country, consent) on public.hlp_registrations to anon;

create policy "Anyone can register"
  on public.hlp_registrations for insert
  to anon
  with check (true);

-- Funder reporting: unique registrants by sector and by country.
-- select coalesce(sector,'not given') as sector, count(distinct email) from public.hlp_registrations group by 1 order by 2 desc;
-- select coalesce(country,'not given') as country, count(distinct email) from public.hlp_registrations group by 1 order by 2 desc;

-- Added 31/12/2026 (migration hlp_registrations_add_gender_age_group) for the
-- SeyCCAT final report: direct beneficiaries by gender and the number under 35.
alter table public.hlp_registrations
  add column if not exists gender text check (gender in ('female','male','other','prefer_not_to_say')),
  add column if not exists age_group text check (age_group in ('under_18','18_24','25_34','35_44','45_54','55_plus','prefer_not_to_say'));

grant insert (gender, age_group) on public.hlp_registrations to anon;

-- Funder reporting: beneficiaries by gender, and the number under 35.
-- select coalesce(gender,'not given') as gender, count(distinct email) from public.hlp_registrations group by 1 order by 2 desc;
-- select count(distinct email) filter (where age_group in ('under_18','18_24','25_34')) as under_35,
--        count(distinct email) filter (where age_group is null or age_group = 'prefer_not_to_say') as age_not_given
--   from public.hlp_registrations;
