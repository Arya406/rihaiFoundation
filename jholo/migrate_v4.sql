-- Jholo v4: cheaper points. 10 pts = Rs 1. Friend who joins & chats with 2+ people = 10 pts; monthly active = 10 pts.
-- Redeem only after 3 active friends; min 50 pts (Rs 5), max 500 pts (Rs 50) per request.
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
  'ref_points', (select count(*) from refs where chats >= 2) * 10,
  'active_points', (select n from mo) * 10,
  'redeemed', (select s from red),
  'balance', (select count(*) from refs where chats >= 2) * 10 + (select n from mo) * 10 - (select s from red),
  'friends', (select coalesce(json_agg(json_build_object('name', name, 'ok', chats >= 2) order by created_at desc), '[]'::json) from refs),
  'requests', (select coalesce(json_agg(json_build_object('points', points, 'status', status, 'at', created_at) order by created_at desc), '[]'::json) from redeem_requests where user_id = auth.uid())
) $$;
create or replace function public.request_redeem(p_mobile text, p_operator text) returns json language plpgsql security definer set search_path = public as $$
declare d json; bal int; q int; amt int;
begin
  if p_mobile !~ '^[6-9][0-9]{9}$' then raise exception 'Invalid mobile number'; end if;
  if exists (select 1 from redeem_requests where user_id = auth.uid() and status = 'pending') then raise exception 'Pending request already exists'; end if;
  d := public.my_points(); bal := (d ->> 'balance')::int; q := (d ->> 'qualified')::int;
  if q < 3 then raise exception 'Need 3 active friends'; end if;
  if bal < 50 then raise exception 'Need 50 points'; end if;
  amt := least(500, (bal / 10) * 10);
  insert into redeem_requests(user_id, points, mobile, operator) values (auth.uid(), amt, p_mobile, p_operator);
  return public.my_points();
end $$;
