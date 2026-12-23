begin;

create table public.ios_waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null check (email = btrim(email) and char_length(email) between 3 and 254),
  source text check (source is null or source = 'home-hero'),
  created_at timestamptz not null default now()
);

create unique index ios_waitlist_email_unique
  on public.ios_waitlist (lower(email collate "C"));

alter table public.ios_waitlist enable row level security;

revoke all on table public.ios_waitlist from public, anon, authenticated, service_role;
grant insert (email, source) on table public.ios_waitlist to service_role;

commit;
