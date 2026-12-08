alter table public.ventures add column if not exists show_in_ecosystem boolean not null default true;
comment on column public.ventures.show_in_ecosystem is 'Whether this venture appears in the public Vermaak ecosystem listing.';
update public.ventures set show_in_ecosystem = false where slug = 'eventsuite';