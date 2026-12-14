-- Jholo v5: Web Push (notifications when the app is closed)
create table if not exists public.push_subs (
  endpoint text primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);
alter table public.push_subs enable row level security;
drop policy if exists "own subs insert" on public.push_subs;
drop policy if exists "own subs delete" on public.push_subs;
drop policy if exists "own subs select" on public.push_subs;
drop policy if exists "own subs update" on public.push_subs;
create policy "own subs insert" on public.push_subs for insert to authenticated with check (user_id = auth.uid());
create policy "own subs update" on public.push_subs for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
create policy "own subs select" on public.push_subs for select to authenticated using (user_id = auth.uid());
create policy "own subs delete" on public.push_subs for delete to authenticated using (user_id = auth.uid());
grant select, insert, update, delete on public.push_subs to authenticated;
create extension if not exists pg_net;
create or replace function public.notify_push() returns trigger language plpgsql security definer set search_path = public as $$
begin
  perform net.http_post(
    url := 'https://wegewvhliosluhbebgof.supabase.co/functions/v1/push',
    body := jsonb_build_object('message_id', new.id),
    headers := '{"Content-Type":"application/json"}'::jsonb
  );
  return new;
end $$;
drop trigger if exists messages_push on public.messages;
create trigger messages_push after insert on public.messages for each row execute function public.notify_push();
