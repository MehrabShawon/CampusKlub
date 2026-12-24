// Demo seed data. All people below are fictional.
window.CAMPUSKIT_SEED = {
  coverage: [
    { id: "cov1", outlet: "Campus News (demo)", headline: "Sample club hosts student workshop", link: "", date: "2026-12-18" }
  ],
  posts: [
    { id: "post1", title: "Workshop recap carousel", platform: "Facebook", date: "2026-12-27", status: "Draft",
      owner: "Demo Member One", approver: "Demo Member Three", reviewBy: "2026-12-26" },
    { id: "post2", title: "Recruitment announcement", platform: "Instagram", date: "2026-12-29", status: "In review",
      owner: "Demo Member Three", approver: "Demo Member One", reviewBy: "2026-12-28" }
  ],
  events: [
    { id: "ev1", name: "Orientation Day (sample)", type: "Orientation", date: "2027-01-10",
      time: "10:00 AM", venue: "Main auditorium", plannedBudget: 1000, rsvp: { going: 24, maybe: 6 },
      checklist: ["Book venue", "Confirm chief guest", "Prepare slide deck", "Assign photography", "Print attendance sheet", "Post recap within 24 hours"],
      shifts: [
        { id: "shift1", role: "Registration desk", start: "09:00", end: "11:00", needed: 2, people: ["Demo Member One"] },
        { id: "shift2", role: "Photography", start: "10:00", end: "12:00", needed: 1, people: [] }
      ] }
  ],
  tasks: [
    { id: "task1", title: "Draft orientation caption", owner: "Media & PR", due: "2027-01-05", done: false, priority: "High" },
    { id: "task2", title: "Confirm venue booking", owner: "Operations", due: "2027-01-03", done: true }
  ],
  members: [
    { id: "m1", name: "Demo Member One", gender: "male", wing: "Media & PR", role: "Team Lead", email: "demo.one@example.com", phone: "+1 555 000 0001", gbPhone: false, skills: "Caption writing, Photography", helpNote: "Event recaps" },
    { id: "m2", name: "Demo Member Two", gender: "female", wing: "Research", role: "Member", email: "demo.two@example.com", phone: "+1 555 000 0002", gbPhone: false,
      joined: "2026-12-21", welcomeSent: "2026-12-21", buddy: "Demo Member One", firstTask: "", skills: "Research, Spreadsheet" },
    { id: "m3", name: "Demo Member Three", gender: "female", wing: "Events", role: "Member", email: "demo.three@example.com", phone: "+1 555 000 0003", gbPhone: true, skills: "Event hosting, Design", helpNote: "Posters and anchoring" },
    { id: "m4", name: "Demo Member Four", gender: "male", wing: "Finance", role: "Treasurer", email: "demo.four@example.com", phone: "+1 555 000 0004", gbPhone: false, skills: "Budgeting, Spreadsheet" }
  ],
  meetings: [
    { id: "meet1", title: "Weekly team meeting (sample)", date: "2026-12-20", quorum: 3,
      attendees: "Demo Member One, Demo Member Two, Demo Member Three, Demo Member Four",
      rsvps: { "Demo Member One": "going", "Demo Member Three": "going" },
      agenda: "Orientation plan\nRecruitment post", minutes: "Orientation date fixed. PR team owns recap.",
      actions: "Draft caption — Media & PR — 5 Jan\nBook venue — Operations — 3 Jan" }
  ],
  docs: [
    { id: "doc1", title: "Club constitution (sample link)", category: "Constitution", link: "", note: "Add your Drive link.", expiresOn: "", renewOwner: "" },
    { id: "doc2", title: "Press release template", category: "Template", link: "", note: "Use the PR tool." }
  ],

  announcements: [
    { id: "ann1", title: "Orientation team, check your tasks", body: "PR: recap. Admin: venue.", tag: "Important", date: "2026-12-22" },
    { id: "ann2", title: "Recruitment post is ready", body: "Check the design before posting.", tag: "PR", date: "2026-12-21" }
  ],
  polls: [
    { id: "poll1", question: "Next session topic?", voted: null,
      options: [ { label: "Public speaking", votes: 18 }, { label: "Content writing", votes: 24 }, { label: "Event management", votes: 11 } ] }
  ],
  activity: [
    { id: "act1", kind: "events", text: "Orientation checklist created", at: "2026-12-22" },
    { id: "act2", kind: "pr", text: "Recruitment post ready", at: "2026-12-21" },
    { id: "act3", kind: "members", text: "Privacy rule checked", at: "2026-12-20" }
  ],
  budget: [
    { id: "bud1", title: "Membership fees (sample)", kind: "Income", category: "Fees", amount: 500, date: "2026-12-20" },
    { id: "bud2", title: "Printing posters (sample)", kind: "Expense", category: "Event", amount: 120, date: "2026-12-21", eventId: "ev1" }
  ],
  dues: [],
  shoutouts: [],
  suggestions: [],
  partners: [],
  busyPeriods: [],
  equipment: [],
  applicants: [],
  claims: [],
  feedback: [],
  alumni: [],
  certificates: [],
  venueBookings: [],
  training: [],
  speakers: [],
  dayChecklists: [],
  termMilestones: [],
  helpRequests: [],
  quietPeriods: [],
  sponsorProof: [],
  runSheets: [],
  roleCards: [
    { id: "role1", role: "Treasurer", holder: "Demo Member Four", backup: "Demo Member One",
      responsibilities: "Fees, budget and receipts. Reports the balance at each meeting.",
      hours: "2", doneMeans: "Budget updated weekly and every receipt filed." }
  ],
  channels: [
    { id: "ch-ann", name: "announcements", purpose: "Important updates. Read and tap Got it." },
    { id: "ch-events", name: "events", purpose: "Event planning and day-of coordination." },
    { id: "ch-pr", name: "pr-media", purpose: "Captions, posters, coverage." },
    { id: "ch-general", name: "general", purpose: "Everyday club talk." }
  ],
  messages: [
    { id: "msg1", channel: "ch-ann", author: "Demo Member One", kind: "Update", text: "Orientation team, please check your tasks today.", at: "2026-12-22", pinned: true, acks: ["Demo Member Three"], savedBy: [], parent: "" },
    { id: "msg2", channel: "ch-events", author: "Demo Member Three", kind: "Question", text: "Who is confirming the venue?", at: "2026-12-22", pinned: false, acks: [], savedBy: [], parent: "" }
  ],
  decisions: [
    { id: "dec1", title: "Recap post within 24 hours", detail: "PR team owns the recap after every event.", date: "2026-12-20" }
  ],
  wiki: [
    { id: "wiki1", title: "How we run an event", body: "Book venue, confirm guest, prepare deck, assign photography, attendance, recap in 24 hours." },
    { id: "wiki2", title: "Handover checklist", body: "Accounts, passwords via lead, documents, budget sheet, contacts, ongoing tasks." }
  ],
  opportunities: [
    { id: "opp1", title: "Campus Ambassador Programme (sample)", org: "Example Org", deadline: "2027-01-02", link: "" },
    { id: "opp2", title: "Grok Campus Leads", org: "xAI / Grok", deadline: "2027-01-05", link: "https://grok.com/" },
    { id: "opp3", title: "AWS Student Builder Group Leader", org: "Amazon Web Services", deadline: "2027-01-24", link: "" }
  ]
};

