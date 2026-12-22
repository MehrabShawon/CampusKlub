# Supabase setup for Campus Klub

Demo mode needs none of this. Do this only when you want live club data
shared between 50–100 members. Free tier is enough at that scale.

## Exact steps

1. Go to https://supabase.com and sign in.
2. Click **New project**.
3. Field **Name**: type `campus-klub`
4. Field **Database password**: generate one and save it in your password manager.
   You do not paste this into the app.
5. Field **Region**: pick the closest region offered.
6. Click **Create new project** and wait for it to finish.
7. Left sidebar: **SQL Editor** → **New query**.
8. Open `supabase/schema.sql` from this repo, copy the whole file, paste it, click **Run**.
   Expected result: success, no errors.
9. Left sidebar: **Project Settings** → **API**.
10. Copy field **Project URL**.
11. Open `config.js` in this repo. Replace `PASTE_SUPABASE_PROJECT_URL_HERE`
    with that URL. Keep the quotation marks.
12. Back in Supabase, copy field **anon public** key.
13. In `config.js`, replace `PASTE_SUPABASE_ANON_PUBLIC_KEY_HERE`
    with that key. Keep the quotation marks.
14. Never paste the **service_role** key into the app. It bypasses privacy rules.

## What the schema protects

- Phone numbers are stored in `member_contacts`, separate from the member list.
- Row-level security hides a female member's phone row from everyone except
  herself, unless she opts in to governing-body visibility.
- This is enforced by the database, not only by hiding a button in the app.

## Still to build for live mode (v2)

- Supabase Auth sign-in screens (email magic link recommended).
- Replace `localStorage` reads/writes in `app.js` with Supabase queries.
- Club invite flow: governing body adds members, members claim their row.

## v2.0 live sync — 3 steps for Shawon

The app is ready. Only your free Supabase project is missing.
No credentials are built in; you paste two values once, in the app.

1. Create the project: https://supabase.com → New project →
   Name `campus-klub`, generate a database password (save it,
   never paste it in the app), closest region, Create.
   Then SQL Editor → New query → paste all of `supabase/schema.sql`
   → Run. Also Authentication → Providers → Email: turn OFF
   "Confirm email" so club members can sign in right away.
2. Copy two values: Project Settings → API →
   **Project URL** and **anon public** key.
   In Campus Klub: Settings → Live sync → paste URL, paste anon
   key, tap **Save server**. Never paste the service_role key.
3. In the app: email + password → Create account → Sign in →
   club name + your name → **Create club**. Share the 6-letter
   join code. Members install the app, paste the same URL + anon
   key, create account, sign in, paste code → **Join club**.
   After that, changes sync within about 12 seconds.

Privacy: female phone numbers are removed before upload and
never reach the server. Row-level security means only club
members can read or write the shared workspace. Offline edits
stay on the device and upload when back online.

## v2.0.1 — server baked in, one-time fix

Project `campus-klub` exists and its URL + anon key are baked
into `config.js`. Confirm email is OFF. The project already had
profiles/clubs/club_members/events/posts, so run
`supabase/fix-live-sync.sql` once in the SQL Editor: it only adds
`clubs.join_code`, `ck_members`, `ck_workspaces`, the
create_club/join_club functions and their row-level security.
After that, members just create an account and create/join a club.
