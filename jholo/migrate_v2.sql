-- Jholo v2: rich messages, ticks, last seen, kids mode
alter table public.messages add column if not exists kind text default 'text';
alter table public.messages add column if not exists file_name text;
alter table public.messages add column if not exists lat double precision;
alter table public.messages add column if not exists lng double precision;
alter table public.messages add column if not exists reply_to bigint references public.messages(id) on delete set null;
alter table public.messages add column if not exists read_at timestamptz;
alter table public.profiles add column if not exists last_seen timestamptz;
alter table public.profiles add column if not exists kids boolean default false;
revoke update on public.messages from authenticated;
grant update (read_at) on public.messages to authenticated;
drop policy if exists "mark read" on public.messages;
create policy "mark read" on public.messages for update to authenticated using (receiver = auth.uid()) with check (receiver = auth.uid());
alter table public.messages replica identity full;
update storage.buckets set file_size_limit = 52428800, allowed_mime_types = null where id = 'media';
