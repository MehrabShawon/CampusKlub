# Supabase setup for CampusKit BD

Demo mode needs none of this. Do this only when you want live club data
shared between 50–100 members. Free tier is enough at that scale.

## Exact steps

1. Go to https://supabase.com and sign in.
2. Click **New project**.
3. Field **Name**: type `campuskit-bd`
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
