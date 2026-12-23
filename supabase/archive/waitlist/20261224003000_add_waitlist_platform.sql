begin;

alter table public.ios_waitlist
  add column platform text not null default 'ios',
  add constraint ios_waitlist_platform_check check (platform in ('ios', 'android'));

alter table public.ios_waitlist
  drop constraint ios_waitlist_source_check,
  add constraint ios_waitlist_source_check check (source is null or source in ('home-hero', 'home-launch'));

create unique index ios_waitlist_platform_email_unique
  on public.ios_waitlist (platform, lower(email collate "C"));

drop index public.ios_waitlist_email_unique;

grant insert (platform) on table public.ios_waitlist to service_role;

commit;
