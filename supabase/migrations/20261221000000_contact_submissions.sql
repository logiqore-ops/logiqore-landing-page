-- Stores enquiries sent from the landing page contact form.
-- Run this once in the Supabase SQL editor (or with `supabase db push`).

create table if not exists public.contact_submissions (
  id          uuid primary key default gen_random_uuid(),
  created_at  timestamptz not null default now(),
  name        text not null check (char_length(name) between 1 and 200),
  company     text check (company is null or char_length(company) <= 200),
  email       text not null check (char_length(email) between 3 and 320 and email like '%_@_%._%'),
  message     text check (message is null or char_length(message) <= 5000),
  page_url    text check (page_url is null or char_length(page_url) <= 500),
  user_agent  text check (user_agent is null or char_length(user_agent) <= 500),
  status      text not null default 'new' check (status in ('new', 'contacted', 'qualified', 'closed'))
);

create index if not exists contact_submissions_created_at_idx
  on public.contact_submissions (created_at desc);

-- Row Level Security: the public (anon) key may only INSERT new rows.
-- It cannot read, update or delete anything. View submissions in the
-- Supabase dashboard (Table Editor), which uses your admin access.
alter table public.contact_submissions enable row level security;

drop policy if exists "Anyone can submit the contact form" on public.contact_submissions;
create policy "Anyone can submit the contact form"
  on public.contact_submissions
  for insert
  to anon
  with check (status = 'new');

revoke all on public.contact_submissions from anon, authenticated;
grant insert (name, company, email, message, page_url, user_agent)
  on public.contact_submissions to anon;
