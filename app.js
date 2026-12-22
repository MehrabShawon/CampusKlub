"use strict";

const ICONS = {
  home: '<path d="M4 11l8-7 8 7"/><path d="M6 9.5V20h12V9.5"/><path d="M10 20v-5h4v5"/>',
  pen: '<path d="M17 3l4 4L8 20l-5 1 1-5z"/><path d="M15 5l4 4"/>',
  news: '<rect x="3" y="5" width="15" height="15" rx="2"/><path d="M18 9h2a1 1 0 0 1 1 1v9a2 2 0 0 1-2 2"/><path d="M7 9h7M7 13h7M7 17h4"/>',
  cal: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M9 16l2 2 4-4"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M3 20c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><path d="M16 5.2a3.5 3.5 0 0 1 0 5.9M17.5 14.8c2 .7 3.5 2.6 3.5 5.2"/>',
  chat: '<path d="M21 12a8 8 0 0 1-8 8H4l-1 1V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/><path d="M8 11h8M8 14.5h5"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1L3.2 9.4l6.1-.8z"/>',
  spark: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9z"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bell: '<path d="M18 16H6c1.2-1.4 2-3 2-6a4 4 0 0 1 8 0c0 3 .8 4.6 2 6z"/><path d="M10 20a2.2 2.2 0 0 0 4 0"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-8M22 20H2"/>',
  heart: '<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.5 4.5l1.5 1.5M18 18l1.5 1.5M19.5 4.5L18 6M6 18l-1.5 1.5"/>'
};
const svgIcon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

const TOOLS = [
  { id: "dashboard", icon: "home", short: "Home", color: "#0b4f8a", color2: "#6d28d9", name: "Dashboard", desc: "All tools and your bottom bar" },
  { id: "caption", icon: "pen", short: "Caption", color: "#b45309", color2: "#be185d", name: "Caption Studio", desc: "Bangla, English and Banglish captions" },
  { id: "pr", icon: "news", short: "PR", color: "#075985", color2: "#0e7490", name: "PR Dashboard", desc: "Press releases, coverage, post calendar" },
  { id: "events", icon: "cal", short: "Events", color: "#047857", color2: "#65a30d", name: "Event Planner", desc: "Checklists and wing tasks" },
  { id: "members", icon: "users", short: "Members", color: "#6d28d9", color2: "#be185d", name: "Member Manager", desc: "Wings, roles and privacy-safe contacts" },
  { id: "meetings", icon: "chat", short: "Meetings", color: "#0e7490", color2: "#2563eb", name: "Meeting Tools", desc: "Agenda, minutes, action items" },
  { id: "docs", icon: "folder", short: "Docs", color: "#92400e", color2: "#b45309", name: "Document Vault", desc: "Constitution, templates, handover" },
  { id: "opportunities", icon: "star", short: "Chances", color: "#be185d", color2: "#7c3aed", name: "Opportunity Board", desc: "Deadlines members should not miss" },
  { id: "ai", icon: "spark", short: "AI Tools", color: "#12365e", color2: "#6d28d9", name: "AI Tools for Clubs", desc: "Grok first, then tools by task" }
];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

function load(key, fallback) {
  try {
    const raw = localStorage.getItem("ck_" + key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch { return structuredClone(fallback); }
}
function save(key, value) { localStorage.setItem("ck_" + key, JSON.stringify(value)); }

const store = {};
for (const key of Object.keys(window.CAMPUSKIT_SEED)) store[key] = load(key, window.CAMPUSKIT_SEED[key]);
let profile = load("profile", null);
let navTabs = load("navTabs", ["dashboard", "caption", "pr", "events", "ai"]);
let currentView = "dashboard";
let postFilter = "All", wingFilter = "All", docFilter = "All", oppFilter = "all", aiFilter = "All";
let savedCaptions = load("savedCaptions", []);
let savedOpps = load("savedOpps", []);
let favouriteAI = load("favouriteAI", []);

/* ---------- navigation ---------- */
function go(id) {
  currentView = id;
  $$(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + id));
  renderNav();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function renderNav() {
  $("#bottomNav").innerHTML = navTabs.map((id) => {
    const t = TOOLS.find((x) => x.id === id);
    if (!t) return "";
    return `<button type="button" data-go="${t.id}" class="${currentView === t.id ? "active" : ""}" aria-label="${esc(t.name)}" ${currentView === t.id ? 'aria-current="page"' : ""}>
      ${svgIcon(t.icon)}<span>${esc(t.short)}</span></button>`;
  }).join("");
}
const toolCount = (id) => ({
  caption: savedCaptions.length, pr: store.coverage.length + store.posts.length,
  events: store.events.length + store.tasks.filter((x) => !x.done).length,
  members: store.members.length, meetings: store.meetings.length, docs: store.docs.length,
  opportunities: store.opportunities.length, ai: window.CAMPUSKIT_AI_TOOLS.length
}[id] ?? 0);
function renderDashboard() {
  $("#toolGrid").innerHTML = TOOLS.filter((t) => t.id !== "dashboard").map((t) =>
    `<button type="button" class="tool-card" data-go="${t.id}" style="--tool:${t.color};--tool2:${t.color2}">
       <span class="tool-count">${toolCount(t.id)} saved</span>
       <span class="tile">${svgIcon(t.icon)}</span>
       <strong>${esc(t.name)}</strong><span class="desc">${esc(t.desc)}</span>
       <span class="go">Open ${svgIcon("arrow")}</span>
     </button>`).join("");
  $("#navPicker").innerHTML = TOOLS.map((t) =>
    `<label class="check"><input type="checkbox" value="${t.id}" ${navTabs.includes(t.id) ? "checked" : ""}> ${esc(t.name)}</label>`).join("");
  $("#profileLine").textContent = profile
    ? `${profile.club} · ${profile.wing} · ${profile.role}`
    : "Demo club workspace";
  renderPulse();
}
document.addEventListener("click", (e) => {
  const goBtn = e.target.closest("[data-go]");
  if (goBtn) go(goBtn.dataset.go);
  const quickBtn = e.target.closest("[data-quick]");
  if (quickBtn) openQuickTarget(quickBtn.dataset.quick);
  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) copyText(copyBtn.dataset.copy, copyBtn);
  const delBtn = e.target.closest("[data-del]");
  if (delBtn) {
    const [key, id] = delBtn.dataset.del.split(":");
    store[key] = store[key].filter((x) => x.id !== id);
    save(key, store[key]);
    logActivity("Removed an item", key, false);
    renderAll(); showToast("Deleted");
  }
  const doneBtn = e.target.closest("[data-done]");
  if (doneBtn) {
    const task = store.tasks.find((x) => x.id === doneBtn.dataset.done);
    if (task) { task.done = !task.done; save("tasks", store.tasks); logActivity(task.done ? `Completed task: ${task.title}` : `Reopened task: ${task.title}`, "events", false); renderAll(); showToast(task.done ? "Task completed" : "Task reopened"); if (task.done) celebrate(); }
  }
});
async function copyText(text, btn) {
  try { await navigator.clipboard.writeText(text); btn.textContent = "Copied"; }
  catch {
    if (window.CampusKlub && window.CampusKlub.copyText) { window.CampusKlub.copyText(text); btn.textContent = "Copied"; }
    else btn.textContent = "Select and copy manually";
  }
  setTimeout(() => { btn.textContent = "Copy"; }, 1600);
}
$("#saveNavBtn").addEventListener("click", () => {
  const picked = $$("#navPicker input:checked").map((i) => i.value);
  if (picked.length < 3 || picked.length > 6) {
    $("#navMsg").textContent = "Pick between 3 and 6 tabs.";
    return;
  }
  if (!picked.includes("dashboard")) picked.unshift("dashboard");
  navTabs = picked.slice(0, 6);
  save("navTabs", navTabs);
  renderDashboard(); renderNav();
  $("#navMsg").textContent = "Saved. Your bottom bar is updated.";
});
$("#resetBtn").addEventListener("click", () => {
  Object.keys(localStorage).filter((k) => k.startsWith("ck_")).forEach((k) => localStorage.removeItem(k));
  location.reload();
});
function paintThemeBtn() {
  const dark = document.documentElement.dataset.theme === "dark";
  $("#themeBtn").innerHTML = svgIcon(dark ? "sun" : "moon") + (dark ? "Light" : "Dark");
}
$("#themeBtn").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  paintThemeBtn();
  save("theme", next);
});
if (load("theme", "light") === "dark") document.documentElement.dataset.theme = "dark";
paintThemeBtn();

