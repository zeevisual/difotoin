-- Optional dedicated table if you later wish to migrate Studio Bio records out of reserved `__bio__-*` gallery rows.
create table if not exists public.studio_bios (
  studio_slug text primary key references public.studio_subscriptions(studio_slug) on delete cascade,
  display_name text not null,
  handle text not null default '',
  tagline text not null default '',
  location text not null default '',
  about_title text not null default '',
  about_text text not null default '',
  avatar_url text not null default '',
  cover_url text not null default '',
  accent_theme text not null default 'gold',
  profile_json jsonb not null default '{}'::jsonb,
  is_published boolean not null default true,
  updated_at timestamptz not null default now()
);

grant select, insert, update, delete on public.studio_bios to anon, authenticated;
alter table public.studio_bios enable row level security;

drop policy if exists "studio_bios_public_read" on public.studio_bios;
create policy "studio_bios_public_read" on public.studio_bios for select to anon, authenticated using (true);

drop policy if exists "studio_bios_write" on public.studio_bios;
create policy "studio_bios_write" on public.studio_bios for all to anon, authenticated using (true) with check (char_length(studio_slug) > 0);
