# Campus Klub

A free toolkit for campus clubs anywhere in the world — captions, PR, events,
members, meetings, documents, opportunities and AI tools in one place.

Built from scratch by **Mehrab Hossan Shawon**, BBA in Human Resource
Management at the University of Chittagong, from real club PR and
content work.

## Quick start (any club, anywhere)

1. **Club lead:** open the app, follow setup, create an account
   (email + password), tap **Create club**. You get a 6-letter code.
2. **Members:** install the app, create an account, type the code,
   tap **Join club**.
3. **Work together:** add members, events, tasks, posts and notices.
   Everyone sees updates in about 12 seconds. Offline edits upload
   when you are back online.
4. **Roles in plain words:** President / Lead runs the club,
   Secretary keeps notes and the member list, Treasurer handles
   money, Team Lead runs one team, Member joins and does tasks.
5. **Sample data** is only for exploring. Clear it in
   Settings → Your data → Clear sample data before real use.

No server setup for users: the live server is built into the app.
Dates use your device language and timezone.

## The problem

Campus clubs run on scattered group chats, sheets and memory.
When a tenure ends, templates, contacts and lessons disappear with it.
Club teams spend hours on repetitive captions, press releases,
checklists and deadline tracking.

## Features

- **Captions** — Bangla, English and Banglish captions by event
  type and tone. Three options, one-tap copy.
- **PR** — press release builder with download, media
  coverage tracker, and a post calendar.
- **Events** — instant checklists for orientation, workshops,
  competitions, seminars and socials, plus team tasks.
- **Members** — teams and plain roles with a privacy rule:
  female members' phone numbers are always hidden by default,
  with optional club-lead-only visibility chosen by the member.
- **Meetings** — agenda, minutes and action items in one record,
  carried-forward actions reviewed first, copy-ready readback.
- **Load check + role cards** — open tasks per person with
  one-tap rebalancing, and one-page role cards with a named
  backup for every key role.
- **Dues** — who paid, who has not, copy-ready reminders, and
  one-tap banking of the collected amount into Budget.
- **Welcome tracker + quiet members** — new members get a welcome,
  a named buddy and a first small task on a clock; members who stop
  coming get a kind personal check-in, never a group call-out.
- **Expected turnout** — plan food and seats for how many will
  actually come, not the sign-up list, with a day-before reminder
  that makes cancelling easy.
- **Shout-outs, debriefs, must-see** — specific timely thanks
  with a fairness check, a 5-minute Keep / Stop / Start debrief
  after every event, and must-see updates that stay pinned until
  everyone taps Got it, reminding only those still waiting.
- **Approvals, shifts, suggestion box** — posts move Draft →
  In review → Approved → Posted with one named approver and a
  review-by date; every event has a volunteer shift roster with
  visible gaps and double-booking warnings; members can send
  truly anonymous suggestions that leaders triage and answer
  with "You asked, we did".
- **Sponsors, busy weeks, photo consent** — every sponsor or
  partner has one named owner, the promise in writing, a next
  follow-up date and thank-you/report steps; members mark exam
  and busy periods so Load check routes work around them; each
  event tracks who holds the photos, who asked not to be
  posted, and only unlocks "ready to post" when collection and
  consent are both done.
- **Documents** — constitution, templates and handover notes.
- **Opportunities** — campus ambassador, fellowship and
  competition deadlines with days-left badges.
- **AI Tools** — tools by task: writing, design, research,
  video and slides. Bring your own free AI key.
- **Venue bookings + training** — room requests to admin
  tracked to approval with follow-up dates, and members
  teaching members with trainers, seats and sign-ups.
- **Speakers, event-day checklist, skills** — guest speakers
  tracked from invite to thank-you, a room/AV/tech checklist
  per event, and a searchable who-can-help skill directory.
- **Term planner, speaker materials, help requests** — the
  whole term from recruitment to handover with dates, owners
  and countdowns; speaker bio, photo, consent and slides
  ticked off as they arrive; and skill help-requests members
  can volunteer for and close.

Personal touch: pick your 3–6 most-used tabs for the bottom
navigation bar. A PR executive and a General Secretary see different
home bars in the same app.

## v1.1 polish

Minimal campus-mark icon, SVG tool icons with coloured tiles,
structured dashboard with hero stats, floating bottom navigation,
member avatars, empty states and onboarding progress — same 8 tools,
same privacy rule, stronger alignment and contrast in light/dark.

## v1.2 deep polish

Research-informed original patterns from modern club/team products:
global search (Ctrl/Cmd-K), quick actions and floating Quick Add,
club-pulse metrics with task donut and wing-workload bars, a 7-day
coming-up calendar, noticeboard announcements, interactive club polls,
recent-activity timeline, richer gradient tool cards with counts, and
micro-interactions throughout. Tools also gained saved captions,
interactive event checklists with progress and RSVP, member wing
filters and stats, document/AI search and filters, saved opportunities,
favourite AI tools, post-status filters, and one-tap conversion of
meeting action items into tasks. Same 8 tools, onboarding, offline
mode and female-phone privacy rule.

## v1.3 visual systems

Per-tool gradient summary banners with live mini-charts, Focus Today
checklist, club-health score, event month calendar and countdowns,
caption template shortcuts, featured Grok card, confetti/haptic
micro-interactions, privacy-safe workspace export/import, and PWA
manifest/service-worker offline support for the web version.

## Live demo

Open `index.html` in any browser. No build step, no server needed.
Demo data is fictional and saved only in your browser.

To publish free with GitHub Pages:

1. Push this repo to GitHub.
2. Repo **Settings** → **Pages**.
3. Source: **Deploy from a branch**, branch `main`, folder `/ (root)`.
4. Save. Your demo link appears on that page within a minute or two.

<!-- Screenshots: add dashboard, Captions and Members
     screenshots here after first deploy. -->

## Tech

- HTML, CSS, vanilla JavaScript — no framework, no build step.
- `localStorage` demo state in v1.
- Supabase (Postgres + Auth + row-level security) designed for live
  club mode: schema and setup guide in [`supabase/`](supabase/).
  Free tier comfortably serves clubs of 50–100 members.