/* ---------- caption studio ---------- */
const CAPTIONS = {
  english: {
    energetic: [
      (c, e, d) => `The energy was real. ${e} brought our campus together, and ${c} is just getting started.${d ? " " + d + "." : ""} Thank you to everyone who showed up, asked questions and made it count.`,
      (c, e, d) => `Ideas. People. Momentum. That was ${e} with ${c}.${d ? " " + d + "." : ""} More is coming — stay with us.`,
      (c, e, d) => `What a day. ${c} proudly hosted ${e}, and the room proved why student communities matter.${d ? " " + d + "." : ""}`
    ],
    formal: [
      (c, e, d) => `${c} successfully organised ${e}.${d ? " " + d + "." : ""} We thank our guests, participants and organising team for making the programme meaningful.`,
      (c, e, d) => `With gratitude to everyone involved, ${c} presents the highlights of ${e}.${d ? " " + d + "." : ""}`,
      (c, e, d) => `${e} marked another step in ${c}'s commitment to student development.${d ? " " + d + "." : ""} Thank you for being part of it.`
    ],
    warm: [
      (c, e, d) => `Some days stay with you. ${e} was one of them. Thank you from all of us at ${c}.${d ? " " + d + "." : ""}`,
      (c, e, d) => `To everyone who came, helped, listened and smiled — ${e} belonged to you. With love, ${c}.${d ? " " + d + "." : ""}`,
      (c, e, d) => `A room full of people who care. That is what ${e} felt like at ${c}.${d ? " " + d + "." : ""}`
    ]
  },
  bangla: {
    energetic: [
      (c, e, d) => `উৎসাহ, উদ্দীপনা আর একরাশ অনুপ্রেরণা — ${e} সফলভাবে সম্পন্ন করেছে ${c}।${d ? " " + d + "।" : ""} অংশগ্রহণকারী সকলকে আন্তরিক ধন্যবাদ।`,
      (c, e, d) => `ক্যাম্পাস জুড়ে প্রাণের ছোঁয়া! ${c}-এর আয়োজনে ${e} হয়ে উঠেছিল স্মরণীয় এক আয়োজন।${d ? " " + d + "।" : ""}`,
      (c, e, d) => `শুরুটা হলো দারুণভাবে। ${e}-এর মাধ্যমে নতুন যাত্রা শুরু করল ${c}।${d ? " " + d + "।" : ""} সঙ্গে থাকুন।`
    ],
    formal: [
      (c, e, d) => `${c}-এর উদ্যোগে সফলভাবে অনুষ্ঠিত হলো ${e}।${d ? " " + d + "।" : ""} অতিথি, অংশগ্রহণকারী ও আয়োজক দলের প্রতি কৃতজ্ঞতা।`,
      (c, e, d) => `শিক্ষার্থীদের বিকাশে প্রতিশ্রুতিবদ্ধ ${c} আয়োজন করেছে ${e}।${d ? " " + d + "।" : ""}`,
      (c, e, d) => `${e} উপলক্ষে উপস্থিত সকলকে ${c}-এর পক্ষ থেকে আন্তরিক ধন্যবাদ।${d ? " " + d + "।" : ""}`
    ],
    warm: [
      (c, e, d) => `কিছু দিন মন ছুঁয়ে যায়। ${e} ছিল তেমনই একটি দিন। ${c}-এর পক্ষ থেকে সবাইকে ভালোবাসা ও ধন্যবাদ।${d ? " " + d + "।" : ""}`,
      (c, e, d) => `যারা এসেছেন, সাহায্য করেছেন, পাশে থেকেছেন — ${e} আপনাদেরই। ধন্যবাদান্তে, ${c}।${d ? " " + d + "।" : ""}`,
      (c, e, d) => `একটি ঘর, অনেকগুলো স্বপ্ন। ${c}-এর ${e} ঠিক এমনই ছিল।${d ? " " + d + "।" : ""}`
    ]
  },
  banglish: {
    energetic: [
      (c, e, d) => `Energy chilo onno level-e! ${e} successfully done by ${c}.${d ? " " + d + "." : ""} Jara eshecho, tomader jonnoi din ta special chilo.`,
      (c, e, d) => `Campus-e ajke chilo full vibe. ${c} presents ${e} — and it was worth every minute.${d ? " " + d + "." : ""}`,
      (c, e, d) => `Start ta holo darun. ${e} diye notun journey shuru korlo ${c}.${d ? " " + d + "." : ""} Sathe thako.`
    ],
    formal: [
      (c, e, d) => `${c}-er uddoge shofolbhabe onushthito holo ${e}.${d ? " " + d + "." : ""} Shokol otithi o ongshogrohonkarider proti kritoggota.`,
      (c, e, d) => `Student development-e protishrutiboddho ${c} ayojon koreche ${e}.${d ? " " + d + "." : ""}`,
      (c, e, d) => `${e} upolokkhe uposthit shobaike ${c}-er pokkho theke antorik dhonnobad.${d ? " " + d + "." : ""}`
    ],
    warm: [
      (c, e, d) => `Kichu din mon chhuye jay. ${e} chilo temon-i ekta din. ${c}-er pokkho theke shobaike bhalobasha.${d ? " " + d + "." : ""}`,
      (c, e, d) => `Jara eshecho, help korecho, pashe thekecho — ${e} tomader-i. Dhonnobad, ${c}.${d ? " " + d + "." : ""}`,
      (c, e, d) => `Ekta ghor, onekgulo shopno. ${c}-er ${e} thik emon-i chilo.${d ? " " + d + "." : ""}`
    ]
  }
};
const TYPE_TAGS = {
  workshop: "#Workshop #StudentLife #CampusKlub",
  orientation: "#Orientation #NewBeginnings #CampusKlub",
  competition: "#Competition #CampusKlub",
  recruitment: "#Recruitment #JoinUs #CampusKlub",
  achievement: "#Achievement #ProudMoment #CampusKlub",
  announcement: "#Announcement #CampusKlub"
};
$("#captionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const templates = CAPTIONS[f.get("lang")][f.get("tone")];
  $("#captionOut").innerHTML = templates.map((make, i) => {
    const text = make(f.get("club"), f.get("event"), f.get("detail")) + "\n\n" + TYPE_TAGS[f.get("type")];
    const saved = savedCaptions.includes(text);
    return `<article class="item"><div class="row"><h3>Option ${i + 1}</h3><span class="badge">${text.length} characters</span></div><div class="output">${esc(text)}</div>
      <p class="caption-meta"><button class="btn primary" type="button" data-copy="${esc(text)}">Copy</button>
      <button class="btn save-btn ${saved ? "saved" : ""}" type="button" data-save-caption="${esc(text)}">${saved ? "Saved" : "Save caption"}</button></p></article>`;
  }).join("");
  logActivity("Generated three caption options", "caption");
});

/* ---------- PR ---------- */
$("#prForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const date = new Date(f.get("date") + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  const lines = [
    "FOR IMMEDIATE RELEASE", "",
    String(f.get("headline")).toUpperCase(), "",
    `${f.get("place")}, ${date} — ${f.get("body")}`, ""
  ];
  if (f.get("quote")) lines.push(`"${f.get("quote")}"`, "");
  lines.push(`About ${f.get("club")}: a student-led campus organisation building skills, community and leadership among students.`, "");
  if (f.get("contact")) lines.push(`Media contact: ${f.get("contact")}`, "");
  lines.push("###");
  const text = lines.join("\n");
  const blob = new Blob([text], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  $("#prOut").innerHTML = `<article class="item"><h3>Your press release</h3>
    <div class="output">${esc(text)}</div>
    <p><button class="btn primary" type="button" data-copy="${esc(text)}">Copy</button>
    <a class="btn" href="${url}" download="press-release.txt">Download .txt</a></p></article>`;
});
function addFromForm(formId, key, render) {
  $(formId).addEventListener("submit", (e) => {
    e.preventDefault();
    const item = { id: uid(), ...Object.fromEntries(new FormData(e.target)) };
    store[key].unshift(item);
    save(key, store[key]);
    e.target.reset();
    logActivity(`Added ${item.title || item.headline || item.name || "a new item"}`, key, false);
    renderAll(); showToast("Saved to Campus Klub");
  });
}
const emptyState = (title, hint) =>
  `<p class="empty"><strong>${title}</strong>${hint}</p>`;
