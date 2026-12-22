// Demo seed data. All people below are fictional.
window.CAMPUSKIT_SEED = {
  coverage: [
    { id: "cov1", outlet: "Campus News (demo)", headline: "Demo club hosts student startup workshop", link: "", date: "2026-12-18" }
  ],
  posts: [
    { id: "post1", title: "Workshop recap carousel", platform: "Facebook", date: "2026-12-27", status: "Draft" },
    { id: "post2", title: "Recruitment announcement", platform: "Instagram", date: "2026-12-29", status: "Ready" }
  ],
  events: [
    { id: "ev1", name: "Orientation Programme (demo)", type: "Orientation", date: "2027-01-10",
      checklist: ["Book venue", "Confirm chief guest", "Prepare slide deck", "Assign photography", "Print attendance sheet", "Post recap within 24 hours"] }
  ],
  tasks: [
    { id: "task1", title: "Draft orientation caption", owner: "PR & Media", due: "2027-01-05", done: false },
    { id: "task2", title: "Confirm venue booking", owner: "Administration", due: "2027-01-03", done: true }
  ],
  members: [
    { id: "m1", name: "Demo Member One", gender: "male", wing: "PR & Media", role: "Assistant Director", email: "demo.one@example.com", phone: "01XXX-000001", gbPhone: false },
    { id: "m2", name: "Demo Member Two", gender: "female", wing: "Research & Documentation", role: "Executive", email: "demo.two@example.com", phone: "01XXX-000002", gbPhone: false },
    { id: "m3", name: "Demo Member Three", gender: "female", wing: "Event Management", role: "Associate", email: "demo.three@example.com", phone: "01XXX-000003", gbPhone: true },
    { id: "m4", name: "Demo Member Four", gender: "male", wing: "Finance", role: "Executive", email: "demo.four@example.com", phone: "01XXX-000004", gbPhone: false }
  ],
  meetings: [
    { id: "meet1", title: "Weekly executive meeting (demo)", date: "2026-12-20",
      agenda: "Orientation plan\nRecruitment post", minutes: "Orientation date fixed. PR team owns recap.",
      actions: "Draft caption — PR & Media — 5 Jan\nBook venue — Administration — 3 Jan" }
  ],
  docs: [
    { id: "doc1", title: "Club constitution (demo link)", category: "Constitution", link: "", note: "Replace with your Drive link." },
    { id: "doc2", title: "Press release template", category: "Template", link: "", note: "Use PR Dashboard builder." }
  ],

  announcements: [
    { id: "ann1", title: "Orientation team, check your tasks", body: "PR owns the recap. Administration confirms the venue.", tag: "Important", date: "2026-12-22" },
    { id: "ann2", title: "Recruitment post is ready", body: "Review the final visual before publishing.", tag: "PR", date: "2026-12-21" }
  ],
  polls: [
    { id: "poll1", question: "What should our next member session focus on?", voted: null,
      options: [ { label: "Public speaking", votes: 18 }, { label: "Content writing", votes: 24 }, { label: "Event management", votes: 11 } ] }
  ],
  activity: [
    { id: "act1", kind: "events", text: "Orientation Programme checklist created", at: "2026-12-22" },
    { id: "act2", kind: "pr", text: "Recruitment announcement marked ready", at: "2026-12-21" },
    { id: "act3", kind: "members", text: "Member directory privacy rule checked", at: "2026-12-20" }
  ],
  opportunities: [
    { id: "opp1", title: "Channel 21 Campus Representative", org: "Channel 21", deadline: "2027-01-02", link: "" },
    { id: "opp2", title: "Grok Campus Leads", org: "xAI / Grok", deadline: "2027-01-05", link: "https://grok.com/" },
    { id: "opp3", title: "AWS Student Builder Group Leader", org: "Amazon Web Services", deadline: "2027-01-24", link: "" }
  ]
};

window.CAMPUSKIT_AI_TOOLS = [
  { name: "Grok", tag: "Start here", task: "Captions, ideas, research, workshop teaching",
    why: "Fast answers, strong reasoning, and image understanding. Great first tool to teach club members: draft captions, brainstorm event ideas, summarise long documents, and prepare workshop material.",
    link: "https://grok.com/", price: "Free tier available" },
  { name: "Canva", task: "Posters and social design",
    why: "Templates for event posters, carousels and certificates. Always check names, dates and numbers after export.",
    link: "https://www.canva.com/", price: "Free tier available" },
  { name: "NotebookLM", task: "Study and document research",
    why: "Upload lecture PDFs or club documents and ask questions grounded in those files.",
    link: "https://notebooklm.google.com/", price: "Free tier available" },
  { name: "CapCut", task: "Reels and event video",
    why: "Quick edits, captions and templates for event recap videos.",
    link: "https://www.capcut.com/", price: "Free tier available" },
  { name: "Gamma", task: "Slides and presentations",
    why: "Draft a deck outline fast, then fix every fact yourself before presenting.",
    link: "https://gamma.app/", price: "Free tier available" },
  { name: "Perplexity", task: "Research with sources",
    why: "Useful for checking facts and finding sources for press releases and case work.",
    link: "https://www.perplexity.ai/", price: "Free tier available" }
];
