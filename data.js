// Demo seed data. All people below are fictional.
window.CAMPUSKIT_SEED = {
  coverage: [
    { id: "cov1", outlet: "Campus News (demo)", headline: "Sample club hosts student workshop", link: "", date: "2026-12-18" }
  ],
  posts: [
    { id: "post1", title: "Workshop recap carousel", platform: "Facebook", date: "2026-12-27", status: "Draft" },
    { id: "post2", title: "Recruitment announcement", platform: "Instagram", date: "2026-12-29", status: "Ready" }
  ],
  events: [
    { id: "ev1", name: "Orientation Day (sample)", type: "Orientation", date: "2027-01-10",
      checklist: ["Book venue", "Confirm chief guest", "Prepare slide deck", "Assign photography", "Print attendance sheet", "Post recap within 24 hours"] }
  ],
  tasks: [
    { id: "task1", title: "Draft orientation caption", owner: "Media & PR", due: "2027-01-05", done: false, priority: "High" },
    { id: "task2", title: "Confirm venue booking", owner: "Operations", due: "2027-01-03", done: true }
  ],
  members: [
    { id: "m1", name: "Demo Member One", gender: "male", wing: "Media & PR", role: "Team Lead", email: "demo.one@example.com", phone: "+1 555 000 0001", gbPhone: false },
    { id: "m2", name: "Demo Member Two", gender: "female", wing: "Research", role: "Member", email: "demo.two@example.com", phone: "+1 555 000 0002", gbPhone: false },
    { id: "m3", name: "Demo Member Three", gender: "female", wing: "Events", role: "Member", email: "demo.three@example.com", phone: "+1 555 000 0003", gbPhone: true },
    { id: "m4", name: "Demo Member Four", gender: "male", wing: "Finance", role: "Treasurer", email: "demo.four@example.com", phone: "+1 555 000 0004", gbPhone: false }
  ],
  meetings: [
    { id: "meet1", title: "Weekly team meeting (sample)", date: "2026-12-20",
      agenda: "Orientation plan\nRecruitment post", minutes: "Orientation date fixed. PR team owns recap.",
      actions: "Draft caption — Media & PR — 5 Jan\nBook venue — Operations — 3 Jan" }
  ],
  docs: [
    { id: "doc1", title: "Club constitution (sample link)", category: "Constitution", link: "", note: "Add your Drive link." },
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
    { id: "bud2", title: "Printing posters (sample)", kind: "Expense", category: "Event", amount: 120, date: "2026-12-21" }
  ],
  opportunities: [
    { id: "opp1", title: "Campus Ambassador Programme (sample)", org: "Example Org", deadline: "2027-01-02", link: "" },
    { id: "opp2", title: "Grok Campus Leads", org: "xAI / Grok", deadline: "2027-01-05", link: "https://grok.com/" },
    { id: "opp3", title: "AWS Student Builder Group Leader", org: "Amazon Web Services", deadline: "2027-01-24", link: "" }
  ]
};

window.CAMPUSKIT_AI_TOOLS = [
  { name: "Grok", brand: "grok", tile: "#000000", tag: "Start here", cats: ["Writing", "Research"], task: "Captions, ideas, research",
    why: "Start here. Draft captions, plan events, summarise documents.",
    link: "https://grok.com/", play: "https://play.google.com/store/apps/details?id=ai.x.grok", price: "Free tier" },
  { name: "Canva", brand: "canva", tile: "#7d2ae7", full: true, cats: ["Design"], task: "Posters and social design",
    why: "Posters and carousels. Check names and dates after export.",
    link: "https://www.canva.com/", price: "Free tier" },
  { name: "NotebookLM", brand: "notebooklm", tile: "#ffffff", cats: ["Research"], task: "Documents and study",
    why: "Upload PDFs. Ask questions from the files.",
    link: "https://notebooklm.google.com/", price: "Free tier" },
  { name: "CapCut", brand: "capcut", tile: "#000000", cats: ["Video"], task: "Reels and video",
    why: "Fast edits for event videos.",
    link: "https://www.capcut.com/", price: "Free tier" },
  { name: "Gamma", brand: "gamma", tile: "#0540ad", full: true, cats: ["Slides"], task: "Slides and presentations",
    why: "Draft slides fast. Fix facts before presenting.",
    link: "https://gamma.app/", price: "Free tier" },
  { name: "Perplexity", brand: "perplexity", tile: "#0e2a2d", cats: ["Research"], task: "Research with sources",
    why: "Check facts. Find sources.",
    link: "https://www.perplexity.ai/", price: "Free tier" }
];
