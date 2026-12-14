create table sites (id uuid primary key default gen_random_uuid(), data jsonb not null check (pg_column_size(data) < 8000000), created_at timestamptz default now());
alter table sites enable row level security;
-- ไม่มี policy อ่าน/แก้ไขตรง ๆ: ใช้ฟังก์ชันด้านล่างเท่านั้น จึงไล่ดูเว็บคนอื่นไม่ได้
create function publish_site(p jsonb) returns uuid language sql security definer set search_path = public as $$ insert into sites(data) values (p) returning id $$;
create function get_site(p uuid) returns jsonb language sql security definer set search_path = public as $$ select data from sites where id = p $$;