function itemCard(key, item, title, meta) {
  return `<article class="item"><div class="row"><h3>${esc(title)}</h3>
    <button class="delete" type="button" data-del="${key}:${item.id}">Delete</button></div>
    <p class="muted">${meta}</p></article>`;
}
function renderCoverage() {
  $("#coverageList").innerHTML = store.coverage.length ? store.coverage.map((x) =>
    itemCard("coverage", x, x.headline,
      `${esc(x.outlet)}${x.date ? " · " + esc(x.date) : ""}${x.link ? ` · <a href="${esc(x.link)}" target="_blank" rel="noopener">Open link</a>` : ""}`)
  ).join("") : emptyState("No coverage yet","Add your first story above.");
}
function renderPosts() {
  const sorted = [...store.posts].filter((x) => postFilter === "All" || x.status === postFilter).sort((a, b) => a.date.localeCompare(b.date));
  $("#postList").innerHTML = sorted.length ? sorted.map((x) =>
    itemCard("posts", x, x.title, `<span class="badge">${esc(x.platform)}</span><span class="badge">${esc(x.date)}</span><span class="badge">${esc(x.status)}</span>`)
  ).join("") : emptyState("No posts planned yet","Plan your first post above.");
}

/* ---------- events and tasks ---------- */
const CHECKLISTS = {
  Orientation: ["Book venue", "Confirm chief guest", "Prepare slide deck", "Assign photography", "Print attendance sheet", "Post recap within 24 hours"],
  Workshop: ["Confirm trainer", "Open registration form", "Prepare materials", "Arrange projector and sound", "Collect feedback", "Issue certificates"],
  Competition: ["Publish rulebook", "Open registration", "Confirm judges", "Prepare score sheets", "Arrange prizes", "Announce results with photos"],
  Seminar: ["Confirm speaker", "Book venue", "Design poster", "Send invitations", "Assign documentation", "Publish press release"],
  Social: ["Pick date and venue", "Set budget", "Assign food team", "Plan activities", "Assign photography", "Share album"]
};
$("#eventForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  store.events.unshift({ id: uid(), name: f.get("name"), type: f.get("type"), date: f.get("date"),
    checklist: CHECKLISTS[f.get("type")] || [] });
  save("events", store.events);
  e.target.reset(); renderEvents();
});
function renderEvents() {
  $("#eventList").innerHTML = store.events.map((x) => {
    const done = new Set(x.doneItems || []);
    const pct = x.checklist?.length ? Math.round(done.size / x.checklist.length * 100) : 0;
    const rsvp = x.rsvp || { going: 0, maybe: 0 };
    return `<article class="item"><div class="row"><h3>${esc(x.name)}</h3>
     <button class="delete" type="button" data-del="events:${x.id}">Delete</button></div>
     <p><span class="badge">${esc(x.type)}</span>${x.date ? `<span class="badge">${esc(x.date)}</span>` : ""}<span class="badge good">${pct}% ready</span>${x.date ? `<span class="badge countdown-badge">${Math.max(0, Math.ceil((new Date(x.date + "T00:00:00") - new Date()) / 86400000))} days to go</span>` : ""}</p>
     <div class="progress-line" aria-label="${pct}% checklist complete"><i style="width:${pct}%"></i></div>
     <div>${(x.checklist || []).map((c, i) => `<button type="button" class="check-task ${done.has(i) ? "done" : ""}" data-check-event="${x.id}:${i}" aria-pressed="${done.has(i)}"><span class="box">${done.has(i) ? svgIcon("check") : ""}</span><span>${esc(c)}</span></button>`).join("")}</div>
     <div class="rsvp-row"><button class="rsvp ${x.rsvpChoice === "going" ? "selected" : ""}" data-rsvp="${x.id}:going">Going · ${rsvp.going}</button>
     <button class="rsvp ${x.rsvpChoice === "maybe" ? "selected" : ""}" data-rsvp="${x.id}:maybe">Maybe · ${rsvp.maybe}</button></div></article>`;
  }).join("") || emptyState("No events yet","Create an event to get its checklist.");
}
function renderTasks() {
  $("#taskList").innerHTML = store.tasks.length ? store.tasks.map((x) =>
    `<article class="item"><div class="row"><h3>${x.done ? "✓ " : ""}${esc(x.title)}</h3>
     <button class="delete" type="button" data-del="tasks:${x.id}">Delete</button></div>
     <p class="muted">${esc(x.owner || "Unassigned")}${x.due ? " · due " + esc(x.due) : ""}</p>
     <button class="btn" type="button" data-done="${x.id}">${x.done ? "Mark not done" : "Mark done"}</button></article>`).join("")
    : emptyState("No tasks yet","Add a task and assign a wing.");
}

/* ---------- members with privacy rule ---------- */
function visiblePhone(member) {
  if (member.gender === "female") {
    const viewerIsGB = profile && profile.role === "Governing Body";
    if (member.gbPhone && viewerIsGB) return member.phone || "Not provided";
    return "Hidden for privacy";
  }
  return member.phone || "Not provided";
}
function renderMembers() {
  const q = ($("#memberSearch").value || "").toLowerCase();
  const wings = ["All", ...new Set(store.members.map((m) => m.wing))];
  $("#wingChips").innerHTML = wings.map((w) => `<button type="button" class="chip ${wingFilter === w ? "active" : ""}" data-wing-filter="${esc(w)}">${esc(w)}</button>`).join("");
  $("#memberStats").innerHTML = `<div class="mini-stat"><strong>${store.members.length}</strong><span>Members</span></div>
    <div class="mini-stat"><strong>${new Set(store.members.map((m) => m.wing)).size}</strong><span>Wings</span></div>
    <div class="mini-stat"><strong>${store.members.filter((m) => m.role === "Governing Body").length}</strong><span>Governing body</span></div>`;
  const list = store.members.filter((m) => (wingFilter === "All" || m.wing === wingFilter) &&
    [m.name, m.wing, m.role].join(" ").toLowerCase().includes(q));
  const palette = ["#0b4f8a", "#0a6b3a", "#6d28d9", "#b45309", "#be185d", "#0e7490"];
  $("#memberList").innerHTML = list.length ? list.map((m, i) => {
    const initials = m.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "?";
    return `<article class="item"><div class="member-row">
     <span class="avatar" style="background:${palette[i % palette.length]}" aria-hidden="true">${esc(initials)}</span>
     <div class="grow"><div class="row"><h3>${esc(m.name)}</h3>
     <button class="delete" type="button" data-del="members:${m.id}">Delete</button></div>
     <p><span class="badge">${esc(m.role)}</span><span class="badge">${esc(m.wing)}</span></p>
     <p class="muted">Email: ${esc(m.email || "Not provided")}<br>Phone: ${esc(visiblePhone(m))}</p></div></div></article>`;
  }).join("")
    : emptyState("No members match","Try another search, or add a member above.");
}
$("#memberSearch").addEventListener("input", renderMembers);
$("#memberForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  store.members.unshift({
    id: uid(), name: f.get("name"), gender: f.get("gender"), wing: f.get("wing"),
    role: f.get("role"), email: f.get("email"), phone: f.get("phone"),
    gbPhone: f.get("gbPhone") === "on"
  });
  save("members", store.members);
  e.target.reset(); renderMembers();
});

