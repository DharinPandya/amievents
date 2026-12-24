-- Run this ONCE in Supabase: SQL Editor > New query > paste > Run
-- Safe for your existing project: it keeps your current photos, covers and reviews.

-- 1. Allow sub-categories (e.g. Haldi, Mehndi under Weddings)
alter table sections add column if not exists parent_id uuid references sections(id) on delete cascade;
alter table sections add column if not exists cover_url text;
alter table sections add column if not exists cover_path text;
create index if not exists sections_parent_idx on sections(parent_id);

-- 2. Main categories (only added if you do not already have one with the same name)
insert into sections (name, sort)
select v.name, v.sort
from (values
  ('Traditional Weddings', 1),
  ('Reception', 2),
  ('Family Functions', 3),
  ('Cultural Events', 4),
  ('Corporate Events', 5),
  ('Reunion Events', 6)
) as v(name, sort)
where not exists (
  select 1 from sections s where lower(s.name) = lower(v.name) and s.parent_id is null
);

-- 3. Wedding sub-categories
insert into sections (name, sort, parent_id)
select v.name, v.sort, p.id
from (values
  ('Haldi Ceremony', 1),
  ('Mehndi Ceremony', 2),
  ('Sangeet Sandhya', 3)
) as v(name, sort)
join sections p on lower(p.name) = 'traditional weddings' and p.parent_id is null
where not exists (
  select 1 from sections s where lower(s.name) = lower(v.name) and s.parent_id = p.id
);

-- Note: if you created test categories earlier (for example "Mandap & Stage Decor"),
-- delete them from the admin page.
