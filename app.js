"use strict";

const TOOLS = [
  { id: "dashboard", icon: "⌂", name: "Dashboard", desc: "All tools and your bottom bar" },
  { id: "caption", icon: "✎", name: "Caption Studio", desc: "Bangla, English and Banglish captions" },
  { id: "pr", icon: "▣", name: "PR Dashboard", desc: "Press releases, coverage, post calendar" },
  { id: "events", icon: "✓", name: "Event Planner", desc: "Checklists and wing tasks" },
  { id: "members", icon: "◎", name: "Member Manager", desc: "Wings, roles and privacy-safe contacts" },
  { id: "meetings", icon: "☰", name: "Meeting Tools", desc: "Agenda, minutes, action items" },
  { id: "docs", icon: "▤", name: "Document Vault", desc: "Constitution, templates, handover" },
  { id: "opportunities", icon: "★", name: "Opportunity Board", desc: "Deadlines members should not miss" },
  { id: "ai", icon: "✦", name: "AI Tools for Clubs", desc: "Grok first, then tools by task" }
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
    return `<button type="button" data-go="${t.id}" class="${currentView === t.id ? "active" : ""}">
      <span class="icon">${t.icon}</span>${esc(t.name.replace(" for Clubs", ""))}</button>`;
  }).join("");
}
function renderDashboard() {
  $("#toolGrid").innerHTML = TOOLS.filter((t) => t.id !== "dashboard").map((t) =>
    `<button type="button" class="tool-card" data-go="${t.id}">
       <span class="icon">${t.icon}</span><strong>${esc(t.name)}</strong><span>${esc(t.desc)}</span>
     </button>`).join("");
  $("#navPicker").innerHTML = TOOLS.map((t) =>
    `<label class="check"><input type="checkbox" value="${t.id}" ${navTabs.includes(t.id) ? "checked" : ""}> ${esc(t.name)}</label>`).join("");
  $("#profileLine").textContent = profile
    ? `${profile.club} · ${profile.wing} · ${profile.role}`
    : "Demo club workspace";
}
document.addEventListener("click", (e) => {
  const goBtn = e.target.closest("[data-go]");
  if (goBtn) go(goBtn.dataset.go);
  const copyBtn = e.target.closest("[data-copy]");
  if (copyBtn) copyText(copyBtn.dataset.copy, copyBtn);
  const delBtn = e.target.closest("[data-del]");
  if (delBtn) {
    const [key, id] = delBtn.dataset.del.split(":");
    store[key] = store[key].filter((x) => x.id !== id);
    save(key, store[key]);
    renderAll();
  }
  const doneBtn = e.target.closest("[data-done]");
  if (doneBtn) {
    const task = store.tasks.find((x) => x.id === doneBtn.dataset.done);
    if (task) { task.done = !task.done; save("tasks", store.tasks); renderTasks(); }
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
$("#themeBtn").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  $("#themeBtn").textContent = next === "dark" ? "Light" : "Dark";
  save("theme", next);
});
if (load("theme", "light") === "dark") {
  document.documentElement.dataset.theme = "dark";
  $("#themeBtn").textContent = "Light";
}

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
    return `<article class="item"><h3>Option ${i + 1}</h3><div class="output">${esc(text)}</div>
      <p><button class="btn primary" type="button" data-copy="${esc(text)}">Copy</button></p></article>`;
  }).join("");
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
    render();
  });
}
function itemCard(key, item, title, meta) {
  return `<article class="item"><div class="row"><h3>${esc(title)}</h3>
    <button class="delete" type="button" data-del="${key}:${item.id}">Delete</button></div>
    <p class="muted">${meta}</p></article>`;
}
function renderCoverage() {
  $("#coverageList").innerHTML = store.coverage.length ? store.coverage.map((x) =>
    itemCard("coverage", x, x.headline,
      `${esc(x.outlet)}${x.date ? " · " + esc(x.date) : ""}${x.link ? ` · <a href="${esc(x.link)}" target="_blank" rel="noopener">Open link</a>` : ""}`)
  ).join("") : `<p class="muted">No coverage yet. Add your first story above.</p>`;
}
function renderPosts() {
  const sorted = [...store.posts].sort((a, b) => a.date.localeCompare(b.date));
  $("#postList").innerHTML = sorted.length ? sorted.map((x) =>
    itemCard("posts", x, x.title, `<span class="badge">${esc(x.platform)}</span><span class="badge">${esc(x.date)}</span><span class="badge">${esc(x.status)}</span>`)
  ).join("") : `<p class="muted">No posts planned yet.</p>`;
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
  $("#eventList").innerHTML = store.events.map((x) =>
    `<article class="item"><div class="row"><h3>${esc(x.name)}</h3>
     <button class="delete" type="button" data-del="events:${x.id}">Delete</button></div>
     <p><span class="badge">${esc(x.type)}</span>${x.date ? `<span class="badge">${esc(x.date)}</span>` : ""}</p>
     <ul>${(x.checklist || []).map((c) => `<li>${esc(c)}</li>`).join("")}</ul></article>`).join("")
    || `<p class="muted">No events yet.</p>`;
}
function renderTasks() {
  $("#taskList").innerHTML = store.tasks.length ? store.tasks.map((x) =>
    `<article class="item"><div class="row"><h3>${x.done ? "✓ " : ""}${esc(x.title)}</h3>
     <button class="delete" type="button" data-del="tasks:${x.id}">Delete</button></div>
     <p class="muted">${esc(x.owner || "Unassigned")}${x.due ? " · due " + esc(x.due) : ""}</p>
     <button class="btn" type="button" data-done="${x.id}">${x.done ? "Mark not done" : "Mark done"}</button></article>`).join("")
    : `<p class="muted">No tasks yet.</p>`;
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
  const list = store.members.filter((m) =>
    [m.name, m.wing, m.role].join(" ").toLowerCase().includes(q));
  $("#memberList").innerHTML = list.length ? list.map((m) =>
    `<article class="item"><div class="row"><h3>${esc(m.name)}</h3>
     <button class="delete" type="button" data-del="members:${m.id}">Delete</button></div>
     <p><span class="badge">${esc(m.role)}</span><span class="badge">${esc(m.wing)}</span></p>
     <p class="muted">Email: ${esc(m.email || "Not provided")}<br>Phone: ${esc(visiblePhone(m))}</p></article>`).join("")
    : `<p class="muted">No members match.</p>`;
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
     ${x.actions ? `<p><strong>Action items</strong></p><div class="output">${esc(x.actions)}</div>` : ""}
     </article>`).join("") || `<p class="muted">No meetings saved yet.</p>`;
}
function renderDocs() {
  $("#docList").innerHTML = store.docs.map((x) =>
    itemCard("docs", x, x.title,
      `<span class="badge">${esc(x.category)}</span> ${esc(x.note || "")}${x.link ? ` <a href="${esc(x.link)}" target="_blank" rel="noopener">Open</a>` : ""}`)
  ).join("") || `<p class="muted">No documents yet.</p>`;
}
function renderOpps() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const sorted = [...store.opportunities].sort((a, b) => a.deadline.localeCompare(b.deadline));
  $("#oppList").innerHTML = sorted.map((x) => {
    const days = Math.round((new Date(x.deadline + "T00:00:00") - today) / 86400000);
    const label = days < 0 ? "Closed" : days === 0 ? "Closes today" : `${days} days left`;
    return itemCard("opportunities", x, x.title,
      `${esc(x.org || "")} · deadline ${esc(x.deadline)} <span class="badge ${days <= 7 ? "warn" : "good"}">${label}</span>${x.link ? ` <a href="${esc(x.link)}" target="_blank" rel="noopener">Apply</a>` : ""}`);
  }).join("") || `<p class="muted">No opportunities yet.</p>`;
}
function renderAI() {
  $("#aiList").innerHTML = window.CAMPUSKIT_AI_TOOLS.map((t, i) =>
    `<article class="item">
       <p>${i === 0 ? `<span class="badge good">Start here</span>` : ""}<span class="badge">${esc(t.task)}</span><span class="badge">${esc(t.price)}</span></p>
       <h3>${esc(t.name)}</h3><p>${esc(t.why)}</p>
       <p><a href="${esc(t.link)}" target="_blank" rel="noopener">Open ${esc(t.name)}</a></p>
     </article>`).join("");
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
  renderDocs(); renderOpps(); renderAI();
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

renderAll();
if (!profile) openOnboard();
