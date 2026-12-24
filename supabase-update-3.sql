-- ALREADY APPLIED to the amievents project by Claude. Kept here for your records only.
-- Adds reels / uploaded videos / Instagram reels support and the editable Google review link.
alter table videos alter column youtube_id drop not null;
alter table videos add column if not exists kind text default 'youtube';
alter table videos add column if not exists url text;
alter table videos add column if not exists path text;
alter table videos add column if not exists poster_url text;
alter table videos add column if not exists poster_path text;
alter table videos add column if not exists format text default 'wide';

create table if not exists settings (key text primary key, value text);
alter table settings enable row level security;
drop policy if exists "public read settings" on settings;
create policy "public read settings" on settings for select using (true);
drop policy if exists "admin write settings" on settings;
create policy "admin write settings" on settings for all to authenticated using (true) with check (true);
