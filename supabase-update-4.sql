-- Enquiries from the website (already applied by the assistant; kept here as a record)
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  phone text not null check (char_length(phone) between 7 and 20),
  event_type text check (event_type is null or char_length(event_type) <= 100),
  event_date text check (event_date is null or char_length(event_date) <= 100),
  message text check (message is null or char_length(message) <= 1000),
  source text check (source is null or char_length(source) <= 40),
  handled boolean not null default false,
  created_at timestamptz not null default now()
);
alter table public.enquiries enable row level security;
create policy "anyone can send an enquiry" on public.enquiries for insert to anon, authenticated with check (true);
create policy "admin reads enquiries" on public.enquiries for select to authenticated using (true);
create policy "admin updates enquiries" on public.enquiries for update to authenticated using (true) with check (true);
create policy "admin deletes enquiries" on public.enquiries for delete to authenticated using (true);
create index if not exists enquiries_created_idx on public.enquiries (created_at desc);
