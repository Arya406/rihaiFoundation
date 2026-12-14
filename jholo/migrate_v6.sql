-- Jholo v6: Private Vault (folders, private photos/videos/docs/notes, locked chats)
create table if not exists public.vault(
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  folder text not null default 'Personal',
  kind text not null default 'note',
  media_url text, file_name text, body text, peer uuid,
  created_at timestamptz not null default now());
alter table public.vault enable row level security;
drop policy if exists "vault owner" on public.vault;
create policy "vault owner" on public.vault for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update, delete on public.vault to authenticated;
create index if not exists vault_user_idx on public.vault(user_id, folder);
