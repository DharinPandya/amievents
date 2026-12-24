-- Run this ONCE in Supabase: SQL Editor > New query > paste > Run
-- Adds photo captions and the videos list. Keeps all your existing data.

-- 1. Photo captions
alter table photos add column if not exists caption text;

-- 2. Videos (YouTube links shown in the "Our Events on Video" section)
create table if not exists videos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  youtube_id text not null,
  sort int default 0,
  created_at timestamptz default now()
);

alter table videos enable row level security;

drop policy if exists "public read videos" on videos;
create policy "public read videos" on videos for select using (true);

drop policy if exists "admin write videos" on videos;
create policy "admin write videos" on videos for all to authenticated using (true) with check (true);