- Mobile-first, bottom navigation, light/dark themes with strong
  contrast for readability.

## Privacy

Member safety is a feature, not an afterthought. In live mode,
phone numbers live in a separate table and row-level security hides
female members' numbers at the database level — even a modified
client cannot read what the policy does not return.

## Roadmap

See [ROADMAP.md](ROADMAP.md): v1 demo, v2 live Supabase mode with
auth and invites, v3 handover reports, finance and analytics.

## Author

Mehrab Hossan Shawon — HRM student, PR and content practitioner,
campus club executive. Campus Klub is an original project;
templates are written from club experience, not copied.

## License

MIT — see [LICENSE](LICENSE).

## Phone apps

- **Android:** `campus-klub-v2.2.0.apk` in Releases — offline WebView
  shell (`android/`), same 8 tabs, onboarding and privacy rules,
  data saved on-device. Build: `android/build-apk.sh`.
- **iOS:** SwiftUI/WKWebView shell in `ios/` with build steps.
  Apple requires macOS + Xcode to build/sign, so no signed .ipa
  is attached here.

Repository: https://github.com/MehrabShawon/CampusKlub
Live demo (GitHub Pages): https://mehrabshawon.github.io/CampusKlub/

## v1.4.0 — Material 3 theme

- Google Material 3 design language, original implementation: colour roles
  (primary / secondary / tertiary / surface containers / outline), tonal
  surfaces, elevation, shape scale, typography scale.
- Navigation bar with active indicator pill, primary-container FAB,
  filter chips, outlined text fields, bottom sheets with drag handle,
  snackbar, ripple state layers and M3 motion easing.
- Appearance picker: blue / violet / teal / rose seed colours recolour
  the whole app in light and dark, saved on device.

## v1.5.0 — simple text

- Short headers everywhere: Captions, PR, Events, Members,
  Meetings, Documents, Opportunities, AI Tools.
- Short labels, buttons, empty states and onboarding.
- No filler. Same tools, same privacy rule.

## v1.6.0 — short Home, Settings, AI list fix

- Home is short now: hero, Today, Tools.
- New Settings view (gear, top bar): Profile and Setup,
  Appearance (dark/light + seed colour), Bottom bar picker,
  Your data (export / import / reset), About, and the Club
  sections (Quick add, Overview, Coming up, Notices, Poll, Recent).
- Fixed: AI Tools list was empty. A line break after `return`
  made every AI card render as nothing. List shows again,
  Grok first, with explicit category tags per tool so the
  Design / Research / Video / Slides / Writing / Saved
  filters are exact.

## v1.7.0 — icons for the AIs

- Every AI tool has its own minimal icon, drawn as an original
  SVG glyph in brand-ish colours (no copied logos): Grok orbit,
  Canva shapes, NotebookLM notebook, CapCut scissors, Gamma
  slides, Perplexity compass.
- Other cards got small icon tiles too: coverage, posts, events,
  tasks, meetings, documents and opportunities. Members keep
  initial avatars; tool, quick-action, timeline and search
  cards already had icons.
- Fixed: header hidden under the Android status bar
  (edge-to-edge on targetSdk 35). Native window insets now feed
  CSS safe-area padding for the top bar, bottom nav, FAB and
  toast; status-bar icons follow the light/dark theme.
- Back button fixed: sheets close first, then back returns to
  the previous tab/view instead of jumping Home. Back at Home
  minimises the app.
- Settings simplified: Profile, Bottom bar, Appearance and
  Your data only. Club sections (Quick add, Overview, Coming
  up, Notices, Poll, Recent) moved to their own Club view,
  opened from one card under Tools on Home. About card removed;
  version line is a small footer.

## v1.7.1 — actual AI icons

- AI Tools now use the actual brand icons for Grok, Canva,
  NotebookLM, CapCut, Gamma and Perplexity, embedded locally
  as small SVGs so they work offline with no hotlinking.
  Sources: Gamma official favicon (static.gamma.app),
  NotebookLM and Perplexity via Simple Icons, Grok, Canva
  and CapCut via IconPik.
- All brand names and logos are trademarks of their owners,
  shown for identification only (nominative use). Campus Klub
  is not affiliated with or endorsed by them.

## v1.8.0 — new app icon

- New minimal Campus Klub icon: club members under a campus
  roof, white and yellow on a blue-to-teal gradient. Readable
  at small sizes.
- Updated everywhere: Android launcher (all densities plus
  adaptive icon with safe-zone foreground), favicon,
  `icon.svg` / `icon-192.png` / `icon-512.png`, and the
  in-app logo in the header and onboarding.

## v1.9.0 — frosted glass

- Frosted glass all over the UI: translucent surfaces with
  backdrop blur and saturation, subtle white borders and top
  highlights, soft shadows, over a layered aurora gradient
  backdrop with slowly drifting colour orbs.
- Glass on cards, tool cards, top bar, bottom nav, sheets,
  search, chips, buttons, fields, badges, calendar, FAB,
  toast and the hero stat panels. Light and dark, all seed
  colours; text contrast kept strong (dark text on light
  glass, light text on dark glass).
- Fallback: browsers/WebViews without backdrop-filter get
  near-opaque surfaces with the same layout, and reduced-
  transparency preference is respected.
- Fonts: Audiowide for headers, Google Sans for body text,
  bundled as local TTF files in `fonts/` (offline, no webfont
  loading). Audiowide is under the SIL Open Font License.
  Google Sans files carry "Copyright 2025 The Google Sans
  Project Authors (github.com/googlefonts/googlesans)" —
  verify the current Google Sans licence before any
  commercial distribution.

## v2.0.0 — live sync (server)

- Settings → Live sync: paste Supabase URL + anon key, create
  account, create club, share the 6-letter join code. Members
  join with the code and see changes within about 12 seconds
  (polling + push on every edit, retry when back online).
