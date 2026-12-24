-- Run this once in Supabase: SQL Editor > New query > paste > Run

create table if not exists sections (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sort int default 0,
  parent_id uuid references sections(id) on delete cascade,
  cover_url text,
  cover_path text,
  created_at timestamptz default now()
);

create table if not exists photos (
  id uuid primary key default gen_random_uuid(),
  section_id uuid not null references sections(id) on delete cascade,
  url text not null,
  path text not null,
  created_at timestamptz default now()
);
create index if not exists photos_section_idx on photos(section_id, created_at desc);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  rating int default 5 check (rating between 1 and 5),
  text text,
  source text default 'Google Review',
  image_url text,
  image_path text,
  created_at timestamptz default now()
);

alter table sections enable row level security;
alter table photos   enable row level security;
alter table reviews  enable row level security;

create policy "public read sections" on sections for select using (true);
create policy "public read photos"   on photos   for select using (true);
create policy "public read reviews"  on reviews  for select using (true);

create policy "admin write sections" on sections for all to authenticated using (true) with check (true);
create policy "admin write photos"   on photos   for all to authenticated using (true) with check (true);
create policy "admin write reviews"  on reviews  for all to authenticated using (true) with check (true);

-- Maximum 300 photos per section (enforced by the database)
create or replace function enforce_photo_limit() returns trigger as $$
begin
  if (select count(*) from photos where section_id = new.section_id) >= 300 then
    raise exception 'This section already has 300 photos';
  end if;
  return new;
end; $$ language plpgsql;

drop trigger if exists photo_limit on photos;
create trigger photo_limit before insert on photos
  for each row execute function enforce_photo_limit();

-- Image storage bucket
insert into storage.buckets (id, name, public) values ('media', 'media', true)
  on conflict (id) do nothing;

create policy "media public read" on storage.objects for select using (bucket_id = 'media');
create policy "media admin insert" on storage.objects for insert to authenticated with check (bucket_id = 'media');
create policy "media admin delete" on storage.objects for delete to authenticated using (bucket_id = 'media');

-- No categories are created here. Add your existing categories (same names as your
-- current website) from the admin page, with their cover images.