/* ---------- meetings, docs, opportunities, AI ---------- */
function renderMeetings() {
  $("#meetingList").innerHTML = store.meetings.map((x) =>
    `<article class="item"><div class="row"><h3>${esc(x.title)}</h3>
     <button class="delete" type="button" data-del="meetings:${x.id}">Delete</button></div>
     ${x.date ? `<p><span class="badge">${esc(x.date)}</span></p>` : ""}
     ${x.agenda ? `<p><strong>Agenda</strong></p><div class="output">${esc(x.agenda)}</div>` : ""}
     ${x.minutes ? `<p><strong>Minutes</strong></p><div class="output">${esc(x.minutes)}</div>` : ""}
     ${x.actions ? `<p><strong>Action items</strong></p><div class="output">${esc(x.actions)}</div><p><button class="btn" type="button" data-meeting-tasks="${x.id}">Turn actions into tasks</button></p>` : ""}
     </article>`).join("") || emptyState("No meetings saved yet","Save your first agenda and minutes above.");
}
function renderDocs() {
  const cats = ["All", ...new Set(store.docs.map((x) => x.category))];
  $("#docChips").innerHTML = cats.map((c) => `<button type="button" class="chip ${docFilter === c ? "active" : ""}" data-doc-filter="${esc(c)}">${esc(c)}</button>`).join("");
  const q = ($("#docSearch")?.value || "").toLowerCase();
  const docs = store.docs.filter((x) => (docFilter === "All" || x.category === docFilter) && [x.title,x.category,x.note].join(" ").toLowerCase().includes(q));
  $("#docList").innerHTML = docs.map((x) =>
    itemCard("docs", x, x.title,
      `<span class="badge">${esc(x.category)}</span> ${esc(x.note || "")}${x.link ? ` <a href="${esc(x.link)}" target="_blank" rel="noopener">Open</a>` : ""}`)
  ).join("") || emptyState("No documents yet","Add your constitution or a template above.");
}
function renderOpps() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const sorted = [...store.opportunities].filter((x) => oppFilter === "all" || (oppFilter === "saved" && savedOpps.includes(x.id)) || (oppFilter === "urgent" && (new Date(x.deadline + "T00:00:00") - today) / 86400000 <= 14 && (new Date(x.deadline + "T00:00:00") - today) >= 0)).sort((a, b) => a.deadline.localeCompare(b.deadline));
  $("#oppList").innerHTML = sorted.map((x) => {
    const days = Math.round((new Date(x.deadline + "T00:00:00") - today) / 86400000);
    const label = days < 0 ? "Closed" : days === 0 ? "Closes today" : `${days} days left`;
    return `<article class="item"><div class="row"><h3>${esc(x.title)}</h3><button class="delete" type="button" data-del="opportunities:${x.id}">Delete</button></div>
      <p class="muted">${esc(x.org || "")} · deadline ${esc(x.deadline)}</p>
      <p><span class="badge ${days <= 7 ? "warn" : "good"}">${label}</span>
      <button class="chip ${savedOpps.includes(x.id) ? "active" : ""}" type="button" data-save-opp="${x.id}">${savedOpps.includes(x.id) ? "Saved" : "Save"}</button>
      ${x.link ? `<a class="chip" href="${esc(x.link)}" target="_blank" rel="noopener">Apply</a>` : ""}</p></article>`;
  }).join("") || emptyState("No opportunities yet","Add a deadline members should not miss.");
}
function renderAI() {
  const filters = ["All", "Design", "Research", "Video", "Slides", "Writing", "Favourites"];
  $("#aiChips").innerHTML = filters.map((f) => `<button type="button" class="chip ${aiFilter === f ? "active" : ""}" data-ai-filter="${f}">${f}</button>`).join("");
  const q = ($("#aiSearch")?.value || "").toLowerCase();
  const match = (t) => aiFilter === "All" || (aiFilter === "Favourites" ? favouriteAI.includes(t.name) :
    ({Design:"poster design social",Research:"research sources document study",Video:"video reels",Slides:"slides presentations deck",Writing:"captions ideas writing"}[aiFilter] || "").split(" ").some((w) => (t.task + " " + t.why).toLowerCase().includes(w)));
  const tools = window.CAMPUSKIT_AI_TOOLS.filter((t) => match(t) && (t.name + " " + t.task + " " + t.why).toLowerCase().includes(q));
  $("#aiList").innerHTML = tools.length ? tools.map((t) => { const i = window.CAMPUSKIT_AI_TOOLS.indexOf(t); return
    `<article class="item ${i === 0 ? "ai-featured" : ""}"><div class="ai-row">
       <span class="avatar" style="background:${i === 0 ? "#12365e" : "#3c5875"};border-radius:15px" aria-hidden="true">${esc(t.name[0])}</span>
       <div class="grow" style="flex:1;min-width:0">
       <div class="row"><h3>${esc(t.name)}</h3>${i === 0 ? `<span class="badge solid">Start here</span>` : ""}</div>
       <p><span class="badge">${esc(t.task)}</span><span class="badge">${esc(t.price)}</span></p>
       <p>${esc(t.why)}</p>
       <p><a href="${esc(t.link)}" target="_blank" rel="noopener">Open ${esc(t.name)}</a></p>
       <p><button class="chip ${favouriteAI.includes(t.name) ? "active" : ""}" type="button" data-fav-ai="${esc(t.name)}">${favouriteAI.includes(t.name) ? "Favourite" : "Save favourite"}</button></p>
       </div></div></article>`; }).join("") : emptyState("No AI tools match","Try another task or search.");
}
addFromForm("#coverageForm", "coverage", renderCoverage);
addFromForm("#postForm", "posts", renderPosts);
addFromForm("#taskForm", "tasks", renderTasks);
addFromForm("#meetingForm", "meetings", renderMeetings);
addFromForm("#docForm", "docs", renderDocs);
addFromForm("#oppForm", "opportunities", renderOpps);

function renderAll() {
  renderDashboard(); renderNav(); renderCoverage(); renderPosts();
  renderEvents(); renderTasks(); renderMembers(); renderMeetings();
  renderDocs(); renderOpps(); renderAI(); renderSavedCaptions(); renderSummaries(); renderFocus(); renderMonth(); renderTemplates();
}

/* ---------- onboarding ---------- */
const CLUBS = ["CU Entrepreneur Society", "CU Human Resource Club", "Hult Prize CU", "CU Career Club", "Other club"];
const WINGS = ["PR & Media", "Research & Documentation", "Event Management", "Finance", "Administration", "Other wing"];
const ROLES = ["Governing Body", "Assistant Director", "Executive", "Associate"];
let obStep = 0;
const ob = { club: "", wing: "", role: "", name: "", phone: "", email: "" };

function choiceStep(title, options, key) {
  $("#onboardTitle").textContent = title;
  $("#onboardBody").innerHTML = `<div class="choice-grid">${options.map((o) =>
    `<button type="button" class="choice ${ob[key] === o ? "selected" : ""}" data-choice="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  $$("#onboardBody .choice").forEach((b) => b.addEventListener("click", () => {
    ob[key] = b.dataset.choice;
    $$("#onboardBody .choice").forEach((x) => x.classList.toggle("selected", x === b));
  }));
}
function renderOnboard() {
  $("#onboardStep").textContent = `Step ${obStep + 1} of 6`;
  $("#onboardProgress").innerHTML =
    Array.from({ length: 6 }, (_, i) => `<i class="${i <= obStep ? "on" : ""}"></i>`).join("");
  $("#onboardBack").style.visibility = obStep === 0 ? "hidden" : "visible";
  $("#onboardNext").textContent = obStep === 5 ? "Finish" : "Next";
  if (obStep === 0) {
    $("#onboardTitle").textContent = "Welcome to Campus Klub";
    $("#onboardBody").innerHTML = `<p>One toolkit for your whole club: captions, PR, events, members, meetings, documents, opportunities and AI tools.</p>
      <p class="muted">Set up in under a minute. Your answers stay in this browser in demo mode.</p>`;
  } else if (obStep === 1) choiceStep("Which club are you from?", CLUBS, "club");
  else if (obStep === 2) choiceStep("Which wing or department?", WINGS, "wing");
  else if (obStep === 3) choiceStep("What is your role?", ROLES, "role");
  else if (obStep === 4) {
    $("#onboardTitle").textContent = "Your details";
    $("#onboardBody").innerHTML = `<div class="form">
      <label>Name <input id="obName" value="${esc(ob.name)}" autocomplete="name"></label>
      <label>Phone <input id="obPhone" value="${esc(ob.phone)}" autocomplete="tel"></label>
      <label>Email <input id="obEmail" type="email" value="${esc(ob.email)}" autocomplete="email"></label>
      <p class="muted small">Privacy: female members' phone numbers are hidden by default in the member list.</p></div>`;
  } else {
    $("#onboardTitle").textContent = "Pick your bottom bar";
    $("#onboardBody").innerHTML = `<p class="muted">Choose 3 to 6 tabs you use most. The rest stay on the dashboard.</p>
      <div class="check-grid">${TOOLS.map((t) =>
        `<label class="check"><input type="checkbox" value="${t.id}" ${navTabs.includes(t.id) ? "checked" : ""}> ${esc(t.name)}</label>`).join("")}</div>
      <p class="muted small" id="obMsg"></p>`;
  }
}
function openOnboard() { obStep = 0; $("#onboardOverlay").hidden = false; renderOnboard(); }
function closeOnboard() { $("#onboardOverlay").hidden = true; }
$("#onboardBtn").addEventListener("click", openOnboard);
$("#onboardSkip").addEventListener("click", closeOnboard);
$("#onboardBack").addEventListener("click", () => { if (obStep > 0) { obStep--; renderOnboard(); } });
$("#onboardNext").addEventListener("click", () => {
  if (obStep === 4) {
    ob.name = $("#obName").value.trim();
    ob.phone = $("#obPhone").value.trim();
    ob.email = $("#obEmail").value.trim();
  }
  if (obStep === 5) {
    const picked = $$("#onboardBody input:checked").map((i) => i.value);
    if (picked.length < 3 || picked.length > 6) {
      $("#obMsg").textContent = "Pick between 3 and 6 tabs.";
      return;
    }
    if (!picked.includes("dashboard")) picked.unshift("dashboard");
    navTabs = picked.slice(0, 6);
    save("navTabs", navTabs);
    profile = { club: ob.club || "Demo club", wing: ob.wing || "PR & Media",
      role: ob.role || "Executive", name: ob.name, phone: ob.phone, email: ob.email };
    save("profile", profile);
    closeOnboard(); renderAll(); go("dashboard");
    return;
  }
  obStep++; renderOnboard();
});

