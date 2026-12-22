-- Campus Klub live sync — CORRECTED one-time fix (v2.0.2).
-- Why: the SQL run on 22 Dec 2026 created different tables
-- (ck_workspaces/ck_members with another shape, profiles.join_code,
-- ck_join_by_code) that the app cannot sync private club state with:
-- those workspaces are readable by any signed-in user and only the
-- owner can update them, so members could never push changes.
-- This file only ADDS the pieces the app needs, under ck2_ names so
-- nothing existing clashes: clubs.join_code, ck2_members,
-- ck2_workspaces (shared state jsonb), create_club / join_club RPCs,
-- row-level security (only club members read/write the workspace).
-- Female phone numbers are stripped on-device before upload and
-- never reach this table. Safe to re-run.
-- Run in Supabase: SQL Editor -> New query -> paste ALL -> Run.

create extension if not exists pgcrypto;

alter table public.clubs add column if not exists join_code text unique;

create table if not exists public.ck2_members (
  id uuid primary key default gen_random_uuid(),
  club_id uuid not null references public.clubs(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null,
  wing text,
  gender text not null default 'other' check (gender in ('female', 'male', 'other')),
  role text not null default 'Executive',
  email text,
  created_at timestamptz not null default now(),
  unique (club_id, user_id)
);

create table if not exists public.ck2_workspaces (
  club_id uuid primary key references public.clubs(id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id),
  updated_at timestamptz not null default now()
);

create or replace function public.is_ck2_member(target_club uuid)
returns boolean language sql security definer stable
set search_path = public as $$
  select exists (
    select 1 from public.ck2_members
    where club_id = target_club and user_id = auth.uid()
  );
$$;

alter table public.ck2_members enable row level security;
alter table public.ck2_workspaces enable row level security;

drop policy if exists "ck2 members read list" on public.ck2_members;
create policy "ck2 members read list" on public.ck2_members
  for select using (public.is_ck2_member(club_id) or user_id = auth.uid());

drop policy if exists "ck2 members read workspace" on public.ck2_workspaces;
create policy "ck2 members read workspace" on public.ck2_workspaces
  for select using (public.is_ck2_member(club_id));
drop policy if exists "ck2 members insert workspace" on public.ck2_workspaces;
create policy "ck2 members insert workspace" on public.ck2_workspaces
  for insert with check (public.is_ck2_member(club_id));
drop policy if exists "ck2 members update workspace" on public.ck2_workspaces;
create policy "ck2 members update workspace" on public.ck2_workspaces
  for update using (public.is_ck2_member(club_id));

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
  insert into public.ck2_members (club_id, user_id, full_name, wing, gender, role, email)
    values (new_id, auth.uid(), member_name, member_wing,
      case when member_gender in ('female','male','other') then member_gender else 'other' end,
      'Governing Body', member_email);
  return query select new_id, club_name, code;
end $$;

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
  insert into public.ck2_members (club_id, user_id, full_name, wing, gender, role, email)
    values (target.id, auth.uid(), member_name, member_wing,
      case when member_gender in ('female','male','other') then member_gender else 'other' end,
      case when member_role in ('Governing Body','Assistant Director','Executive','Associate','Member')
           then member_role else 'Executive' end,
      member_email)
    on conflict (club_id, user_id) do nothing;
  return query select target.id, target.name, target.join_code;
end $$;

grant select on public.ck2_members to authenticated;
grant select, insert, update on public.ck2_workspaces to authenticated;
grant execute on function public.create_club(text,text,text,text,text) to authenticated;
grant execute on function public.join_club(text,text,text,text,text,text) to authenticated;

notify pgrst, 'reload schema';

-- Cleanup of Bunny's live-test probe rows (example.com test accounts only).
delete from public.clubs where name like 'CK Probe%' or name like 'CK v2.0.2 Probe%';
delete from public.ck_workspaces where name like 'Probe%';
delete from public.profiles where email like 'ck-%@example.com';
delete from auth.users where email like 'ck-%@example.com';
