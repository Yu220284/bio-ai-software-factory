-- Specs a signed-in user saves. Clinic rows use the same table.

create table public.specs (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  kind text not null check (kind in ('lab', 'clinic')),
  name text not null,
  yaml text not null,
  created_at timestamptz not null default now()
);

alter table public.specs enable row level security;

create policy "read own specs"
  on public.specs
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

create policy "insert own specs"
  on public.specs
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

create policy "update own specs"
  on public.specs
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

create policy "delete own specs"
  on public.specs
  for delete
  to authenticated
  using ((select auth.uid()) = user_id);

revoke all on table public.specs from anon;
grant select, insert, update, delete on table public.specs to authenticated;