$$("[data-head]").forEach((head) => {
  const t = TOOLS.find((x) => x.id === head.dataset.head);
  if (t) head.insertAdjacentHTML("afterbegin",
    `<span class="tile" style="--tool:${t.color};--tool2:${t.color2}">${svgIcon(t.icon)}</span>`);
});

/* ---------- v1.2 dashboard, search and micro-interactions ---------- */
const toolById = (id) => TOOLS.find((t) => t.id === id) || TOOLS[0];
const fmtDate = (value) => value ? new Date(value + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "";
let toastTimer;
function showToast(message) {
  const toast = $("#toast"); if (!toast) return;
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}
function logActivity(text, kind = "dashboard", render = true) {
  if (!Array.isArray(store.activity)) store.activity = [];
  store.activity.unshift({ id: uid(), kind, text, at: new Date().toISOString().slice(0, 10) });
  store.activity = store.activity.slice(0, 30); save("activity", store.activity);
  if (render) renderPulse();
}
function upcomingItems() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const rows = [
    ...store.events.map((x) => ({ title: x.name, date: x.date, kind: "events", label: "Event" })),
    ...store.tasks.filter((x) => !x.done).map((x) => ({ title: x.title, date: x.due, kind: "events", label: "Task due" })),
    ...store.posts.map((x) => ({ title: x.title, date: x.date, kind: "pr", label: `${x.platform} post` })),
    ...store.meetings.map((x) => ({ title: x.title, date: x.date, kind: "meetings", label: "Meeting" })),
    ...store.opportunities.map((x) => ({ title: x.title, date: x.deadline, kind: "opportunities", label: "Deadline" }))
  ].filter((x) => x.date && new Date(x.date + "T00:00:00") >= today)
   .sort((a, b) => a.date.localeCompare(b.date));
  return rows;
}
function renderPulse() {
  if (!$("#quickGrid")) return;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  $("#heroGreeting").textContent = profile?.name ? `${greeting}, ${profile.name.split(" ")[0]}` : "For governing bodies, executives and associates";
  const upcoming = upcomingItems();
  $("#heroNext").innerHTML = upcoming.length
    ? `<button class="next-pill" type="button" data-go="${upcoming[0].kind}"><i></i><span>Next: ${esc(upcoming[0].title)} · ${fmtDate(upcoming[0].date)}</span></button>` : "";
  const quick = [
    ["caption", "Caption", "captionForm"], ["events", "Add task", "taskForm"],
    ["events", "New event", "eventForm"], ["pr", "Plan post", "postForm"],
    ["members", "Add member", "memberForm"], ["meetings", "Meeting", "meetingForm"]
  ];
  $("#quickGrid").innerHTML = quick.map(([id, label, form]) => {
    const t = toolById(id);
    return `<button class="quick-action" type="button" data-quick="${id}:${form}" style="--tool:${t.color};--tool2:${t.color2}"><span class="tile">${svgIcon(t.icon)}</span>${label}</button>`;
  }).join("");
  $("#quickSheetGrid").innerHTML = quick.concat([["docs", "Document", "docForm"], ["opportunities", "Deadline", "oppForm"]]).map(([id, label, form]) => {
    const t = toolById(id);
    return `<button class="quick-action" type="button" data-quick="${id}:${form}" style="--tool:${t.color};--tool2:${t.color2}"><span class="tile">${svgIcon(t.icon)}</span>${label}</button>`;
  }).join("");
  const totalTasks = store.tasks.length, doneTasks = store.tasks.filter((x) => x.done).length;
  const pct = totalTasks ? Math.round(doneTasks / totalTasks * 100) : 0;
  const circumference = 2 * Math.PI * 46;
  $("#taskDonut").innerHTML = `<svg viewBox="0 0 112 112" aria-hidden="true">
    <circle cx="56" cy="56" r="46" fill="none" stroke="var(--surface2)" stroke-width="13"/>
    <circle cx="56" cy="56" r="46" fill="none" stroke="url(#donutGrad)" stroke-width="13" stroke-linecap="round"
      stroke-dasharray="${circumference}" stroke-dashoffset="${circumference * (1 - pct / 100)}" style="transition:stroke-dashoffset .8s ease"/>
    <defs><linearGradient id="donutGrad"><stop offset="0%" stop-color="#0a6b3a"/><stop offset="100%" stop-color="#14b8a6"/></linearGradient></defs></svg>
    <div class="donut-center"><strong>${pct}%</strong><span>tasks done</span></div>`;
  $("#pulseText").textContent = totalTasks
    ? `${doneTasks} of ${totalTasks} tasks complete. ${upcoming.length ? `${upcoming.length} dated items are coming up.` : "No dated items are waiting."}`
    : "Add your first task and watch club momentum build.";
  const metrics = [
    ["members", store.members.length, "Members", "linear-gradient(135deg,#6d28d9,#be185d)"],
    ["events", store.events.length, "Events planned", "linear-gradient(135deg,#047857,#65a30d)"],
    ["opportunities", store.opportunities.filter((x) => new Date(x.deadline + "T00:00:00") >= new Date()).length, "Open deadlines", "linear-gradient(135deg,#be185d,#7c3aed)"],
    ["pr", store.posts.filter((x) => x.status !== "Posted").length, "Posts in pipeline", "linear-gradient(135deg,#075985,#0e7490)"]
  ];
  $("#metricGrid").innerHTML = metrics.map(([id, value, label, bg]) => {
    const t = toolById(id);
    return `<button class="metric-card" type="button" data-go="${id}" style="background:${bg}">${svgIcon(t.icon)}<span><strong>${value}</strong><span>${label}</span></span></button>`;
  }).join("");
  const wingCounts = {};
  store.tasks.filter((x) => !x.done).forEach((x) => { const k = x.owner || "Unassigned"; wingCounts[k] = (wingCounts[k] || 0) + 1; });
  if (!Object.keys(wingCounts).length) store.members.forEach((m) => { wingCounts[m.wing] = (wingCounts[m.wing] || 0) + 1; });
  const wingRows = Object.entries(wingCounts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const maxWing = Math.max(1, ...wingRows.map((x) => x[1]));
  const barColors = [["#0b4f8a","#6d28d9"],["#047857","#65a30d"],["#be185d","#f59e0b"],["#0e7490","#2563eb"],["#b45309","#be185d"]];
  $("#wingBars").innerHTML = wingRows.length ? wingRows.map(([name, count], i) =>
    `<div class="wing-row"><span>${esc(name)}</span><span class="bar-track"><span class="bar-fill" style="display:block;width:${count / maxWing * 100}%;--bar:${barColors[i][0]};--bar2:${barColors[i][1]}"></span></span><strong>${count}</strong></div>`).join("")
    : `<p class="muted">No open wing work yet.</p>`;
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() + i); return d; });
  $("#weekStrip").innerHTML = days.map((d, i) => {
    const iso = d.toISOString().slice(0, 10);
    const dots = upcoming.filter((x) => x.date === iso).slice(0, 3);
    return `<button class="day-cell ${i === 0 ? "today" : ""}" type="button" data-day="${iso}" aria-label="${d.toDateString()}">
      <small>${d.toLocaleDateString("en-GB", { weekday: "short" })}</small><strong>${d.getDate()}</strong>
      <span class="dots">${dots.map((x) => `<i style="background:${toolById(x.kind).color}"></i>`).join("")}</span></button>`;
  }).join("");
  $("#upcomingList").innerHTML = upcoming.slice(0, 6).map((x) => {
    const t = toolById(x.kind);
    return `<button class="timeline-item" type="button" data-go="${x.kind}" style="--tool:${t.color};--tool2:${t.color2}">
      <span class="timeline-icon">${svgIcon(t.icon)}</span><span><strong>${esc(x.title)}</strong><small>${esc(x.label)}</small></span>
      <span class="timeline-date">${fmtDate(x.date)}</span></button>`;
  }).join("") || emptyState("Nothing dated yet", "Add an event, task, post or deadline.");
  $("#announcementList").innerHTML = (store.announcements || []).slice(0, 4).map((x) =>
    `<article class="announcement"><div class="row"><strong>${esc(x.title)}</strong><span class="badge">${esc(x.tag || "Notice")}</span></div>
     ${x.body ? `<p>${esc(x.body)}</p>` : ""}<p class="small muted">${fmtDate(x.date)}</p></article>`).join("")
    || emptyState("No announcements", "Post the first club notice below.");
  const poll = (store.polls || [])[0];
  if (poll) {
    const total = poll.options.reduce((sum, o) => sum + o.votes, 0) || 1;
    $("#pollBox").innerHTML = `<p><strong>${esc(poll.question)}</strong></p>` + poll.options.map((o, i) => {
      const pctVote = Math.round(o.votes / total * 100);
      return `<button class="poll-option ${poll.voted === i ? "selected" : ""}" type="button" data-vote="${i}" style="--pct:${pctVote}%">
        <span class="row"><span>${esc(o.label)}${poll.voted === i ? " ✓" : ""}</span><strong>${pctVote}%</strong></span></button>`;
    }).join("") + `<p class="muted small">${total} demo votes · tap to vote or change your vote</p>`;
  }
  $("#activityList").innerHTML = (store.activity || []).slice(0, 7).map((x) => {
    const t = toolById(x.kind);
    return `<button class="timeline-item" type="button" data-go="${t.id}" style="--tool:${t.color};--tool2:${t.color2}">
      <span class="timeline-icon">${svgIcon(t.icon)}</span><span><strong>${esc(x.text)}</strong><small>${esc(t.name)}</small></span>
      <span class="timeline-date">${fmtDate(x.at)}</span></button>`;
  }).join("") || emptyState("No activity yet", "Your club actions will appear here.");
}
function renderSavedCaptions() {
  const box = $("#savedCaptionList"); if (!box) return;
  $("#savedCaptionCount").textContent = `${savedCaptions.length} saved`;
  box.innerHTML = savedCaptions.length ? savedCaptions.map((text, i) =>
    `<article class="item"><div class="output">${esc(text)}</div>
     <p class="caption-meta"><button class="btn primary" type="button" data-copy="${esc(text)}">Copy</button>
     <button class="btn" type="button" data-remove-caption="${i}">Remove</button></p></article>`).join("")
    : emptyState("No saved captions", "Generate captions and save the best one.");
}
function openQuickTarget(spec) {
  const [view, formId] = spec.split(":");
  $("#quickOverlay").hidden = true; go(view);
  setTimeout(() => {
    const form = document.getElementById(formId);
    form?.scrollIntoView({ behavior: "smooth", block: "center" });
    form?.querySelector("input,select,textarea")?.focus({ preventScroll: true });
  }, 80);
}
function searchIndex() {
  return [
    ...TOOLS.map((t) => ({ title: t.name, sub: t.desc, kind: t.id })),
    ...store.members.map((m) => ({ title: m.name, sub: `${m.role} · ${m.wing}`, kind: "members" })),
    ...store.events.map((x) => ({ title: x.name, sub: `Event · ${fmtDate(x.date)}`, kind: "events" })),
    ...store.tasks.map((x) => ({ title: x.title, sub: `Task · ${x.owner || "Unassigned"}`, kind: "events" })),
    ...store.posts.map((x) => ({ title: x.title, sub: `${x.platform} · ${x.status}`, kind: "pr" })),
    ...store.docs.map((x) => ({ title: x.title, sub: x.category, kind: "docs" })),
    ...store.meetings.map((x) => ({ title: x.title, sub: `Meeting · ${fmtDate(x.date)}`, kind: "meetings" })),
    ...store.opportunities.map((x) => ({ title: x.title, sub: `Deadline · ${fmtDate(x.deadline)}`, kind: "opportunities" })),
    ...(store.announcements || []).map((x) => ({ title: x.title, sub: "Announcement", kind: "dashboard" }))
  ];
}
function renderSearch() {
  const q = $("#globalSearch").value.trim().toLowerCase();
  const results = searchIndex().filter((x) => !q || (x.title + " " + x.sub).toLowerCase().includes(q)).slice(0, 12);
  $("#searchResults").innerHTML = results.length ? results.map((x) => {
    const t = toolById(x.kind);
    return `<button class="search-result" type="button" data-search-go="${x.kind}" style="--tool:${t.color};--tool2:${t.color2}">
      <span class="tile">${svgIcon(t.icon)}</span><span><strong>${esc(x.title)}</strong><small>${esc(x.sub)}</small></span></button>`;
  }).join("") : emptyState("No matches", "Try a shorter search.");
}
function openSearch() { $("#searchOverlay").hidden = false; renderSearch(); setTimeout(() => $("#globalSearch").focus(), 40); }
$("#searchBtn").innerHTML = svgIcon("search");
$(".command-icon").innerHTML = svgIcon("search");
$("#commandBar")?.addEventListener("click", openSearch);
$("#searchBtn")?.addEventListener("click", openSearch);
$("#globalSearch")?.addEventListener("input", renderSearch);
$("#quickAddBtn")?.addEventListener("click", () => { $("#quickOverlay").hidden = false; });
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); openSearch(); }
  if (e.key === "Escape") { $("#searchOverlay").hidden = true; $("#quickOverlay").hidden = true; }
});
$("#announcementForm")?.addEventListener("submit", (e) => {
  e.preventDefault(); const f = new FormData(e.target);
  store.announcements.unshift({ id: uid(), title: f.get("title"), body: f.get("body"), tag: "Notice", date: new Date().toISOString().slice(0, 10) });
  save("announcements", store.announcements); e.target.reset();
  logActivity(`Posted announcement: ${f.get("title")}`, "dashboard", false); renderAll(); showToast("Announcement posted");
});
$("#pollForm")?.addEventListener("submit", (e) => {
  e.preventDefault(); const f = new FormData(e.target);
  const options = String(f.get("options")).split(",").map((x) => x.trim()).filter(Boolean).slice(0, 5);
  if (options.length < 2) { showToast("Add at least two options"); return; }
  store.polls.unshift({ id: uid(), question: f.get("question"), voted: null, options: options.map((label) => ({ label, votes: 0 })) });
  save("polls", store.polls); e.target.reset();
  logActivity(`Started poll: ${f.get("question")}`, "dashboard", false); renderAll(); showToast("Poll started");
});
$("#docSearch")?.addEventListener("input", renderDocs);
$("#aiSearch")?.addEventListener("input", renderAI);
document.addEventListener("click", (e) => {
  if (e.target.closest("[data-close-quick]")) $("#quickOverlay").hidden = true;
  if (e.target.closest("[data-close-search]")) $("#searchOverlay").hidden = true;
  const searchGo = e.target.closest("[data-search-go]");
  if (searchGo) { $("#searchOverlay").hidden = true; go(searchGo.dataset.searchGo); }
  const day = e.target.closest("[data-day]");
  if (day) {
    const items = upcomingItems().filter((x) => x.date === day.dataset.day);
    showToast(items.length ? `${items.length} item${items.length > 1 ? "s" : ""}: ${items[0].title}` : "Nothing scheduled that day");
  }
  const vote = e.target.closest("[data-vote]");
  if (vote && store.polls?.[0]) {
    const poll = store.polls[0], next = Number(vote.dataset.vote);
    if (poll.voted !== null && poll.options[poll.voted]) poll.options[poll.voted].votes = Math.max(0, poll.options[poll.voted].votes - 1);
    if (poll.voted === next) poll.voted = null;
    else { poll.options[next].votes++; poll.voted = next; }
    save("polls", store.polls); renderPulse(); showToast(poll.voted === null ? "Vote removed" : "Vote counted");
  }
  const chip = e.target.closest("[data-post-filter],[data-wing-filter],[data-doc-filter],[data-opp-filter],[data-ai-filter]");
  if (chip) {
    if (chip.dataset.postFilter) { postFilter = chip.dataset.postFilter; $$("[data-post-filter]").forEach((x) => x.classList.toggle("active", x === chip)); renderPosts(); }
    if (chip.dataset.wingFilter) { wingFilter = chip.dataset.wingFilter; renderMembers(); }
    if (chip.dataset.docFilter) { docFilter = chip.dataset.docFilter; renderDocs(); }
    if (chip.dataset.oppFilter) { oppFilter = chip.dataset.oppFilter; $$("[data-opp-filter]").forEach((x) => x.classList.toggle("active", x === chip)); renderOpps(); }
    if (chip.dataset.aiFilter) { aiFilter = chip.dataset.aiFilter; renderAI(); }
  }
  const check = e.target.closest("[data-check-event]");
  if (check) {
    const [id, index] = check.dataset.checkEvent.split(":");
    const event = store.events.find((x) => x.id === id); if (!event) return;
    event.doneItems = event.doneItems || [];
    const i = Number(index);
    event.doneItems = event.doneItems.includes(i) ? event.doneItems.filter((x) => x !== i) : [...event.doneItems, i];
    save("events", store.events); renderEvents();
    if (event.doneItems.length === event.checklist.length) { logActivity(`Event fully ready: ${event.name}`, "events"); showToast("Event checklist complete"); celebrate(); }
  }
  const rsvpBtn = e.target.closest("[data-rsvp]");
  if (rsvpBtn) {
    const [id, choice] = rsvpBtn.dataset.rsvp.split(":");
    const event = store.events.find((x) => x.id === id); if (!event) return;
    event.rsvp = event.rsvp || { going: 0, maybe: 0 };
    if (event.rsvpChoice) event.rsvp[event.rsvpChoice] = Math.max(0, event.rsvp[event.rsvpChoice] - 1);
    if (event.rsvpChoice === choice) event.rsvpChoice = null;
    else { event.rsvp[choice]++; event.rsvpChoice = choice; }
    save("events", store.events); renderEvents(); showToast(event.rsvpChoice ? `RSVP: ${choice}` : "RSVP removed");
  }
  const saveCaption = e.target.closest("[data-save-caption]");
  if (saveCaption) {
    const text = saveCaption.dataset.saveCaption;
    savedCaptions = savedCaptions.includes(text) ? savedCaptions.filter((x) => x !== text) : [text, ...savedCaptions];
    save("savedCaptions", savedCaptions); renderSavedCaptions(); renderDashboard();
    saveCaption.textContent = savedCaptions.includes(text) ? "Saved" : "Save caption";
    saveCaption.classList.toggle("saved", savedCaptions.includes(text));
    showToast(savedCaptions.includes(text) ? "Caption saved" : "Caption removed");
  }
  const removeCaption = e.target.closest("[data-remove-caption]");
  if (removeCaption) { savedCaptions.splice(Number(removeCaption.dataset.removeCaption), 1); save("savedCaptions", savedCaptions); renderSavedCaptions(); renderDashboard(); }
  const saveOpp = e.target.closest("[data-save-opp]");
  if (saveOpp) {
    const id = saveOpp.dataset.saveOpp;
    savedOpps = savedOpps.includes(id) ? savedOpps.filter((x) => x !== id) : [...savedOpps, id];
    save("savedOpps", savedOpps); renderOpps(); showToast(savedOpps.includes(id) ? "Opportunity saved" : "Removed from saved");
  }
  const favAI = e.target.closest("[data-fav-ai]");
  if (favAI) {
    const name = favAI.dataset.favAi;
    favouriteAI = favouriteAI.includes(name) ? favouriteAI.filter((x) => x !== name) : [...favouriteAI, name];
    save("favouriteAI", favouriteAI); renderAI(); showToast(favouriteAI.includes(name) ? `${name} saved` : `${name} removed`);
  }
  const meetingTasks = e.target.closest("[data-meeting-tasks]");
  if (meetingTasks) {
    const meeting = store.meetings.find((x) => x.id === meetingTasks.dataset.meetingTasks); if (!meeting) return;
    const lines = String(meeting.actions || "").split("\n").map((x) => x.trim()).filter(Boolean);
    lines.forEach((line) => {
      const parts = line.split("—").map((x) => x.trim());
      store.tasks.unshift({ id: uid(), title: parts[0], owner: parts[1] || "Unassigned", due: "", done: false });
    });
    save("tasks", store.tasks);
    logActivity(`Created ${lines.length} tasks from ${meeting.title}`, "meetings", false);
    renderAll(); showToast(`${lines.length} action items added to tasks`);
  }
});
renderPulse();

