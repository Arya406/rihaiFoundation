-- Jholo sample — database setup. Paste into Supabase > SQL Editor and Run once.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  name text not null,
  phone text unique not null,
  district text,
  avatar_url text,
  created_at timestamptz default now()
);

create table if not exists public.messages (
  id bigint generated always as identity primary key,
  sender uuid not null references public.profiles(id) on delete cascade,
  receiver uuid not null references public.profiles(id) on delete cascade,
  body text,
  media_url text,
  created_at timestamptz default now()
);
create index if not exists messages_pair on public.messages (sender, receiver, created_at);

create table if not exists public.posts (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  caption text,
  media_url text,
  created_at timestamptz default now()
);

create table if not exists public.likes (
  post_id bigint references public.posts(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete cascade,
  primary key (post_id, user_id)
);

create table if not exists public.comments (
  id bigint generated always as identity primary key,
  post_id bigint not null references public.posts(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz default now()
);

create table if not exists public.stories (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  media_url text not null,
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;
alter table public.messages enable row level security;
alter table public.posts    enable row level security;
alter table public.likes    enable row level security;
alter table public.comments enable row level security;
alter table public.stories  enable row level security;

-- Everyone who is signed in can see people, posts, likes, comments and stories.
create policy "read profiles" on public.profiles for select to authenticated using (true);
create policy "own profile"   on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "edit profile"  on public.profiles for update to authenticated using (id = auth.uid());

-- Messages: only the two people in the chat can read them.
create policy "read my messages" on public.messages for select to authenticated using (auth.uid() in (sender, receiver));
create policy "send message"     on public.messages for insert to authenticated with check (sender = auth.uid());
create policy "delete my message" on public.messages for delete to authenticated using (sender = auth.uid());

create policy "read posts"   on public.posts for select to authenticated using (true);
create policy "add post"     on public.posts for insert to authenticated with check (user_id = auth.uid());
create policy "delete post"  on public.posts for delete to authenticated using (user_id = auth.uid());

create policy "read likes"   on public.likes for select to authenticated using (true);
create policy "like"         on public.likes for insert to authenticated with check (user_id = auth.uid());
create policy "unlike"       on public.likes for delete to authenticated using (user_id = auth.uid());

create policy "read comments" on public.comments for select to authenticated using (true);
create policy "comment"       on public.comments for insert to authenticated with check (user_id = auth.uid());
create policy "delete comment" on public.comments for delete to authenticated using (user_id = auth.uid());

create policy "read stories" on public.stories for select to authenticated using (created_at > now() - interval '24 hours');
create policy "add story"    on public.stories for insert to authenticated with check (user_id = auth.uid());
create policy "delete story" on public.stories for delete to authenticated using (user_id = auth.uid());

-- Live chat updates
alter publication supabase_realtime add table public.messages;

-- Photos and videos
insert into storage.buckets (id, name, public) values ('media', 'media', true) on conflict (id) do nothing;
create policy "upload own media" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "list own media" on storage.objects for select to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
create policy "delete own media" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);

-- "Delete my account": removes the user and, through the cascades above, all their data.
create or replace function public.delete_me() returns void
language sql security definer set search_path = public as $$
  delete from auth.users where id = auth.uid();
$$;
revoke all on function public.delete_me() from public;
grant execute on function public.delete_me() to authenticated;

-- Data API access for signed-in users (row level security above still decides which rows).
grant usage on schema public to anon, authenticated;
grant select, insert, update, delete on public.profiles, public.messages, public.posts, public.likes, public.comments, public.stories to authenticated;
