-- Adds the project fields on the contact page: website, interest and budget.
-- Run this once in the Supabase SQL editor (or with `supabase db push`) BEFORE
-- deploying the site that sends them; the older form keeps working after it.

alter table public.contact_submissions
  add column if not exists website  text check (website is null or char_length(website) <= 300),
  add column if not exists interest text check (interest is null or char_length(interest) <= 100),
  add column if not exists budget   text check (budget is null or char_length(budget) <= 100);

grant insert (website, interest, budget)
  on public.contact_submissions to anon;

-- Lets the REST API see the new columns straight away.
notify pgrst, 'reload schema';
