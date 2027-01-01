-- Feedback table for the Hydrospatial Literacy Platform beta review (feedback.html).
-- Applied to the CommandCentre Supabase project on 02/01/2027 as public.hlp_feedback
-- (migration hlp_feedback_create).
-- Visitors can only insert rows. Nobody can read them with the public key;
-- read them in the Supabase dashboard or with the service role key.

create table if not exists public.hlp_feedback (
  id               bigint generated always as identity primary key,
  created_at       timestamptz not null default now(),
  role             text not null check (role in ('hydrographer_gis','policy_government','researcher','educator','student','other')),
  role_other       text check (char_length(role_other) <= 200),
  looking_for      text check (char_length(looking_for) <= 2000),      -- Q2
  unclear_missing  text check (char_length(unclear_missing) <= 4000),  -- Q3
  usefulness       smallint not null check (usefulness between 1 and 5), -- Q4
  would_recommend  text not null check (would_recommend in ('yes','maybe','no')), -- Q5
  recommend_why    text check (char_length(recommend_why) <= 2000),    -- Q5 why
  quote_permission text not null check (quote_permission in ('named','anonymous','no')), -- Q6
  name             text check (char_length(name) <= 200),
  organisation     text check (char_length(organisation) <= 200),
  email            text check (char_length(email) <= 320 and email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  constraint hlp_feedback_named_quote_needs_name
    check (quote_permission <> 'named' or char_length(coalesce(name, '')) > 0)
);

alter table public.hlp_feedback enable row level security;

revoke all on public.hlp_feedback from anon, authenticated;
grant insert (role, role_other, looking_for, unclear_missing, usefulness, would_recommend, recommend_why, quote_permission, name, organisation, email) on public.hlp_feedback to anon;

create policy "Anyone can send feedback"
  on public.hlp_feedback for insert
  to anon
  with check (true);

-- Quotable answers only (quote_permission 'named' may be quoted with name and role,
-- 'anonymous' only without a name). Never quote a row marked 'no'.
-- select created_at, quote_permission,
--        case when quote_permission = 'named' then name end as quote_name,
--        case when quote_permission = 'named' then coalesce(role_other, role) end as quote_role,
--        case when quote_permission = 'named' then organisation end as quote_org,
--        looking_for, unclear_missing, usefulness, would_recommend, recommend_why
--   from public.hlp_feedback
--  where quote_permission in ('named','anonymous')
--  order by created_at;

-- Summary: responses, average usefulness, and would-recommend split.
-- select count(*) as responses, round(avg(usefulness), 1) as avg_usefulness,
--        count(*) filter (where would_recommend = 'yes') as yes,
--        count(*) filter (where would_recommend = 'maybe') as maybe,
--        count(*) filter (where would_recommend = 'no') as no
--   from public.hlp_feedback;
