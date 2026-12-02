create table if not exists public.health_items (
 user_id uuid not null references auth.users(id) on delete cascade,
 id text not null, payload jsonb not null,
 primary key(user_id,id)
);
alter table public.health_items enable row level security;
create policy "own health items" on public.health_items for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select,insert,update,delete on public.health_items to authenticated;
