-- Jholo v8: block, report, kids protection, terms acceptance
create table if not exists public.blocks(
  blocker uuid not null default auth.uid() references auth.users(id) on delete cascade,
  blocked uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(blocker,blocked));
alter table public.blocks enable row level security;
drop policy if exists "blocks own" on public.blocks;
create policy "blocks own" on public.blocks for all to authenticated using (blocker=auth.uid()) with check (blocker=auth.uid());
grant select, insert, delete on public.blocks to authenticated;
create table if not exists public.reports(
  id uuid primary key default gen_random_uuid(),
  reporter uuid not null default auth.uid() references auth.users(id) on delete cascade,
  target_user uuid, message_id bigint, group_id uuid, post_id bigint,
  reason text not null, details text, status text not null default 'open',
  created_at timestamptz not null default now());
alter table public.reports enable row level security;
drop policy if exists "reports add" on public.reports;
create policy "reports add" on public.reports for insert to authenticated with check (reporter=auth.uid());
drop policy if exists "reports mine" on public.reports;
create policy "reports mine" on public.reports for select to authenticated using (reporter=auth.uid());
grant select, insert on public.reports to authenticated;
alter table public.profiles add column if not exists terms_at timestamptz;
create or replace function public.can_dm(s uuid, r uuid) returns boolean language sql stable security definer set search_path=public as $$
  select not exists(select 1 from blocks where blocker=r and blocked=s)
     and (not coalesce((select kids from profiles where id=r),false)
          or exists(select 1 from messages m where m.sender=r and m.receiver=s))
$$;
drop policy if exists "send message" on public.messages;
create policy "send message" on public.messages for insert to authenticated with check (sender=auth.uid() and (
  (group_id is null and receiver is not null and public.can_dm(auth.uid(), receiver)) or
  (group_id is not null and receiver is null and public.is_member(group_id))));
grant update (terms_at) on public.profiles to authenticated;
