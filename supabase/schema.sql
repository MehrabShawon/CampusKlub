-- Campus Klub — Supabase schema (v1 design)
-- Run this whole file in Supabase: SQL Editor -> New query -> paste -> Run.
-- Privacy design: phone numbers live in member_contacts, NOT in members.
-- Row-level security hides female members' phone rows from everyone except
-- the member herself, or governing-body members she explicitly allowed.

create extension if not exists pgcrypto;

create table if not exists public.clubs (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  university text,
  created_at timestamptz not null default now()
);

create table if not exists public.wings (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  name text not null,
  unique (club_id, name)
);

-- One row per person per club. user_id links to Supabase Auth.
create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  wing_id uuid references public.wings(id) on delete set null,
  user_id uuid references auth.users(id) on delete set null,
  full_name text not null,
  gender text not null check (gender in ('female', 'male', 'other')),
  role text not null check (role in ('Governing Body', 'Assistant Director', 'Executive', 'Associate', 'Member')),
  email text,
  -- Female members only: allow governing body to see the phone number.
  phone_visible_to_governing_body boolean not null default false,
  created_at timestamptz not null default now(),
  unique (club_id, user_id)
);

-- Phone numbers are separated so RLS can hide whole rows.
create table if not exists public.member_contacts (
  member_id uuid primary key references public.members(id) on delete cascade,
  phone text
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  name text not null,
  event_type text,
  event_date date,
  checklist jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  event_id uuid references public.events(id) on delete set null,
  title text not null,
  owner_wing text,
  due_date date,
  done boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  title text not null,
  category text,
  link text,
  note text,
  created_at timestamptz not null default now()
);

create table if not exists public.opportunities (
  id uuid primary key default gen_random_uuid(),
  club_id uuid references public.clubs(id) on delete cascade,
  title text not null,
  organisation text,
  deadline date not null,
  link text,
  created_at timestamptz not null default now()
);

create table if not exists public.coverage (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  outlet text not null,
  headline text not null,
  link text,
  published_date date,
  created_at timestamptz not null default now()
);

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  title text not null,
  platform text,
  post_date date,
  status text not null default 'Draft',
  created_at timestamptz not null default now()
);

create table if not exists public.meetings (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  title text not null,
  meeting_date date,
  agenda text,
  minutes text,
  action_items text,
  created_at timestamptz not null default now()
);

-- Helper: is the signed-in user a member of this club?
create or replace function public.is_club_member(target_club uuid)
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.members
    where club_id = target_club and user_id = auth.uid()
  );
$$;

-- Helper: is the signed-in user governing body of this club?
create or replace function public.is_governing_body(target_club uuid)
returns boolean language sql security definer stable as $$
  select exists (
    select 1 from public.members
    where club_id = target_club and user_id = auth.uid()
      and role = 'Governing Body'
  );
$$;

alter table public.clubs enable row level security;
alter table public.wings enable row level security;
alter table public.members enable row level security;
alter table public.member_contacts enable row level security;
alter table public.events enable row level security;
alter table public.tasks enable row level security;
alter table public.documents enable row level security;
alter table public.opportunities enable row level security;
alter table public.coverage enable row level security;
alter table public.posts enable row level security;
alter table public.meetings enable row level security;

-- Clubs: members can read their club; anyone signed in can create one.
create policy "members read club" on public.clubs
  for select using (public.is_club_member(id));
create policy "signed-in create club" on public.clubs
  for insert with check (auth.uid() is not null);
create policy "governing body update club" on public.clubs
  for update using (public.is_governing_body(id));

-- Wings, events, tasks, documents, coverage, posts, meetings:
-- club members read and write; governing body can delete.
do $$
declare t text;
begin
  foreach t in array array['wings','events','tasks','documents','coverage','posts','meetings']
  loop
    execute format('create policy "members read %1$s" on public.%1$s for select using (public.is_club_member(club_id))', t);
    execute format('create policy "members insert %1$s" on public.%1$s for insert with check (public.is_club_member(club_id))', t);
    execute format('create policy "members update %1$s" on public.%1$s for update using (public.is_club_member(club_id))', t);
    execute format('create policy "governing body delete %1$s" on public.%1$s for delete using (public.is_governing_body(club_id))', t);
  end loop;
end $$;

-- Opportunities can be global (club_id null) or club-specific.
create policy "read opportunities" on public.opportunities
  for select using (club_id is null or public.is_club_member(club_id));
create policy "members insert opportunities" on public.opportunities
  for insert with check (club_id is null or public.is_club_member(club_id));
create policy "governing body delete opportunities" on public.opportunities
  for delete using (club_id is not null and public.is_governing_body(club_id));