window.CAMPUSKIT_AI_TOOLS = [
  { name: "Grok", brand: "grok", tile: "#000000", cats: ["Writing", "Research"], task: "Captions, ideas, research",
    why: "Draft captions, plan events, summarise documents.",
    link: "https://grok.com/", play: "https://play.google.com/store/apps/details?id=ai.x.grok", price: "Free tier" },
  { name: "Canva", brand: "canva", tile: "#7d2ae7", full: true, cats: ["Design"], task: "Posters and social design",
    why: "Posters and carousels. Check names and dates after export.",
    link: "https://www.canva.com/", play: "https://play.google.com/store/apps/details?id=com.canva.editor", price: "Free tier" },
  { name: "NotebookLM", brand: "notebooklm", tile: "#ffffff", cats: ["Research"], task: "Documents and study",
    why: "Upload PDFs. Ask questions from the files.",
    link: "https://notebooklm.google.com/", play: "https://play.google.com/store/apps/details?id=com.google.android.apps.labs.language.tailwind", price: "Free tier" },
  { name: "CapCut", brand: "capcut", tile: "#000000", cats: ["Video"], task: "Reels and video",
    why: "Fast edits for event videos.",
    link: "https://www.capcut.com/", play: "https://play.google.com/store/apps/details?id=com.lemon.lvoverseas", price: "Free tier" },
  { name: "Gamma", brand: "gamma", tile: "#0540ad", full: true, cats: ["Slides"], task: "Slides and presentations",
    why: "Draft slides fast. Fix facts before presenting.",
    link: "https://gamma.app/", play: "https://play.google.com/store/apps/details?id=app.gamma.mobile", price: "Free tier" },
  { name: "Perplexity", brand: "perplexity", tile: "#0e2a2d", cats: ["Research"], task: "Research with sources",
    why: "Check facts. Find sources.",
    link: "https://www.perplexity.ai/", play: "https://play.google.com/store/apps/details?id=ai.perplexity.app.android", price: "Free tier" }
];