- Server: Supabase free tier, `supabase/schema.sql` — clubs,
  members, shared workspace, row-level security so only club
  members read/write. Female phone numbers are stripped on
  the device before upload and never reach the server.
- Offline fallback: everything keeps working locally; sync
  resumes automatically. Setup: `supabase/README.md`.

## v2.0.1 — live server baked in

- The Supabase server is built into the app (`config.js`):
  users only create an account, then create a club or join
  with the 6-letter code. No URL/key pasting. Settings →
  Live sync → Server settings can still override it.
- The live project already had profiles/clubs/club_members/
  events/posts tables, so sync uses additive `ck_members` +
  `ck_workspaces` tables and `clubs.join_code`
  (`supabase/fix-live-sync.sql`, one-time, safe to re-run).
  Female phone numbers are stripped before upload.

- v2.0.1 also makes the app global: first-run setup explains how
  it works, create/join/sample paths, plain roles, guided empty
  states, Help section, and no country-specific defaults.

## v2.0.2 — readable headers, stronger glass, icon fixes

- Heading font: Sora (SIL OFL, bundled TTF) replaces Audiowide —
  cool but far more readable. Body stays Google Sans.
- Frosted glass much more visible: more translucent surfaces,
  stronger blur/saturation, brighter aurora backdrop, light
  and dark. Text contrast kept strong.
- Canva and Gamma icons redrawn full-bleed from the official
  marks (verified against canva.com / gamma.app favicons).
- Appearance redesigned: 4 equal glass colour tiles, full-width
  theme button, clear selected ring.
- Launcher icon: mark shrunk to a mask-safe size — round and
  squircle masks no longer crop the roof/members. Adaptive icon
  foreground padded the same way; roundIcon added.
- Live sync: live testing on 22 Dec 2026 found the SQL actually
  run on the server created different tables than the repo file
  (publicly readable, owner-only update — members could not
  push). The app now uses `ck2_members` + `ck2_workspaces`;
  run `supabase/fix-live-sync-v2.sql` once in the Supabase SQL
  Editor to enable it. Signup/sign-in verified live; club
  create/join/push/pull verify after that one SQL run.

## v2.1.0 — attendance, budget, tasks, CSV, faster sync

- Event attendance check-in: tick members who came, share
  check-in text. RSVP kept.
- Simple club budget in Club page: income, expenses, balance.
  Any currency — amounts only, no country default.
- Tasks: priority (High/Normal/Low), All/Open/Overdue/Done
  filters, overdue badge, sorted by priority and due date.
- Members CSV import (name, email, phone, gender, team, role)
  with duplicate skip; CSV export never includes female phones.
- Meeting minutes: copy/share or download as text.
- Captions: Copy AI prompt for Grok or any AI.
- Notices can be pinned. Club report download in Settings.
- Live sync polls every 5 seconds while the app is open
  (paused when hidden); optional browser alerts for updates.
- Accessibility: visible focus rings, 44px attendance targets,
  reduced-motion support. Service worker font list fixed to Sora.

## v2.2.0 — home alerts and quicker club work

- Home alerts: pinned notice, overdue tasks, deadlines this week.
- Members: filter by role as well as team.
- Documents: pin important files, copy share links.
- Posts: one-tap Draft → Ready → Posted.
- Meetings: attendees field, included in copied minutes.
- Opportunities: copy a ready reminder message.
- Activity log: filter by tool.

## v2.3.0

QR check-in links for events, role permissions view (Who can do what), one-minute demo tour, document category counts (Minutes/Budget/Design added), dark-mode contrast polish.

## v2.3.1

Selected theme colour circle fixed: perfect round swatches, one even
selected ring with padding so it is never clipped. Extra bottom padding
so page text can scroll clear of the floating Quick add button. Your data decluttered: Import/Export in one card, Club report/alerts/clear sample/reset in a separate More card. Duplicate Home search bar removed; only the top search icon remains. Grok card made flashy featured: gradient, glow, FEATURED ribbon, white readable text.

## v2.4.0 — AI provider settings

Grok (xAI) is the main AI service, used inside Captions (Ask Grok) and
Press release (Ask Grok to polish). Settings → AI provider: paste your
own xAI API key from console.x.ai and pick a model (default grok-4.3).
Honest limit: there is no free Grok API default to bundle and a Grok/X
subscription is not API credit, so no fake built-in key. The free
default is the built-in offline templates. The API key is stored on
the device only — never synced, exported or shared. No password is
ever asked for.


## v2.5.0 — reliable AI for captions and press releases

- Providers: Gemini Flash-Lite (recommended free default, reported ~500 free
  requests/day per project in Dec 2026; limits not guaranteed), Grok as main
  AI option, OpenRouter free models and Groq as backups, built-in offline
  templates as fallback.
- For 50-60 members each member pastes their own free key, so quotas are not
  shared and work does not stop for everyone. A shared club key shares one
  quota; keys are device-only, never synced or exported.
- Caption/press prompts follow a distilled campus house style (hook, short
  lines, labelled details, CTA, hashtags; sentence-case headline, brief,
  formal third-person body). No private corpus text is bundled.
- Usage guard: per-device daily AI limit (default 30) and request cooldown.

## v2.5.1 — writing-style privacy audit

- Audited the repository and APK: no reference captions or press releases,
  examples, names, links or numbers from the source material are bundled.
  Only generic formatting patterns (hook, short lines, labelled details,
  CTA, hashtags; headline, brief, formal body order) ship in the app.
- Honest limit: anything bundled in a client app can be extracted by the
  device owner, encrypted or not, so the protection is exclusion -- the
  raw material is not in the app at all. AI prompts require fully original
  writing from the user's own facts.

## v2.5.2 — Grok Play Store and Website buttons

- The featured Grok card now has two clear buttons instead of an
  "Open Grok" text link: Play Store (official listing,
  play.google.com/store/apps/details?id=ai.x.grok) and Website
  (grok.com). AI Tools header is compact (no duplicate page title),
  so the Grok card is visible without scrolling.

## v2.6.0 — dark theme revamp