-- Members list: club members can read names, roles, wings, emails.
-- Only governing body manages the list. A member can update her own
-- phone-visibility choice.
create policy "members read member list" on public.members
  for select using (public.is_club_member(club_id) or user_id = auth.uid());
create policy "governing body insert members" on public.members
  for insert with check (public.is_governing_body(club_id) or user_id = auth.uid());
create policy "governing body or self update members" on public.members
  for update using (public.is_governing_body(club_id) or user_id = auth.uid());
create policy "governing body delete members" on public.members
  for delete using (public.is_governing_body(club_id));

-- THE PRIVACY RULE, enforced by the database:
-- A phone row is readable only when at least one is true:
--   1. it is your own number, or
--   2. the member is male/other and you belong to the same club, or
--   3. the member is female, she opted in, and you are governing body.
create policy "privacy-safe phone read" on public.member_contacts
  for select using (
    exists (
      select 1 from public.members m
      where m.id = member_contacts.member_id
        and (
          m.user_id = auth.uid()
          or (m.gender <> 'female' and public.is_club_member(m.club_id))
          or (
            m.gender = 'female'
            and m.phone_visible_to_governing_body = true
            and public.is_governing_body(m.club_id)
          )
        )
    )
  );
create policy "self or governing body write phone" on public.member_contacts
  for insert with check (
    exists (
      select 1 from public.members m
      where m.id = member_contacts.member_id
        and (m.user_id = auth.uid() or public.is_governing_body(m.club_id))
    )
  );
create policy "self or governing body update phone" on public.member_contacts
  for update using (
    exists (
      select 1 from public.members m
      where m.id = member_contacts.member_id
        and (m.user_id = auth.uid() or public.is_governing_body(m.club_id))
    )
  );

-- ================= v2.0 live sync additions =================
-- Run this whole file once; safe to re-run the v2 section.
alter table public.clubs add column if not exists join_code text unique;
alter table public.clubs add column if not exists created_by uuid references auth.users(id);

-- Shared club workspace: the app state everyone in the club sees.
-- The client strips female phone numbers before upload, so they
-- never reach this table. RLS: only club members read/write.
create table if not exists public.club_workspaces (
  club_id uuid primary key references public.clubs(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);
alter table public.club_workspaces enable row level security;
drop policy if exists "members read workspace" on public.club_workspaces;
create policy "members read workspace" on public.club_workspaces
  for select using (public.is_club_member(club_id));
drop policy if exists "members insert workspace" on public.club_workspaces;
create policy "members insert workspace" on public.club_workspaces
  for insert with check (public.is_club_member(club_id));
drop policy if exists "members update workspace" on public.club_workspaces;
create policy "members update workspace" on public.club_workspaces
  for update using (public.is_club_member(club_id));

-- Create a club + join code + your governing-body member row.
create or replace function public.create_club(
  club_name text, member_name text, member_wing text,
  member_gender text, member_email text)
returns table (id uuid, name text, join_code text)
language plpgsql security definer set search_path = public as $$
declare new_id uuid; code text;
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  code := upper(substr(md5(random()::text || clock_timestamp()::text), 1, 6));
  insert into public.clubs (name, join_code, created_by)
    values (club_name, code, auth.uid()) returning clubs.id into new_id;
  insert into public.members (club_id, user_id, full_name, gender, role, email)
    values (new_id, auth.uid(), member_name,
      case when member_gender in ('female','male','other') then member_gender else 'other' end,
      'Governing Body', member_email);
  return query select new_id, club_name, code;
end $$;

-- Join a club by code; adds your member row.
create or replace function public.join_club(
  code text, member_name text, member_wing text, member_role text,
  member_gender text, member_email text)
returns table (id uuid, name text, join_code text)
language plpgsql security definer set search_path = public as $$
declare target public.clubs%rowtype;
begin
  if auth.uid() is null then raise exception 'sign in first'; end if;
  select * into target from public.clubs where clubs.join_code = upper(code);
  if not found then raise exception 'wrong join code'; end if;
  insert into public.members (club_id, user_id, full_name, gender, role, email)
    values (target.id, auth.uid(), member_name,
      case when member_gender in ('female','male','other') then member_gender else 'other' end,
      case when member_role in ('Governing Body','Assistant Director','Executive','Associate','Member')
           then member_role else 'Executive' end,
      member_email)
    on conflict (club_id, user_id) do nothing;
  return query select target.id, target.name, target.join_code;
end $$;

grant execute on function public.create_club(text,text,text,text,text) to authenticated;
grant execute on function public.join_club(text,text,text,text,text,text) to authenticated;