renderAll();
if (!profile) openOnboard();

/* ---------- v1.3 summaries, focus, calendar, backup ---------- */
function celebrate() {
  try { navigator.vibrate?.(35); } catch {}
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const layer = document.createElement("div"); layer.className = "confetti"; layer.setAttribute("aria-hidden", "true");
  const colors = ["#ffd166", "#0b4f8a", "#6d28d9", "#be185d", "#0a6b3a", "#0e7490"];
  layer.innerHTML = Array.from({ length: 42 }, (_, i) =>
    `<i style="left:${Math.random() * 100}%;background:${colors[i % colors.length]};--drift:${Math.round(Math.random() * 180 - 90)}px;animation-delay:${Math.random() * .18}s"></i>`).join("");
  document.body.append(layer); setTimeout(() => layer.remove(), 1700);
}
function summaryData(id) {
  const openTasks = store.tasks.filter((x) => !x.done).length;
  const data = {
    caption: ["Content engine", "Turn every programme into a post members actually read.", [[savedCaptions.length, "saved captions"], [3, "languages"], [3, "options each time"]], []],
    pr: ["Media pipeline", "Releases, coverage and posts moving in one visible pipeline.", [[store.coverage.length, "coverage stories"], [store.posts.filter((x) => x.status === "Ready").length, "ready posts"], [store.posts.filter((x) => x.status === "Posted").length, "posted"]],
      ["Draft", "Ready", "Posted"].map((x) => [x, store.posts.filter((p) => p.status === x).length])],
    events: ["Programme control room", "Checklists, owners and RSVP readiness before event day.", [[store.events.length, "events"], [openTasks, "open tasks"], [store.events.reduce((n, x) => n + (x.rsvp?.going || 0), 0), "going"]], []],
    members: ["People, safely organised", "Wings and roles at a glance, with privacy built in.", [[store.members.length, "members"], [new Set(store.members.map((m) => m.wing)).size, "wings"], [store.members.filter((m) => m.gender === "female").length, "phones protected"]],
      [...new Set(store.members.map((m) => m.role))].map((r) => [r, store.members.filter((m) => m.role === r).length])],
    meetings: ["Decisions that survive", "Agenda to action items, without losing the thread.", [[store.meetings.length, "meetings"], [store.meetings.filter((x) => x.actions).length, "with actions"], [openTasks, "open tasks"]], []],
    docs: ["Tenure memory", "The next committee starts with your templates, not from zero.", [[store.docs.length, "documents"], [new Set(store.docs.map((x) => x.category)).size, "categories"], [store.docs.filter((x) => x.link).length, "linked files"]],
      [...new Set(store.docs.map((x) => x.category))].map((c) => [c, store.docs.filter((x) => x.category === c).length])],
    opportunities: ["Deadline radar", "Saved chances and closing dates members should not miss.", [[store.opportunities.length, "opportunities"], [savedOpps.length, "saved"], [store.opportunities.filter((x) => (new Date(x.deadline + "T00:00:00") - new Date()) / 86400000 <= 14 && new Date(x.deadline + "T00:00:00") >= new Date()).length, "closing soon"]], []],
    ai: ["AI, taught by task", "Grok first for captions and ideas, then specialist tools.", [[window.CAMPUSKIT_AI_TOOLS.length, "tools"], [favouriteAI.length, "favourites"], [6, "free tiers"]], []]
  };
  return data[id];
}
function renderSummaries() {
  TOOLS.filter((t) => t.id !== "dashboard").forEach((t) => {
    const view = document.getElementById("view-" + t.id); if (!view) return;
    let banner = view.querySelector(".summary-banner");
    if (!banner) {
      banner = document.createElement("article"); banner.className = "summary-banner";
      view.querySelector(".page-head")?.after(banner);
    }
    const [title, text, stats, bars] = summaryData(t.id);
    const max = Math.max(1, ...bars.map((x) => x[1]));
    banner.style.setProperty("--tool", t.color); banner.style.setProperty("--tool2", t.color2);
    banner.innerHTML = `<p class="eyebrow">${esc(t.name)}</p><h2>${esc(title)}</h2><p>${esc(text)}</p>
      <div class="summary-stats">${stats.map(([v, l]) => `<div><strong>${v}</strong><span>${esc(l)}</span></div>`).join("")}</div>
      ${bars.length ? `<div class="mini-bars">${bars.slice(0, 4).map(([label, value]) =>
        `<div class="mini-bar"><span>${esc(label)}</span><span class="bar-track"><span class="bar-fill" style="display:block;width:${value / max * 100}%"></span></span><strong>${value}</strong></div>`).join("")}</div>` : ""}`;
  });
}
function renderFocus() {
  const box = $("#focusList"); if (!box) return;
  const tasks = [...store.tasks].sort((a, b) => Number(a.done) - Number(b.done) || String(a.due).localeCompare(String(b.due))).slice(0, 3);
  const nearest = upcomingItems()[0];
  box.innerHTML = tasks.map((x) =>
    `<div class="focus-item"><button class="focus-check ${x.done ? "done" : ""}" type="button" data-done="${x.id}" aria-label="${x.done ? "Reopen" : "Complete"} ${esc(x.title)}">${x.done ? svgIcon("check") : ""}</button>
     <span><strong>${esc(x.title)}</strong><small>${esc(x.owner || "Unassigned")}${x.due ? " · due " + fmtDate(x.due) : ""}</small></span>
     <span class="badge ${x.done ? "good" : "warn"}">${x.done ? "Done" : "Focus"}</span></div>`).join("")
    + (nearest ? `<div class="focus-item"><span class="timeline-icon" style="--tool:${toolById(nearest.kind).color};--tool2:${toolById(nearest.kind).color2}">${svgIcon(toolById(nearest.kind).icon)}</span>
       <span><strong>${esc(nearest.title)}</strong><small>${esc(nearest.label)} · ${fmtDate(nearest.date)}</small></span><span class="badge solid">Next</span></div>` : "");
  const taskScore = store.tasks.length ? store.tasks.filter((x) => x.done).length / store.tasks.length : 0;
  const health = Math.round((taskScore * .4 + Math.min(store.members.length / 20, 1) * .2 +
    Math.min(store.events.length / 3, 1) * .2 + Math.min(store.docs.length / 5, 1) * .2) * 100);
  $("#healthScore").textContent = `Club health ${health}%`;
}
function renderTemplates() {
  const box = $("#captionTemplates"); if (!box || box.children.length) return;
  const templates = [
    ["Workshop recap", "Energetic · English", "workshop", "energetic", "english", "linear-gradient(135deg,#b45309,#be185d)"],
    ["Orientation welcome", "Warm · Bangla", "orientation", "warm", "bangla", "linear-gradient(135deg,#047857,#0e7490)"],
    ["Recruitment call", "Energetic · Banglish", "recruitment", "energetic", "banglish", "linear-gradient(135deg,#6d28d9,#2563eb)"],
    ["Achievement post", "Formal · English", "achievement", "formal", "english", "linear-gradient(135deg,#12365e,#be185d)"]
  ];
  box.innerHTML = templates.map(([title, sub, type, tone, lang, bg]) =>
    `<button class="template-card" type="button" data-template="${type}:${tone}:${lang}" style="background:${bg}"><strong>${title}</strong><span>${sub}</span></button>`).join("");
}
function renderMonth() {
  const grid = $("#monthGrid"); if (!grid) return;
  const now = new Date(), year = now.getFullYear(), month = now.getMonth();
  $("#monthTitle").textContent = now.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const first = new Date(year, month, 1), start = (first.getDay() + 6) % 7;
  const count = new Date(year, month + 1, 0).getDate();
  const dated = new Set(upcomingItems().map((x) => x.date));
  let html = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => `<span class="month-dow">${d}</span>`).join("");
  html += Array.from({ length: start }, () => `<span class="month-day blank"></span>`).join("");
  html += Array.from({ length: count }, (_, i) => {
    const day = i + 1, iso = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return `<button class="month-day ${day === now.getDate() ? "today" : ""} ${dated.has(iso) ? "has-item" : ""}" type="button" data-month-day="${iso}">${day}</button>`;
  }).join("");
  grid.innerHTML = html;
}
document.addEventListener("click", (e) => {
  const scrollBtn = e.target.closest("[data-scroll-to]");
  if (scrollBtn) document.getElementById(scrollBtn.dataset.scrollTo)?.scrollIntoView({ behavior: "smooth", block: "center" });
  const template = e.target.closest("[data-template]");
  if (template) {
    const [type, tone, lang] = template.dataset.template.split(":");
    const form = $("#captionForm");
    form.elements.type.value = type; form.elements.tone.value = tone; form.elements.lang.value = lang;
    form.scrollIntoView({ behavior: "smooth", block: "center" }); showToast("Template applied");
  }
  const monthDay = e.target.closest("[data-month-day]");
  if (monthDay) {
    const input = $("#eventForm").elements.date; input.value = monthDay.dataset.monthDay;
    $("#eventForm").scrollIntoView({ behavior: "smooth", block: "center" });
    showToast(`Event date set to ${fmtDate(monthDay.dataset.monthDay)}`);
  }
});
$("#exportBtn")?.addEventListener("click", () => {
  const data = {};
  Object.keys(localStorage).filter((k) => k.startsWith("ck_")).forEach((k) => {
    try { data[k.slice(3)] = JSON.parse(localStorage.getItem(k)); } catch {}
  });
  if (Array.isArray(data.members)) data.members = data.members.map((m) =>
    m.gender === "female" ? { ...m, phone: "" } : m);
  const blob = new Blob([JSON.stringify({ app: "Campus Klub", version: "1.3.0", exportedAt: new Date().toISOString(), data }, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
  a.download = "campus-klub-workspace.json"; a.click(); URL.revokeObjectURL(a.href);
  showToast("Privacy-safe workspace exported");
});
$("#importFile")?.addEventListener("change", async (e) => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (parsed.app !== "Campus Klub" || !parsed.data || typeof parsed.data !== "object") throw new Error("bad file");
    Object.entries(parsed.data).forEach(([key, value]) => localStorage.setItem("ck_" + key, JSON.stringify(value)));
    showToast("Workspace imported"); setTimeout(() => location.reload(), 500);
  } catch { showToast("That is not a Campus Klub workspace file"); }
});
if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
renderSummaries(); renderFocus(); renderMonth(); renderTemplates();


/* ---------- v1.4 Material 3: seed colour + ripple ---------- */
(function(){
  const applySeed=(seed)=>{
    document.documentElement.dataset.seed=seed;
    document.querySelectorAll(".seed-btn").forEach(b=>{
      const on=b.dataset.seed===seed;
      b.classList.toggle("active",on);
      b.setAttribute("aria-checked",on?"true":"false");
    });
  };
  applySeed(load("seed","blue"));
  document.querySelectorAll(".seed-btn").forEach(b=>b.addEventListener("click",()=>{
    applySeed(b.dataset.seed); save("seed",b.dataset.seed);
    if(typeof showToast==="function") showToast("Theme colour updated");
  }));
  document.addEventListener("pointerdown",(e)=>{
    const t=e.target.closest(".btn,.chip,.icon-btn,.bottom-nav button,.tool-card,.quick-action,.seed-btn");
    if(!t) return;
    const r=t.getBoundingClientRect(), d=Math.max(r.width,r.height);
    const s=document.createElement("span");
    s.className="ripple";
    s.style.width=s.style.height=d+"px";
    s.style.left=(e.clientX-r.left-d/2)+"px";
    s.style.top=(e.clientY-r.top-d/2)+"px";
    if(getComputedStyle(t).position==="static") t.style.position="relative";
    t.style.overflow="hidden";
    t.appendChild(s); setTimeout(()=>s.remove(),600);
  },{passive:true});
})();