- Dark theme rebuilt on Material 3 dark principles: deep neutral
  blue-black base, tonal elevation (higher surfaces are lighter),
  near-opaque glass, hairline borders, desaturated accents.
- The saturated teal/orange aurora that made dark cards look muddy is
  reduced to a faint indigo/violet wash; the bottom nav and FAB are
  solid tonal surfaces with no colour bleed.
- Light theme unchanged. Text contrast on dark cards: primary ~14:1,
  secondary ~8:1.

## v2.7.0 — AI Tools top, no forced promotion

- Removed the forced "Grok first" promotion: every AI tool card is equal,
  saved tools come first, Grok stays available with Play Store/Website
  buttons like any other tool.
- AI Tools top now shows what matters: main AI provider and whether it is
  connected, saved-tool count (tap to open Saved), tool count, and today's
  AI usage against the device limit.
- Quick actions at the top: Ask AI for captions, Ask AI for a press
  release, and provider setup.

## v2.8.0 — stronger style engine

- Caption and press-release AI prompts now use a detailed statistical
  style profile (length, line rhythm, hook shape, voice mix, labelled
  details, call to action, emoji and hashtag placement; headline/brief/
  lead/body order, subheads, sentence length, quote rules) distilled
  from a large campus writing corpus.
- Patterns and proportions only: no raw text, examples, names, links or
  numbers from the source material are bundled. Audited: zero eight-word
  phrases from the corpus appear in the app.
