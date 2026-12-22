# CampusKit BD — Roadmap

## Problem

Bangladeshi campus clubs run on scattered chats, sheets and memory.
Captions, press releases, member lists, meeting decisions and deadlines
live in different places. Every tenure change loses knowledge.

CampusKit BD puts the whole club process in one mobile-first toolkit.

## Locked scope

Eight tabs:

1. Caption Studio — Bangla, English and Banglish captions
2. PR Dashboard — press release builder, coverage tracker, post calendar
3. Event Planner — checklist generator and wing tasks
4. Member Manager — wings, roles, privacy-safe contacts
5. Meeting Tools — agenda, minutes, action items
6. Document Vault — constitution, templates, handover notes
7. Opportunity Board — ambassador, fellowship and competition deadlines
8. AI Tools for Clubs — Grok first, then tools by task

Skipped for now: Finance Tracker, AI Workshop Pack, Handover Report.

Personalisation: the dashboard shows all eight tools. Each user picks
3–6 tabs for the bottom navigation bar. The rest stay on the dashboard.

Onboarding: Welcome → club → wing/department → role
(Governing Body / Assistant Director / Executive / Associate) →
name, phone, email → pick bottom-bar tabs.

## Privacy rule

Governing body completes the member list.

- Male members: name, role, wing and phone shown to club members.
- Female members: name, role, wing and email at most.
  Phone is always hidden by default.
- A female member may opt in to governing-body-only phone visibility.
- In live mode this is enforced by Supabase row-level security,
  not only by the interface. See `supabase/schema.sql`.

## v1 — demo-ready (this release)

- Static web app: HTML, CSS, vanilla JavaScript. No build step.
- Works offline. Demo data saved in `localStorage`.
- All eight tabs functional at a basic add/list/delete level.
- Caption template engine: event type, tone, language, three options, copy.
- Press release builder with copy and `.txt` download.
- Customisable bottom navigation, saved per browser.
- Interactive onboarding flow.
- Light and dark themes with strong contrast.
- Supabase schema and exact setup guide included, not required for demo.

Difficulty: medium. Token cost: one focused build session.

## v2 — live club mode

- Supabase Auth (email magic link).
- Replace `localStorage` with Postgres queries.
- Club creation and member invite/claim flow.
- Role-based permissions in the interface, matching RLS.
- Real-time updates for tasks, posts and opportunities.
- AI caption generation with a user-supplied API key,
  Grok as the first suggested provider.

Difficulty: medium-hard. Main risk is auth and invite edge cases,
not the interface.

## v3 — growth

- Multiple clubs per user.
- Handover report generator.
- Finance tracker for treasury wings.
- AI workshop pack for teaching members.
- Analytics: posts published, coverage earned, tasks completed.
- Bangla interface toggle.

## Architecture

```text
index.html   structure for dashboard + eight tabs + onboarding
styles.css   mobile-first design, light/dark, bottom navigation
data.js      fictional demo seed data + AI tools list
app.js       state, rendering, caption templates, privacy display rule
config.js    Supabase URL + anon key placeholders (exact field labels)
supabase/    schema.sql with RLS + step-by-step setup README
```

Live architecture: static hosting (GitHub Pages) + Supabase free tier
(Postgres, Auth, row-level security). Comfortable for a few clubs with
50–100 members each at zero cost. Payment only becomes relevant at
thousands of active users.

## Author

Mehrab Hossan Shawon — BBA in Human Resource Management,
University of Chittagong. PR and content roles across campus clubs
informed every template in this toolkit.
