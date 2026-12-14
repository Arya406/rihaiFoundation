-- v9: PIN recovery via secret question (no SMS cost)
create extension if not exists pgcrypto with schema extensions;
create table if not exists public.pin_recovery(uid uuid primary key references auth.users(id) on delete cascade, phone text not null, q text not null, ans_hash text not null, updated_at timestamptz default now());
create table if not exists public.pin_reset_tries(id bigserial primary key, phone text not null, at timestamptz default now(), ok boolean);
alter table public.pin_recovery enable row level security;
alter table public.pin_reset_tries enable row level security;
drop policy if exists pr_own on public.pin_recovery;
create policy pr_own on public.pin_recovery for select using (uid = auth.uid());
revoke all on public.pin_reset_tries from anon, authenticated;

create or replace function public.set_recovery(q text, ans text) returns boolean
language plpgsql security definer set search_path = public, extensions as $$
declare ph text;
begin
  if auth.uid() is null or length(coalesce(trim(ans),'')) < 2 or length(coalesce(q,'')) < 3 then return false; end if;
  select phone into ph from profiles where id = auth.uid();
  insert into pin_recovery(uid, phone, q, ans_hash, updated_at)
    values (auth.uid(), ph, q, extensions.crypt(lower(trim(ans)), extensions.gen_salt('bf')), now())
  on conflict (uid) do update set phone = excluded.phone, q = excluded.q, ans_hash = excluded.ans_hash, updated_at = now();
  return true;
end $$;

create or replace function public.recovery_q(ph text) returns text
language sql security definer set search_path = public as $$
  select q from pin_recovery where phone = ph limit 1
$$;

create or replace function public.reset_pin(ph text, ans text, newpass text) returns text
language plpgsql security definer set search_path = public, extensions as $$
declare r pin_recovery%rowtype; n int;
begin
  select count(*) into n from pin_reset_tries where phone = ph and ok = false and at > now() - interval '24 hours';
  if n >= 5 then return 'locked'; end if;
  select * into r from pin_recovery where phone = ph limit 1;
  if not found then return 'noq'; end if;
  if r.ans_hash <> extensions.crypt(lower(trim(ans)), r.ans_hash) then
    insert into pin_reset_tries(phone, ok) values (ph, false); return 'wrong';
  end if;
  if newpass is null or length(newpass) < 8 then return 'bad'; end if;
  update auth.users set encrypted_password = extensions.crypt(newpass, extensions.gen_salt('bf')), updated_at = now() where id = r.uid;
  insert into pin_reset_tries(phone, ok) values (ph, true);
  return 'ok';
end $$;

revoke all on function public.reset_pin(text,text,text) from public;
grant execute on function public.reset_pin(text,text,text) to anon, authenticated;
grant execute on function public.recovery_q(text) to anon, authenticated;
grant execute on function public.set_recovery(text,text) to authenticated;
grant select on public.pin_recovery to authenticated;