- Prompts include a self-check (hook length, one CTA, hashtags last,
  every fact traceable to the user's input) and forbid invented facts,
  quotes, names and numbers.

## v2.9.0 — quality engine

- Type-specific style overlays: 9 caption types (workshop, orientation,
  competition, recruitment, achievement, announcement, deadline, recap,
  invitation) and 5 press types (event report, announcement, results,
  call for participation, partnership), selectable in the forms.
- Quality rubric in every AI writing prompt: hook, structure, voice,
  fact exactness and CTA/headline/close scored silently; below 8/10 the
  AI rewrites before answering. Generic AI filler phrases are banned.
- Regenerate-if-weak: the app checks the draft locally (separated
  captions, hashtags, CTA, line length, filler; press paragraphs, length,
  headline shape) and automatically asks for one polished rewrite with
  the exact failure points, keeping whichever draft scores higher.

## v3.0.0 — quality and smoothness first

- Priority order: quality/usefulness for club members and governing
  body first, smoothness second, optimisation/size last. Quality is
  never traded for a smaller APK.
- AI captions now arrive as individual cards, each with word count,
  Copy and Save; the set shows its local quality score. AI press
  releases show quality score and word count.
- Smoothness: off-screen cards skip rendering (content-visibility),
  lighter backdrop blur in dark theme, transform-only motion.

## v3.1.0 — Talk: channels, decisions, wiki

Research: clubs live in WhatsApp/Messenger group chats (fast, everyone
already there) but decisions, confirmations and files get buried in
scroll; Slack fixes that with channels/threads/pins but free history is
limited and it has no events/members/budget; Notion is the club brain
(wiki, minutes, databases) but weak for quick chat. Campus Klub now
combines the useful parts in one synced workspace:

- Talk channels (#announcements, #events, #pr-media, #general, plus
  your own) with threaded replies, pins, Saved, and filters.
- Got it acknowledgement on updates, so leads know who actually saw it
  instead of guessing from emoji reactions.
- One-tap Make task and Decision from any message; a Decision log that
  never scrolls away.
- Club wiki for how-things-work and handover, searchable globally.
- Share digest: pinned updates + decisions copied/shared to WhatsApp or
  Messenger, meeting members where they already are.
- Everything syncs live with the club workspace and works offline.

## v3.2.0 — Dark frosted glass restored

The v2.6 dark revamp went too far: near-opaque surfaces, faint aurora
and no blur on controls made dark mode look flat black. v3.2 brings
back real frosted glass in dark mode — vivid aurora gradient behind,
translucent tinted cards with strong backdrop blur and saturation,
bright hairline edges, top sheen, coloured tool-card washes, frosted
top bar / bottom nav / sheets / FAB, and glass buttons, chips and
fields. Every surface keeps a deep blue tint so white text stays
high contrast. Light theme unchanged; reduced-transparency and
no-backdrop-filter fallbacks still honoured.

## v3.3.0 — Follow-through and handover

Research: volunteer clubs rarely fail loudly. They lose work quietly —
a promise buried in group-chat scroll, silence read as agreement, and
one outgoing lead holding every account, contact and password when a
tenure ends. v3.3 attacks those three leaks:

- Needs attention (Club page top): overdue tasks, tasks with no owner,
  tasks due within 3 days, Talk updates still missing Got it (count
  plus who has not confirmed, by name), opportunities closing within
  7 days, and upcoming events — one calm list instead of six places
  to check. Tap any row to jump to it.
- Copy nudge: one plain-text message listing overdue, unowned and
  unconfirmed items, ready to paste into WhatsApp or Messenger where
  members already are. Names only — phone numbers never included.
- Handover pack: one tap copies or downloads a .txt for the next
  tenure — members by team and role (no female phone numbers), open
  tasks, recent decisions, wiki pages, documents, budget summary,
  coming events and deadlines — plus an accounts-and-assets checklist
  (social accounts, email, Drive, website, bank, mobile money, keys,
  equipment). Prompts only: no passwords are stored or printed.
- Fixes: export file now stamps the real app version (it said 2.4.0);
  captions for deadline/recap/invitation no longer end in "undefined"
  hashtags; copy buttons keep their own label after copying; dates
  use the local calendar day, not UTC (early-morning entries in UTC+6
  were stamped yesterday); past events say "Past event" instead of
  "0 days to go"; your own Talk update no longer counts as needing
  your Got it; bottom-bar picker can no longer silently drop a tab.

## v3.4.0 — Dues tracker and poll deadlines

Research: dues tracking is where chat-first clubs break hardest.
"I paid" messages scatter across the group chat, cash at events
and mobile-money alerts, and the treasurer rebuilds the truth
from scroll. Polls in chat have the same flaw: no closing time,
results buried within a day.

- Dues (Club page): start a round (what for, amount per member,
  deadline, how to pay), tick members as they pay, see collected
  vs expected and exactly who is still to pay. Copy reminder
  sends one plain message to WhatsApp/Messenger — names only,
  phone numbers never included. Add to Budget banks only the
  newly collected amount, so re-tapping never double-counts.
  Close/reopen rounds; dues due within 7 days (or late) appear
  in Needs attention and Copy nudge; rounds are summarised in
  the Handover pack. Syncs live like everything else.
- Polls: optional closing date, votes stop on their own after
  it, Close/Reopen button, and past polls keep their results
  instead of vanishing when a new poll starts.
- Fix (privacy): workspace Export previously included every
  on-device key, which meant AI API keys and the sign-in
  session could leave the device in a backup file. Export is
  now an allowlist (club data + preferences only), and Import
  refuses to overwrite AI keys or the session. Also fixed:
  a poll with no votes claimed "1 votes".

## v3.5.0 — Load check, role cards, carry-forward

Research: club burnout comes from the same small group carrying
multiple portfolios, unclear roles, knowledge held by one person,
rare recognition and no debriefs. Prevention is boring and works:
one-page role descriptions with a definition of done, a visible
load check, and two-deep backups for key roles (Lifesaving
Australia club burnout guide; Team Game Finder volunteer guide).
Meeting actions die when they are vague: each one needs a verb,
one owner, a due date and a definition of done, read back at the
end and reviewed first at the next meeting, with open items
carried forward (Attunefy, Anto, Coplain meeting-action guides).

- Load check (Club page): open tasks per person with bars. Anyone
  carrying far more than others (5+ open, or at least double the
  typical load) is flagged, unassigned tasks are counted, and one
  tap moves a task to the member with the lightest load. Copy
  suggestion sends the same summary to WhatsApp/Messenger — names
  only, never phone numbers. Overload and no-backup roles also
  appear in Needs attention and Copy nudge.
- Role cards (Members page): one short editable card per key role
  — responsibilities, time per week, what done means, holder and
  a named backup. Key roles with no card or no backup are flagged
  in Load check, Needs attention and the role list, and cards are
  included in the Handover pack. Syncs and exports like all other
  club data.
- Meetings: Carried forward — review first sits at the top with
  overdue and due-this-week actions (owner + due date, mark done
  in place). Copy readback gives recent decisions plus open
  actions with owner and date, per meeting or overall, ready to
  read out and paste into the group chat. Action items written as
  "Book venue — Sara — 2027-01-03" now keep their due date when
  turned into tasks.

## v3.6.0 — Welcome tracker, quiet members, expected turnout

Research: new-member retention is decided early — the first 72
hours and the first 90 days. What works is a welcome within a
day, a named buddy who greets them at the second event, a tiny
first task within the first month, and an invite to the next
event within 7 days (whos-in.app club retention and first-time
attendees guides; somiti.net member onboarding;
thanaelfontaine.eu student community retention). Members who
skip 3+ events in a row, or go quiet for about 30 days, need a
personal check-in before they silently leave. On events, about
27% of advance sign-ups do not come, and day-before sign-ups are
the most reliable at 86% (Helptivo QR check-in data, 169
sign-ups across 8 events). The fixes: plan food and seats for
the expected headcount, not the list; one clear day-before
reminder with an easy cancel line; a kind private follow-up
with no-shows, never a public call-out (helptivo.com
reduce-no-shows guide; realevents.co RSVP guide).

- Welcome tracker (Members page): adding a member can start the
  tracker (untick for existing rosters; existing members can be
  marked as new). Four steps on a clock — welcome sent within 1
  day, buddy named in 3 days, first small task in 2 weeks, first
  event attended in a month (ticked automatically from event
  attendance). Copy welcome gives a warm ready-to-send message
  with the buddy's name and the next event, and marks the step
  sent. Late steps appear in Needs attention and Copy nudge.
- Quiet members (Club page): from ticked attendance on past
  events, flags members who missed the last 3 events or have
  not come in 30+ days. Copy a kind one-to-one check-in, then
  mark them checked on (quiet for 2 weeks before it asks again).
  These names appear in Needs attention for leads, but are
  deliberately never put in the group Copy nudge.
- Expected turnout (Events page): events now take an optional
  time and venue. With RSVPs, the card says how many to plan
  for — your club's own show-up rate from past events once
  there is enough history (with the raw numbers shown), else a
  clearly labelled planning estimate of about 73% of sign-ups.
  Copy day-before reminder includes time, venue and an easy
  "can't make it? just reply" cancel line. Past events show
  their show-up count. No waitlist: RSVP here is counts only
  with no capacity, so expected turnout is the honest planning
  help instead of a list nobody can join.
- Handover pack gains a "People to look after" section: new
  members mid-welcome (with buddy and late steps) and quiet
  members to check on. Names only, as always — phone numbers
  never enter any of these texts, and the new fields live on
  member/event records so they sync, export and import like all
  other club data, with female phone numbers still stripped
  before sync and export.

## v3.7.0 — Shout-outs, event debrief, must-see updates

Research: feeling underappreciated is the top reason volunteers
leave; informal, specific, timely thanks (within 24–48 hours)
beats annual awards, and regularly acknowledged volunteers are
about 40% more likely to volunteer again — but only if thanks
are spread fairly, not always to the same faces (Points of Light
via tidyhq.com/guides/building-a-volunteer-recognition-program;
marchingbandmedia.com). Announcements die in group chat because
must-see notices look like everything else; the fix is a separate
must-see tier, acknowledgement instead of read ticks, reminding
only those still waiting, and pinning until acknowledged
(msgorb.com/blog/why-whatsapp-group-announcements-get-missed;
grouperly.com/blog/nobody-reads-the-group-chat/;
play2earnsports.com/team-announcement-app). After an event, a
5-minute Keep / Stop / Start debrief saved where the next
organisers will find it is what they actually inherit.

- Shout-outs (Club page): log who did what and when, copy a
  ready-to-send thank-you for WhatsApp/Messenger, and see the
  recent list. A fairness hint names established members with no
  shout-out in 60+ days (or never), so thanks do not only go to
  the same people. Recent shout-outs ride along in the Talk
  Share digest, and the Handover pack lists them with the
  fairness names. Syncs, exports and imports like all other club
  data; names only, never phone numbers.
- Event debrief (Events page): every past event gets Keep /
  Stop / Start fields, saved on the event record, with Copy
  debrief. For 7 days after an event with no debrief, Needs
  attention and Copy nudge gently ask for 5 minutes while it is
  fresh. Recent debriefs are in the Handover pack, so the next
  tenure inherits the lessons, not just the files.
- Must-see updates (Talk): tick Must-see when posting, or mark
  any update later. It stays pinned at the top of its channel
  until everyone taps Got it, showing x/y confirmed and exactly
  who is still waiting; then it unpins itself. Needs attention
  escalates must-see items above ordinary updates (never listed
  twice), and Copy reminder names only the people still waiting
  — everyone who already confirmed is left in peace, unlike a
  group-chat re-ping. A Must-see filter joins the Talk chips.
  Old saved data loads unchanged: debrief and must-see live on
  existing event/message records with safe defaults, and
  shout-outs start empty so no club inherits a fake thank-you.

## v3.8.0 — Approval pipeline, shift roster, suggestion box

Research: content approvals stall because it is unclear who is
next, feedback scatters across chats, and no review deadline
exists — not because approvers are slow (heyorbit.tech approval
guide; socialagentry.com approval workflow). Event-day
volunteering breaks as invisible gaps: a sign-up is not a
schedule, gaps nobody can see never get claimed, and short named
shifts (about 2–3 hours) fill and finish best (SignUpGenius
volunteer guide; signupspark.app shift guide). Members leave
clubs quietly when speaking up feels like criticising a friend;
a suggestion box only works when anonymity is technical and
members see what changed (raayek.com student club feedback;
tellsafe.app member feedback).

- Approval pipeline (PR page): posts now move Draft → In review
  → Approved → Posted with an owner, ONE named approver and a
  review-by date. Request changes sends a post back to Draft
  with the round counted; approving stamps who approved and
  when. Overdue reviews and waiting posts surface in Needs
  attention and Copy nudge, and Copy review request names the
  approver for WhatsApp/Messenger. Old "Ready" posts read as
  Approved, so saved data keeps working.
- Volunteer shift roster (Events page): each event gets shifts
  with a role, start/end time and how many people are needed.
  Tap member names to assign; gaps ("needs 1 more"),
  double-booked members with overlapping shifts, and long
  shifts over 4 hours are flagged. Copy roster sends the whole
  plan plus open gaps to the group chat. Events within 7 days
  with open shifts appear in Needs attention and Copy nudge.
- Anonymous suggestion box (Club page): topic + words + date
  only — there is no author field at all, so anonymity is
  structural. Leaders triage New → Seen → Planned → Done, save
  a response, and copy a "You asked, we did" note so members
  see the box works. New suggestions are a count only in Needs
  attention and never enter Copy nudge. The Handover pack gains
  the post pipeline and suggestion-box status.
- Fixes: workspace export now includes collections that were
  never edited (they lived only in memory, so a fresh club's
  backup silently lost members); posts/opportunities with a
  missing date no longer break sorting, and a missing deadline
  reads "No deadline set" instead of "Closed". Names only in
  every copy-out; female phone numbers and AI keys still never
  sync or export.

## v3.9.0 — Sponsor follow-ups, busy weeks, photo consent

Research: sponsors renew when the club closes the loop fast — a
thank-you plus a short post-event report (attendance, photos,
what was delivered) within about 48 hours; going dark after the
event reads as disinterest (joincampuslink.com campus sponsor
guide; classplay.study sponsorship follow-up). Exam periods are
when student volunteers vanish and tasks pile onto whoever is
still visible. Event photos scatter across members' phones, and
the person who asked not to be posted is remembered by nobody at
posting time (getcommunal.com photo release / consent log;
escsa.org.uk club photo policy).

- Sponsor / partner tracker (PR page): organisation, contact
  person, one named owner on our side, what we promised, status
  To contact → Contacted → Promised → Delivered → Thanked →
  Report sent → Closed, next follow-up date with overdue flags,
  thank-you/report step chips, a 7-day snooze, and a copy-ready
  message that changes with the stage. Due follow-ups surface
  in Needs attention and Copy nudge. No phone numbers stored.
- Busy weeks (Club page): members mark exam / busy / travel
  periods once. Load check stops suggesting people who are busy
  now, task cards flag "Owner busy then", shift assignment warns
  when someone is busy on the event date, quiet-member check-ins
  skip people who already told the club why, and tasks due
  inside a busy period appear in Needs attention asking who can
  cover. Past periods can be cleared in one tap.
- Photo collection + consent (Events page, per event): who
  holds photos and whether each set is collected, a do-not-post
  list (names, kept inside the club, never in copy-out texts),
  a consent-checked step that resets if the list changes, and
  "ready to post" that only unlocks when every set is in and
  consent is checked. One tap then creates the recap post as a
  Draft in the PR approval pipeline. Uncollected photos from
  recent events surface in Needs attention and Copy nudge.
- Handover pack gains sponsors (with thank-you/report status),
  current and coming busy weeks, and photo/consent status per
  event. Fixes: tool counts and post search no longer break on
  a workspace missing a collection or carrying the old "Ready"
  label; event checklist progress cannot exceed 100%; member
  filter chips no longer show blank teams/roles. Names only in
  every copy-out; female phone numbers and AI keys still never
  sync or export, and the suggestion box stays anonymous.

## v3.10.0 — Equipment lending, recruitment funnel, reimbursement claims

Research: equipment lending fails on visibility, not theft —
paper sign-out sheets get ignored, spreadsheets drift, and late
returns surface only when the next person needs the item; an
asset with no due date is never chased (shelf.nu equipment
check-in guide; guardable.dev asset lending). Applicants who
hear nothing for a week assume rejection and join another club.
Universities require an itemised receipt, treasurer approval
and submission within about 30 days for reimbursement, and
still take weeks to pay (Tufts club funding policy; LSESU
student expenses; Curtin Guild club finances) — in a chat-first
club the claim itself gets lost and members absorb club costs.

- Equipment (Club page): one register — item, category, where
  kept, condition. Lend to a named person with a due-back date
  (both required), Returned / Extend 7 days / Copy reminder.
  Overdue items surface in Needs attention and Copy nudge.
- Recruitment (Members page): applicant pipeline Applied →
  Shortlisted → Interview → Selected → Joined (plus Not this
  time), funnel counts, interview date, one named owner per
  applicant, stage-aware copy-ready messages, and one-tap Add
  as member that starts the welcome tracker. Applicants
  waiting 7+ days surface in Needs attention; they are never
  named in the group nudge. No phone numbers stored.
- Reimbursement claims (Club page): who spent, what for,
  amount, receipt status (no receipt is flagged — most clubs
  cannot pay without one), Submitted → Approved → Paid, with
  to-approve / to-pay / paid-back totals. Marking paid writes
  the Budget expense once. Claims waiting 7+ days surface in
  Needs attention and Copy nudge; one tap copies all open
  claims for the treasurer.
- Handover pack gains the equipment register (who holds what,
  overdue flagged), the recruitment pipeline, and open claims
  with totals. Search covers all three. Names only in every
  copy-out; female phone numbers and AI keys still never sync
  or export.

## v3.11.0 — Meeting quorum, event budget vs actual, document expiry

Research: club decisions made by whoever showed up get
re-litigated by everyone who did not — quorum exists so a
decision sticks. Event money drifts when the planned budget
lives in a proposal and the spending lives in chat receipts,
so nobody knows an event is over budget until the treasurer
adds it up afterwards. Constitutions, registrations and
permits quietly expire between tenures because no single
person owns the renewal date.

- Meetings: mark Going / Maybe / Can't per attendee, set a
  quorum (minimum needed to decide), and see "Quorum met" or
  "need N more" at a glance. No-reply names are listed —
  silence is not a yes — with a copy-ready RSVP reminder.
  Meetings within 7 days that are short of quorum surface in
  Needs attention.
- Events: set a planned budget when creating an event, link
  Budget entries to it (Club → Budget → For event), and the
  event card shows planned vs spent vs raised, money left,
  and an over-budget warning. Over-budget events surface in
  Needs attention.
- Documents: add an expires / renew-by date and one renewal
  owner. Expiring within 30 days (or already expired) is
  badged, sorted first, counted on the Documents page, and
  surfaced in Needs attention — with a warning when nobody
  owns the renewal.
- Names only in every copy-out; female phone numbers and AI
  keys still never sync or export.

## v3.12.0 — Event feedback, alumni & mentors, certificates

Research: clubs skip post-event feedback or ask too late —
response rates collapse after 24–48 hours, and without it
they cannot justify budgets or know what to fix (myunivent
campus-events feedback guide; clubsurvey.net post-event
survey guide). Alumni drift out of reach after graduation
(spreadsheets, personal contacts); passive directories sit
idle and cold messages go unanswered, so the useful bits
are what each alum is open to and a last-contacted nudge
(plademy alumni use-case; gradnet alumni mentorship guide).
"Issue certificates" as a checklist line loses track of who
got theirs, and name-spelling errors force reprints.

- Event feedback (Events page): log each response fast —
  overall 1–5 rating, best part, one improvement, would
  attend again. Per event: average rating, response count
  and response rate vs checked-in attendance, copy-ready
  summary and copy-ready ask message. Events held in the
  last 14 days with zero or few responses surface in Needs
  attention and Copy nudge while asking still works.
- Alumni & mentors (Members page): name, batch/year, now
  doing, expertise, open to (mentor / speak / judge /
  sponsor / advise), best way to reach (no phone numbers
  stored), last contacted with one-tap Mark contacted
  today, search and open-to filters, and a copy-ready
  intro/ask per person. Quiet Needs attention nudge only
  when never contacted (added a month ago) or not contacted
  in 6+ months; alumni are never named in the group nudge.
- Certificates (Club page): bulk-add names one per line,
  exactly as printed, for one event and type (participation
  / winner / organiser / speaker / volunteer), with a
  spelling-checked flag that must be set before printing.
  Pending → Printed → Issued with counts by status,
  copy-ready "certificates ready" message listing names,
  and Needs attention for certificates still not issued a
  week after their event or pending with spelling unchecked.
- Handover pack gains feedback results, the alumni
  directory, and outstanding certificates. Search covers
  all three. Names only in every copy-out; female phone
  numbers and AI keys still never sync or export.

## v3.13.0 — Venue bookings, training sessions

Clubs lose rooms because the request to admin or the
department was verbal or buried in a chat thread, and nobody
followed up. Members teaching members is the cheapest
training a club has, but sessions die when no trainer is
named or sign-ups stay invisible until the day.

- Venue bookings (Events page): venue/room, linked event,
  purpose, date and time, who will ask, who to ask, a
  follow-up date and notes. To request → Requested →
  Approved / Rejected (reopenable), counts by status, a
  same-venue-same-date clash warning, and a polite
  copy-ready request message — which becomes a follow-up
  message once requested. Marking requested sets a follow-up
  three days out if none was picked. Overdue follow-ups and
  unapproved bookings needed within 7 days (including
  rejected ones, so another venue gets found) surface in
  Needs attention and Copy nudge.
- Training sessions (Members page): topic, trainer (a
  member, can be named later), date, time, place, level,
  seats (0 = open to everyone), sign-ups added one by one or
  in bulk with duplicates and full seats blocked, materials
  link/note, Planned → Done. Copy-ready announcement with
  seats left. Sessions in the next 14 days with no trainer
  or fewer than three sign-ups — and planned sessions whose
  date already passed — surface in Needs attention and Copy
  nudge. Planned sessions also appear on the calendar.
- Handover pack gains open venue bookings and training
  sessions. Search covers both. Names only in every
  copy-out; no phone numbers are stored in either feature,
  and female phone numbers and AI keys still never sync or
  export.

## v3.14.0 — Guest speakers, event-day checklist, skill directory

Speaker invitations die in chat threads: nobody knows who
invited them, whether they replied, or if a thank-you was
sent. Event day fails on small things — no HDMI adapter, a
dead mic, slides on one laptop. And "who can design?" keeps
going to the whole group chat.

- Guest speakers (Events page): name, role/organisation,
  topic, linked event with date/time/venue filled in, who
  will invite, best way to reach (no phone numbers), a
  follow-up date and notes. To invite → Invited → Replied →
  Confirmed → Thanked, or Declined (reopenable), counts by
  status, duplicate tracking blocked. Copy-ready invite
  message, which becomes a follow-up once invited, and a
  thank-you message once confirmed. Marking invited sets a
  follow-up five days out if none was picked. Unconfirmed
  speakers for events within 14 days, overdue follow-ups,
  and confirmed speakers still unthanked after the event
  surface in Needs attention and Copy nudge. Open speakers
  also appear on the calendar.
- Event-day checklist (Events page): one room/AV/tech
  checklist per event — room and chairs, projector, slides
  plus backup, mic and sound, charger and HDMI adapter,
  water, registration, name cards, photography, recording
  — with a named owner, extra items at setup or on the day,
  tick-off buttons with progress, untick-all, and a
  copy-ready list for the team chat. Unchecked lists for
  events today or tomorrow surface in Needs attention and
  Copy nudge.
- Skill directory (Members page): skills live on the member
  record (also on the Add member form and member cards),
  with an optional "happy to help with" note. Search by
  skill, name or team; chips for the most common skills;
  copy a "who can help" list grouped by skill. Phone
  numbers are never shown in the directory or the copy-out.
- Handover pack gains open guest speakers, event-day
  checklists with unchecked items, and the skill directory
  (including members still unlisted). Search covers all
  three. Names only in every copy-out; no phone numbers are
  stored in speakers or checklists, and female phone
  numbers and AI keys still never sync or export.

## v3.15.0 — Term planner, speaker materials, help requests

A club year runs on fixed dates, and the committees that
cope write them down once and work backwards. Speaker bio
and photo are needed weeks out for promotion, consent
before recording, slides last. And "who can help with
this?" only works when the request names the skill, the
brief and a deadline.

- Term planner (Club page): milestones with term label,
  target date, one owner, status (Planned, In progress,
  Done, Skipped) and notes, sorted open-first by date with
  countdown badges (overdue, today, in Nd). One tap adds
  the standard plan — recruitment, orientation, first
  general meeting, flagship event, mid-term review,
  budget/grant deadline, AGM and elections, handover —
  then each date and owner is set by editing. Duplicate
  milestones for the same term are blocked. Copy the whole
  plan for the team chat. Overdue and due-this-week
  milestones surface in Needs attention and Copy nudge,
  and open milestones appear on the calendar.
- Speaker materials (Events page, on each guest speaker):
  short bio, photo/headshot, photo & recording consent
  and slides ticked off as they arrive, with progress, a
  materials-needed-by date (set two days before the event
  when a speaker is confirmed, if none was picked), the
  received bio stored for the poster, and a copy-ready
  request that asks only for what is still missing.
  Confirmed speakers with materials missing inside 14
  days, or past the materials date, surface in Needs
  attention.
- Help requests (Members page): post what you need with
  the skill, a short brief, who asked and a needed-by
  date. Members volunteer by name (Open → Claimed),
  matching members from the skill directory are suggested,
  and the request is closed when done (reopenable, with a
  shout-out prompt for the helpers). Filter by status,
  edit, and copy the request for the group chat.
  Unclaimed requests needed within three days, and any
  past their date, surface in Needs attention and Copy
  nudge; open requests appear on the calendar.
- Handover pack gains the term plan, open help requests,
  and each open speaker's materials progress. Search
  covers all three. Names only in every copy-out; no
  phone numbers are stored in milestones or help
  requests, and female phone numbers and AI keys still
  never sync or export.

## v3.16.0 — Exam-week quiet mode, sponsor proof pack, run of show

Exam weeks kill clubs quietly: work keeps landing, replies
slow down with no explanation, and nobody knows who covers.
Sponsors renew on proof, not promises. And event day runs
on a run-of-show, not memory.

- Exam-week quiet mode (Club page): plan the whole club's
  pause — dates, a resume date, one named cover lead for
  urgent things, and a copy-ready slow-reply notice.
  Open tasks and events falling inside the period are
  counted so they can be moved or covered. A quiet period
  starting within a week without a cover lead or a sent
  notice, or active with no notice sent, surfaces in
  Needs attention and Copy nudge; start and resume dates
  appear on the calendar.
- Sponsor proof pack (PR page): one row per promise,
  linked to the sponsor — promise, event, owner, due
  date, status (Planned, Delivered, Partial, Replaced,
  Missed), evidence link or note, and make-good. Copy an
  honest recap per sponsor: what was promised, what
  happened, proof, misses and make-goods. Overdue
  promises and misses without a make-good surface in
  Needs attention; open due dates appear on the calendar.
- Run of show (Events page): per-event-type templates —
  orientation, workshop, seminar, competition, social
  and general — with time, action, one named owner, cue,
  materials and a fallback per row. Tap rows to cycle
  Pending, Confirmed, Blocked, Done; add your own rows;
  copy the sheet for the team. Blocked, unconfirmed or
  ownerless rows for today or tomorrow surface in Needs
  attention and Copy nudge.
- Handover pack gains quiet periods, the full proof pack
  and run sheets with blocked/ownerless rows. Search
  covers all three. Names only in every copy-out; no
  phone numbers are stored in any of the three, and
  female phone numbers and AI keys still never sync or
  export.
