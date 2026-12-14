-- Jholo v3: referral program (Jholo Points)
alter table public.profiles add column if not exists ref_code text unique;
alter table public.profiles add column if not exists referred_by uuid references public.profiles(id) on delete set null;
create or replace function public.set_ref_code() returns trigger language plpgsql as $$
begin
  if new.ref_code is null then new.ref_code := upper(substr(md5(new.id::text || clock_timestamp()::text),1,6)); end if;
  if new.referred_by = new.id then new.referred_by := null; end if;
  return new;
end $$;
drop trigger if exists profiles_ref_code on public.profiles;
create trigger profiles_ref_code before insert on public.profiles for each row execute function public.set_ref_code();
update public.profiles set ref_code = upper(substr(md5(id::text),1,6)) where ref_code is null;
-- users may only edit these profile columns (not ref_code / referred_by / phone)
revoke update on public.profiles from authenticated;
grant update (name, district, avatar_url, last_seen, kids) on public.profiles to authenticated;

create table if not exists public.redeem_requests (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  points int not null,
  mobile text not null,
  operator text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now()
);
alter table public.redeem_requests enable row level security;
drop policy if exists "own redeem" on public.redeem_requests;
create policy "own redeem" on public.redeem_requests for select to authenticated using (user_id = auth.uid());
grant select on public.redeem_requests to authenticated;

-- 50 points per friend who joins with your code AND chats with 2+ people; 10 points per month you are active
create or replace function public.my_points() returns json language sql security definer set search_path = public stable as $$
with refs as (
  select p.id, p.name, p.created_at, (select count(distinct m.receiver) from messages m where m.sender = p.id) as chats
  from profiles p where p.referred_by = auth.uid() and p.id <> auth.uid()
), mo as (select count(distinct date_trunc('month', created_at)) n from messages where sender = auth.uid()),
red as (select coalesce(sum(points),0) s from redeem_requests where user_id = auth.uid() and status <> 'rejected')
select json_build_object(
  'code', (select ref_code from profiles where id = auth.uid()),
  'joined', (select count(*) from refs),
  'qualified', (select count(*) from refs where chats >= 2),
  'ref_points', (select count(*) from refs where chats >= 2) * 50,
  'active_points', (select n from mo) * 10,
  'redeemed', (select s from red),
  'balance', (select count(*) from refs where chats >= 2) * 50 + (select n from mo) * 10 - (select s from red),
  'friends', (select coalesce(json_agg(json_build_object('name', name, 'ok', chats >= 2) order by created_at desc), '[]'::json) from refs),
  'requests', (select coalesce(json_agg(json_build_object('points', points, 'status', status, 'at', created_at) order by created_at desc), '[]'::json) from redeem_requests where user_id = auth.uid())
) $$;
create or replace function public.request_redeem(p_mobile text, p_operator text) returns json language plpgsql security definer set search_path = public as $$
declare bal int;
begin
  if p_mobile !~ '^[6-9][0-9]{9}$' then raise exception 'Invalid mobile number'; end if;
  if exists (select 1 from redeem_requests where user_id = auth.uid() and status = 'pending') then raise exception 'Pending request already exists'; end if;
  bal := (public.my_points() ->> 'balance')::int;
  if bal < 500 then raise exception 'Need 500 points'; end if;
  insert into redeem_requests(user_id, points, mobile, operator) values (auth.uid(), 500, p_mobile, p_operator);
  return public.my_points();
end $$;
revoke all on function public.my_points() from public, anon;
revoke all on function public.request_redeem(text, text) from public, anon;
grant execute on function public.my_points() to authenticated;
grant execute on function public.request_redeem(text, text) to authenticated;
