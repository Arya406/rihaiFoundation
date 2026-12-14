-- Jholo v7: groups & communities
create table if not exists public.groups(
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 60),
  kind text not null default 'group',
  avatar_url text,
  created_by uuid not null default auth.uid() references auth.users(id) on delete cascade,
  created_at timestamptz not null default now());
create table if not exists public.group_members(
  group_id uuid not null references public.groups(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member',
  added_at timestamptz not null default now(),
  primary key(group_id,user_id));
create or replace function public.is_member(g uuid) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from group_members where group_id=g and user_id=auth.uid()) $$;
create or replace function public.is_gadmin(g uuid) returns boolean language sql stable security definer set search_path=public as
$$ select exists(select 1 from group_members where group_id=g and user_id=auth.uid() and role='admin') $$;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
drop policy if exists "groups read" on public.groups;
create policy "groups read" on public.groups for select to authenticated using (public.is_member(id) or created_by=auth.uid());
drop policy if exists "groups create" on public.groups;
create policy "groups create" on public.groups for insert to authenticated with check (created_by=auth.uid());
drop policy if exists "groups edit" on public.groups;
create policy "groups edit" on public.groups for update to authenticated using (public.is_gadmin(id)) with check (public.is_gadmin(id));
drop policy if exists "members read" on public.group_members;
create policy "members read" on public.group_members for select to authenticated using (public.is_member(group_id));
drop policy if exists "members add" on public.group_members;
create policy "members add" on public.group_members for insert to authenticated with check (
  public.is_gadmin(group_id) or (user_id=auth.uid() and role='admin' and exists(select 1 from public.groups g where g.id=group_id and g.created_by=auth.uid())));
drop policy if exists "members remove" on public.group_members;
create policy "members remove" on public.group_members for delete to authenticated using (user_id=auth.uid() or public.is_gadmin(group_id));
grant select, insert, update on public.groups to authenticated;
grant select, insert, delete on public.group_members to authenticated;
alter table public.messages alter column receiver drop not null;
alter table public.messages add column if not exists group_id uuid references public.groups(id) on delete cascade;
create index if not exists messages_group_idx on public.messages(group_id, created_at);
drop policy if exists "read my messages" on public.messages;
create policy "read my messages" on public.messages for select to authenticated using (auth.uid()=sender or auth.uid()=receiver or (group_id is not null and public.is_member(group_id)));
drop policy if exists "send message" on public.messages;
create policy "send message" on public.messages for insert to authenticated with check (sender=auth.uid() and ((group_id is null and receiver is not null) or (group_id is not null and receiver is null and public.is_member(group_id))));
