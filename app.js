"use strict";

const APP_VERSION = "3.16.0";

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
  gear: '<circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06A1.7 1.7 0 0 0 15 19.4a1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09A1.7 1.7 0 0 0 9 19.4a1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09A1.7 1.7 0 0 0 4.6 9a1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.51 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9c.24.6.86 1 1.51 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1z"/>',
  orbit: '<circle cx="12" cy="12" r="3.2"/><ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(-24 12 12)"/><circle cx="19.2" cy="7.6" r="1.2" fill="currentColor" stroke="none"/>',
  shapes: '<circle cx="9" cy="9" r="4.5"/><rect x="12.5" y="12.5" width="8" height="8" rx="1.5"/><path d="M17.5 3.5l3.5 6h-7z"/>',
  notebook: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 3v18M12.5 8h3.5M12.5 12h3.5"/>',
  cut: '<circle cx="6" cy="6" r="2.6"/><circle cx="6" cy="18" r="2.6"/><path d="M8.2 7.8L20 19M8.2 16.2L20 5"/>',
  slides: '<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M12 17v3M8.5 21h7M8 13.5v-3M12 13.5V8M16 13.5v-5"/>',
  compass: '<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/><circle cx="12" cy="12" r=".9" fill="currentColor" stroke="none"/>',
  play: '<path d="M7 4.5v15l13-7.5z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.7 2.6 4 5.7 4 9s-1.3 6.4-4 9c-2.7-2.6-4-5.7-4-9s1.3-6.4 4-9z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.5 4.5l1.5 1.5M18 18l1.5 1.5M19.5 4.5L18 6M6 18l-1.5 1.5"/>'
};
/* Actual brand icons (nominative use, identification only): Grok/Canva/CapCut via IconPik, NotebookLM/Perplexity via Simple Icons, Gamma official favicon (static.gamma.app). Embedded locally, works offline. */
const BRAND_ICONS = {"grok": "<svg class=\"brand-mark\" aria-hidden=\"true\" viewBox=\"0 0 1024 1024\" fill=\"none\" xmlns=\"http://www.w3.org/2000/svg\">\n<path d=\"M395.479 633.828L735.91 381.105C752.599 368.715 776.454 373.548 784.406 392.792C826.26 494.285 807.561 616.253 724.288 699.996C641.016 783.739 525.151 802.104 419.247 760.277L303.556 814.143C469.49 928.202 670.987 899.995 796.901 773.282C896.776 672.843 927.708 535.937 898.785 412.476L899.047 412.739C857.105 231.37 909.358 158.874 1016.4 10.6326C1018.93 7.11771 1021.47 3.60279 1024 0L883.144 141.651V141.212L395.392 633.916\" fill=\"white\"/>\n<path d=\"M325.226 695.251C206.128 580.84 226.662 403.776 328.285 301.668C403.431 226.097 526.549 195.254 634.026 240.596L749.454 186.994C728.657 171.88 702.007 155.623 671.424 144.2C533.19 86.9942 367.693 115.465 255.323 228.382C147.234 337.081 113.244 504.215 171.613 646.833C215.216 753.423 143.739 828.818 71.7385 904.916C46.2237 931.893 20.6216 958.87 0 987.429L325.139 695.339\" fill=\"white\"/>\n</svg>", "canva": "<svg class=\"brand-mark\" aria-hidden=\"true\" viewBox=\"0 0 80 80\" xmlns=\"http://www.w3.org/2000/svg\"><defs><linearGradient id=\"canvaBg202\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#00C4CC\"/><stop offset=\".55\" stop-color=\"#5A32FA\"/><stop offset=\"1\" stop-color=\"#7D2AE7\"/></linearGradient></defs><rect width=\"80\" height=\"80\" fill=\"url(#canvaBg202)\"/><g transform=\"translate(-10 -10) scale(1.25)\"><path d=\"M57.2691 48.2052C56.939 48.2052 56.6485 48.484 56.3462 49.0928C52.9323 56.0153 47.0358 60.9134 40.2125 60.9134C32.3228 60.9134 27.437 53.7913 27.437 43.9522C27.437 27.2855 36.7232 17.6491 44.8796 17.6491C48.691 17.6491 51.0186 20.0443 51.0186 23.8559C51.0186 28.3796 48.4485 30.7748 48.4485 32.3702C48.4485 33.0864 48.8939 33.5201 49.7773 33.5201C53.3264 33.5201 57.4918 29.4419 57.4918 23.6808C57.4918 18.0947 52.63 13.9888 44.4737 13.9888C30.994 13.9888 19.0142 26.4858 19.0142 43.777C19.0142 57.1614 26.6572 66.0061 38.45 66.0061C50.9668 66.0061 58.2043 53.5526 58.2043 49.5105C58.2043 48.6153 57.7466 48.2052 57.2691 48.2052Z\" fill=\"white\"/></g></svg>", "notebooklm": "<svg class=\"brand-mark\" aria-hidden=\"true\" fill=\"#2f7cf6\" role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M11.999 3.201C5.372 3.201 0 8.528 0 15.101V20.8h2.212v-.568c0-2.666 2.178-4.827 4.866-4.827 2.688 0 4.866 2.16 4.866 4.827v.568h2.212v-.568c0-3.877-3.17-7.019-7.078-7.019A7.075 7.075 0 0 0 2.992 14.5a7.355 7.355 0 0 1 6.568-4.016c4.057 0 7.347 3.264 7.347 7.287V20.8h2.212V17.77c0-5.235-4.28-9.481-9.56-9.481a9.563 9.563 0 0 0-6.217 2.28A9.795 9.795 0 0 1 12 5.393c5.406 0 9.788 4.346 9.788 9.707V20.8H24V15.1c-.001-6.573-5.373-11.9-12.001-11.9Z\"/></svg>", "capcut": "<svg class=\"brand-mark\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"#ffffff\" fill-rule=\"evenodd\">\n  \n  <path d=\"M24.189 6.442V2.671l-4.535 2.383V4.91c.002-1.505-1.078-2.411-2.638-2.411H2.64C.993 2.5 0 3.407 0 4.91V8.72L6.354 12 0 15.316v3.8C0 20.595 1 21.5 2.64 21.5h14.373c1.56 0 2.639-.907 2.639-2.382v-.197l4.536 2.409v-3.828L13.64 12 24.19 6.443zM9.982 13.873l7.797 4.083H2.157l7.825-4.083zm7.741-7.828l-7.742 4.057-7.825-4.057h15.567z\" />\n</svg>", "gamma": "<svg class=\"brand-mark\" aria-hidden=\"true\" viewBox=\"0 0 192 192\" xmlns=\"http://www.w3.org/2000/svg\"><defs><linearGradient id=\"gammaBg202\" x1=\"0\" y1=\"0\" x2=\"0\" y2=\"1\"><stop offset=\"0\" stop-color=\"#002253\"/><stop offset=\".5\" stop-color=\"#0540AD\"/><stop offset=\"1\" stop-color=\"#4D9BE6\"/></linearGradient></defs><rect width=\"192\" height=\"192\" fill=\"url(#gammaBg202)\"/><g transform=\"translate(-14.4 -14.4) scale(1.15)\"><path d=\"M54.599 49.5358C54.599 49.5233 54.5843 49.5163 54.5744 49.524C45.8956 56.3275 39.3699 64.8603 35.2502 74.875C31.1267 84.8996 29.8579 95.419 31.6342 106.248C33.4105 117.015 37.8511 126.73 45.0198 135.021C52.1247 143.313 61.006 149.439 71.4736 153.337C81.9408 157.236 93.0425 158.226 104.525 156.493L150.153 149.44C150.599 149.371 150.903 148.953 150.83 148.508L139.228 77.0929C139.156 76.6529 138.744 76.3531 138.303 76.4206L85.9852 84.4657C85.5395 84.5342 85.2352 84.9531 85.3075 85.3982L89.1705 109.166C89.2419 109.606 89.6547 109.906 90.095 109.838L113.88 106.184C114.32 106.117 114.733 106.416 114.804 106.856L117.906 125.861C117.978 126.305 117.675 126.724 117.229 126.794L100.972 129.328C94.8822 130.257 89.0457 129.638 83.4633 127.472C77.8806 125.306 73.1228 121.903 69.3801 117.386C65.5737 112.869 63.1631 107.547 62.2115 101.669C61.2598 95.7281 61.8944 89.9736 64.0512 84.5281C66.208 79.083 69.6339 74.442 74.2646 70.6673C78.8956 66.9547 84.288 64.5412 90.3145 63.6132L135.056 56.684C135.501 56.6152 135.805 56.1969 135.733 55.7524L131.615 30.2521C131.543 29.8116 131.13 29.5111 130.689 29.5792L85.0492 36.634C73.5776 38.4267 63.3091 42.7518 54.6233 49.5476C54.6134 49.5553 54.599 49.5483 54.599 49.5358Z\" fill=\"#FAF9F5\"/></g></svg>", "perplexity": "<svg class=\"brand-mark\" aria-hidden=\"true\" fill=\"#1FB8CD\" role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z\"/></svg>"};
const svgIcon = (name) =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name]}</svg>`;

const TOOLS = [
  { id: "dashboard", icon: "home", short: "Home", color: "#0b4f8a", color2: "#6d28d9", name: "Home", desc: "Overview and tools" },
  { id: "caption", icon: "pen", short: "Caption", color: "#b45309", color2: "#be185d", name: "Captions", desc: "Posts in any language" },
  { id: "pr", icon: "news", short: "PR", color: "#075985", color2: "#0e7490", name: "PR", desc: "Releases, coverage, posts" },
  { id: "events", icon: "cal", short: "Events", color: "#047857", color2: "#65a30d", name: "Events", desc: "Checklists and tasks" },
  { id: "members", icon: "users", short: "Members", color: "#6d28d9", color2: "#be185d", name: "Members", desc: "Teams, roles, contacts" },
  { id: "talk", icon: "chat", short: "Talk", color: "#0369a1", color2: "#0891b2", name: "Talk", desc: "Channels, decisions, wiki" },
  { id: "meetings", icon: "chat", short: "Meetings", color: "#0e7490", color2: "#2563eb", name: "Meetings", desc: "Agenda, minutes, actions" },
  { id: "docs", icon: "folder", short: "Docs", color: "#92400e", color2: "#b45309", name: "Documents", desc: "Templates and handover" },
  { id: "opportunities", icon: "star", short: "Chances", color: "#be185d", color2: "#7c3aed", name: "Opportunities", desc: "Roles and deadlines" },
  { id: "ai", icon: "spark", short: "AI Tools", color: "#12365e", color2: "#6d28d9", name: "AI Tools", desc: "Writing, design, video" }
];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
/* Local calendar date (YYYY-MM-DD). toISOString() is UTC, so early-morning
   entries in UTC+6 would be stamped with yesterday's date. */
const todayISO = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

function load(key, fallback) {
  try {
    const raw = localStorage.getItem("ck_" + key);
    return raw ? JSON.parse(raw) : structuredClone(fallback);
  } catch { return structuredClone(fallback); }
}
function save(key, value) { localStorage.setItem("ck_" + key, JSON.stringify(value)); try { document.dispatchEvent(new CustomEvent("ck-save", { detail: { key } })); } catch (e) {} }

const store = {};
for (const key of Object.keys(window.CAMPUSKIT_SEED)) store[key] = load(key, window.CAMPUSKIT_SEED[key]);
let profile = load("profile", null);
let navTabs = load("navTabs", ["dashboard", "caption", "pr", "events", "ai"]);
let currentView = "dashboard";
let postFilter = "All", wingFilter = "All", roleFilter = "All", activityFilter = "All", docFilter = "All", oppFilter = "all", aiFilter = "All", taskFilter = "All";
let savedCaptions = load("savedCaptions", []);
let savedOpps = load("savedOpps", []);
if (!Array.isArray(savedCaptions)) savedCaptions = []; if (!Array.isArray(savedOpps)) savedOpps = [];

/* ---------- navigation + back history ---------- */
let viewStack = ["dashboard"];
let suppressPop = false;
function showView(id) {
  currentView = id;
  $$(".view").forEach((v) => v.classList.toggle("active", v.id === "view-" + id));
  renderNav();
  window.scrollTo({ top: 0, behavior: "smooth" });
}
function go(id, reset = false) {
  if (reset) {
    viewStack = [id];
    try { history.replaceState({ view: id }, "", "#" + id); } catch (e) { /* file:// */ }
    showView(id);
    return;
  }
  if (id === currentView) { window.scrollTo({ top: 0, behavior: "smooth" }); return; }
  viewStack.push(id);
  try { history.pushState({ view: id }, "", "#" + id); } catch (e) { /* file:// */ }
  showView(id);
}
/* Back: sheets first, then previous view. False only at Home (exit). */
function handleBack(fromPop = false) {
  const repush = () => { if (fromPop) { try { history.pushState({ view: currentView }, "", "#" + currentView); } catch (e) { /* file:// */ } } };
  if (!$("#tourOverlay").hidden) { $("#tourOverlay").hidden = true; repush(); return true; }
  if (!$("#onboardOverlay").hidden) {
    if (obStep > 0) { obStep--; renderOnboard(); } else closeOnboard();
    repush(); return true;
  }
  if (!$("#searchOverlay").hidden) { $("#searchOverlay").hidden = true; repush(); return true; }
  if (!$("#quickOverlay").hidden) { $("#quickOverlay").hidden = true; repush(); return true; }
  if (viewStack.length > 1) {
    viewStack.pop();
    showView(viewStack[viewStack.length - 1]);
    if (!fromPop) { suppressPop = true; try { history.back(); } catch (e) { suppressPop = false; } }
    return true;
  }
  return false;
}
window.__campusKlubBack = () => handleBack(false);
window.addEventListener("popstate", () => {
  if (suppressPop) { suppressPop = false; return; }
  handleBack(true);
});
try { history.replaceState({ view: "dashboard" }, "", "#dashboard"); } catch (e) { /* file:// */ }
function renderNav() {
  $("#bottomNav").innerHTML = navTabs.map((id) => {
    const t = TOOLS.find((x) => x.id === id);
    if (!t) return "";
    return `<button type="button" data-go="${t.id}" class="${currentView === t.id ? "active" : ""}" aria-label="${esc(t.name)}" ${currentView === t.id ? 'aria-current="page"' : ""}>
      ${svgIcon(t.icon)}<span>${esc(t.short)}</span></button>`;
  }).join("");
}
const toolCount = (id) => ({
  caption: savedCaptions.length, pr: (store.coverage || []).length + (store.posts || []).length,
  events: (store.events || []).length + (store.tasks || []).filter((x) => !x.done).length,
  members: (store.members || []).length, meetings: (store.meetings || []).length, docs: (store.docs || []).length,
  opportunities: (store.opportunities || []).length, ai: window.CAMPUSKIT_AI_TOOLS.length
}[id] ?? 0);
function renderDashboard() {
  $("#toolGrid").innerHTML = TOOLS.filter((t) => t.id !== "dashboard").map((t) =>
    `<button type="button" class="tool-card" data-go="${t.id}" style="--tool:${t.color};--tool2:${t.color2}">
       <span class="tool-count">${toolCount(t.id)}</span>
       <span class="tile">${svgIcon(t.icon)}</span>
       <strong>${esc(t.name)}</strong><span class="desc">${esc(t.desc)}</span>
       <span class="go">Open ${svgIcon("arrow")}</span>
     </button>`).join("");
  $("#navPicker").innerHTML = TOOLS.map((t) =>
    `<label class="check"><input type="checkbox" value="${t.id}" ${navTabs.includes(t.id) ? "checked" : ""}> ${esc(t.name)}</label>`).join("");
  const profileText = profile
    ? `${profile.club} · ${profile.wing} · ${profile.role}`
    : "Sample data — set up your club in Settings";
  $("#profileLine").textContent = profileText;
  const sp = $("#settingsProfile"); if (sp) sp.textContent = profileText;
  const av = $("#appVersion"); if (av) av.textContent = "Campus Klub v" + APP_VERSION;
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
    if (!Array.isArray(store[key])) return;
    store[key] = store[key].filter((x) => x.id !== id);
    save(key, store[key]);
    logActivity("Removed an item", key, false);
    renderAll(); showToast("Deleted");
  }
  const doneBtn = e.target.closest("[data-done]");
  if (doneBtn) {
    const task = store.tasks.find((x) => x.id === doneBtn.dataset.done);
    if (task) { task.done = !task.done; save("tasks", store.tasks); logActivity(task.done ? `Done: ${task.title}` : `Reopened: ${task.title}`, "events", false); renderAll(); showToast(task.done ? "Done" : "Reopened"); if (task.done) celebrate(); }
  }
});
async function copyText(text, btn) {
  const label = btn ? btn.textContent : "";
  try { await navigator.clipboard.writeText(text); if (btn) btn.textContent = "Copied"; }
  catch {
    if (window.CampusKlub && window.CampusKlub.copyText) { window.CampusKlub.copyText(text); if (btn) btn.textContent = "Copied"; }
    else if (btn) btn.textContent = "Copy failed";
  }
  if (btn) setTimeout(() => { btn.textContent = label; }, 1600);
}
$("#saveNavBtn").addEventListener("click", () => {
  const picked = $$("#navPicker input:checked").map((i) => i.value);
  if (!picked.includes("dashboard")) picked.unshift("dashboard");
  if (picked.length < 3 || picked.length > 6) {
    $("#navMsg").textContent = "Pick 3–6 tabs, including Home.";
    return;
  }
  navTabs = picked;
  save("navTabs", navTabs);
  renderDashboard(); renderNav();
  $("#navMsg").textContent = "Saved.";
});
$("#resetBtn").addEventListener("click", () => {
  Object.keys(localStorage).filter((k) => k.startsWith("ck_")).forEach((k) => localStorage.removeItem(k));
  location.reload();
});
$("#clearSampleBtn")?.addEventListener("click", () => {
  for (const key of Object.keys(window.CAMPUSKIT_SEED)) { store[key] = []; save(key, []); }
  savedCaptions = []; save("savedCaptions", []);
  renderAll(); showToast("Sample data cleared. Start your club");
});
function paintThemeBtn() {
  const dark = document.documentElement.dataset.theme === "dark";
  try { if (window.CampusKlub && window.CampusKlub.setStatusBarAppearance)
    window.CampusKlub.setStatusBarAppearance(!dark); } catch (e) { /* web */ }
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
  announcement: "#Announcement #CampusKlub",
  deadline: "#Deadline #Reminder #CampusKlub",
  recap: "#Recap #Highlights #CampusKlub",
  invitation: "#Invitation #JoinUs #CampusKlub"
};
$("#captionForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const templates = CAPTIONS[f.get("lang")][f.get("tone")];
  $("#captionOut").innerHTML = templates.map((make, i) => {
    const text = make(f.get("club"), f.get("event"), f.get("detail")) + "\n\n" + (TYPE_TAGS[f.get("type")] || TYPE_TAGS.announcement);
    const saved = savedCaptions.includes(text);
    return `<article class="item"><div class="row"><h3>Option ${i + 1}</h3><span class="badge">${text.length}</span></div><div class="output">${esc(text)}</div>
      <p class="caption-meta"><button class="btn primary" type="button" data-copy="${esc(text)}">Copy</button>
      <button class="btn save-btn ${saved ? "saved" : ""}" type="button" data-save-caption="${esc(text)}">${saved ? "Saved" : "Save"}</button></p></article>`;
  }).join("");
  logActivity("Made captions", "caption");
});

$("#captionPromptBtn")?.addEventListener("click", async (e) => {
  const f = new FormData($("#captionForm"));
  const prompt = `Write 5 social media captions for ${f.get("club") || "our club"} about ${f.get("event") || "our event"}. Type: ${f.get("type")}. Tone: ${f.get("tone")}. Language: ${f.get("lang")}. Details: ${f.get("detail") || "none"}. Keep each caption short, human and ready to post. Add 3-5 hashtags. Do not invent names, dates or numbers.`;
  await copyText(prompt, e.currentTarget); showToast("AI prompt copied. Paste into Grok or any AI");
});

/* ---------- PR ---------- */
$("#prForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const date = new Date(f.get("date") + "T00:00:00").toLocaleDateString(undefined, { day: "numeric", month: "long", year: "numeric" });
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
  $("#prOut").innerHTML = `<article class="item"><h3>Press release</h3>
    <div class="output">${esc(text)}</div>
    <p><button class="btn primary" type="button" data-copy="${esc(text)}">Copy</button>
    <a class="btn" href="${url}" download="press-release.txt">Download</a></p></article>`;
});
function addFromForm(formId, key, render) {
  $(formId).addEventListener("submit", (e) => {
    e.preventDefault();
    const item = { id: uid(), ...Object.fromEntries(new FormData(e.target)) };
    if (!Array.isArray(store[key])) store[key] = [];
    store[key].unshift(item);
    save(key, store[key]);
    e.target.reset();
    logActivity(`Added ${item.title || item.headline || item.name || "a new item"}`, key, false);
    renderAll(); showToast("Saved");
  });
}
const emptyState = (title, hint) =>
  `<p class="empty"><strong>${title}</strong>${hint}</p>`;
const CARD_ICONS = {
  coverage: ["news", "#075985", "#0e7490"], posts: ["pen", "#b45309", "#be185d"],
  docs: ["folder", "#92400e", "#b45309"], events: ["cal", "#047857", "#65a30d"],
  tasks: ["check", "#047857", "#0e7490"], meetings: ["chat", "#0e7490", "#2563eb"],
  opportunities: ["star", "#be185d", "#7c3aed"]
};
const cardIcon = (key) => { const c = CARD_ICONS[key]; return c
  ? `<span class="card-icon" style="background:linear-gradient(135deg,${c[1]},${c[2]})" aria-hidden="true">${svgIcon(c[0])}</span>` : ""; };
function itemCard(key, item, title, meta) {
  return `<article class="item"><div class="row card-title">${cardIcon(key)}<h3>${esc(title)}</h3>
    <button class="delete" type="button" data-del="${key}:${item.id}">Delete</button></div>
    <p class="muted">${meta}</p></article>`;
}
function renderCoverage() {
  $("#coverageList").innerHTML = store.coverage.length ? store.coverage.map((x) =>
    itemCard("coverage", x, x.headline,
      `${esc(x.outlet)}${x.date ? " · " + esc(x.date) : ""}${x.link ? ` · <a href="${esc(x.link)}" target="_blank" rel="noopener">Open link</a>` : ""}`)
  ).join("") : emptyState("No coverage yet"," Add your first news mention above.");
}
function renderPosts() {
  if (!Array.isArray(store.posts)) store.posts = [];
  const sorted = [...store.posts]
    .filter((x) => postFilter === "All" || postStatus(x) === postFilter)
    .sort((a, b) => String(a.date || "9999").localeCompare(String(b.date || "9999")));
  const nextLabel = { "Draft": "Send for review", "In review": "Approve", "Approved": "Mark posted", "Posted": "Reopen" };
  $("#postList").innerHTML = sorted.length ? sorted.map((x) => {
    const st = postStatus(x);
    const reviewLate = st === "In review" && daysUntil(x.reviewBy) !== null && daysUntil(x.reviewBy) < 0;
    const datePassed = st !== "Posted" && daysUntil(x.date) !== null && daysUntil(x.date) < 0;
    const waiting = st === "In review"
      ? `Waiting on ${esc(x.approver || "an approver — name one")}${x.reviewBy ? ` · review by ${esc(x.reviewBy)}` : ""}`
      : st === "Approved" && x.approvedBy ? `Approved by ${esc(x.approvedBy)}${x.approvedOn ? ` on ${esc(x.approvedOn)}` : ""}`
      : st === "Draft" && x.changesRequestedOn ? `Changes requested ${esc(x.changesRequestedOn)}${Number(x.rounds) > 1 ? ` · round ${Number(x.rounds)}` : ""} — fix, then send again`
      : "";
    return `<article class="item"><div class="row card-title">${cardIcon("posts")}<h3>${esc(x.title)}</h3>
     <button class="delete" type="button" data-del="posts:${x.id}">Delete</button></div>
     <p><span class="badge">${esc(x.platform || "Post")}</span>${x.date ? `<span class="badge">${esc(x.date)}</span>` : ""}<span class="badge ${st === "Posted" || st === "Approved" ? "good" : ""}">${esc(st)}</span>${reviewLate ? '<span class="badge warn">Review overdue</span>' : ""}${datePassed ? '<span class="badge warn">Post date passed</span>' : ""}</p>
     <p class="muted">${x.owner ? `Owner: ${esc(x.owner)}` : "No owner yet"}${x.approver ? ` · Approver: ${esc(x.approver)}` : ""}${waiting ? `<br>${waiting}` : ""}</p>
     <div class="button-row">
       <button class="btn small-btn" type="button" data-post-next="${x.id}">${nextLabel[st]}</button>
       ${st === "In review" ? `<button class="btn small-btn" type="button" data-post-changes="${x.id}">Request changes</button>
       <button class="btn small-btn" type="button" data-post-remind="${x.id}">Copy review request</button>` : ""}
     </div></article>`;
  }).join("") : emptyState("No posts yet"," Plan your first post above.");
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
    time: String(f.get("time") || "").trim(), venue: String(f.get("venue") || "").trim(),
    plannedBudget: Math.max(0, Number(f.get("plannedBudget") || 0)),
    checklist: CHECKLISTS[f.get("type")] || [] });
  save("events", store.events);
  e.target.reset(); renderAll();
  showToast("Event created — book the venue, invite speakers, start the day checklist below");
});
function renderEvents() {
  $("#eventList").innerHTML = store.events.map((x) => {
    const done = new Set((x.doneItems || []).filter((i) => i >= 0 && i < (x.checklist || []).length));
    const pct = x.checklist?.length ? Math.min(100, Math.round(done.size / x.checklist.length * 100)) : 0;
    const rsvp = x.rsvp || { going: 0, maybe: 0 };
    const dUntil = daysUntil(x.date);
    const upcoming = dUntil === null || dUntil >= 0;
    const exp = expectedTurnout(x);
    const came = (x.attendance || []).length;
    return `<article class="item"><div class="row card-title">${cardIcon("events")}<h3>${esc(x.name)}</h3>
     <button class="delete" type="button" data-del="events:${x.id}">Delete</button></div>
     <p><span class="badge">${esc(x.type)}</span>${x.date ? `<span class="badge">${esc(x.date)}</span>` : ""}${x.time ? `<span class="badge">${esc(x.time)}</span>` : ""}${x.venue ? `<span class="badge">${esc(x.venue)}</span>` : ""}<span class="badge good">${pct}% ready</span>${x.date ? `<span class="badge countdown-badge">${(() => { const d = Math.round((new Date(x.date + "T00:00:00") - new Date(new Date().setHours(0,0,0,0))) / 86400000); return d < 0 ? "Past event" : d === 0 ? "Today" : d + " days to go"; })()}</span>` : ""}</p>
     <div class="progress-line" aria-label="${pct}% checklist complete"><i style="width:${pct}%"></i></div>
     <div>${(x.checklist || []).map((c, i) => `<button type="button" class="check-task ${done.has(i) ? "done" : ""}" data-check-event="${x.id}:${i}" aria-pressed="${done.has(i)}"><span class="box">${done.has(i) ? svgIcon("check") : ""}</span><span>${esc(c)}</span></button>`).join("")}</div>
     <div class="rsvp-row"><button class="rsvp ${x.rsvpChoice === "going" ? "selected" : ""}" data-rsvp="${x.id}:going">Going · ${rsvp.going}</button>
     <button class="rsvp ${x.rsvpChoice === "maybe" ? "selected" : ""}" data-rsvp="${x.id}:maybe">Maybe · ${rsvp.maybe}</button></div>
     ${upcoming && (rsvp.going || rsvp.maybe) ? `<p class="expected-line">Plan for about ${exp.n} people</p>
       <p class="muted small">${rsvp.going} going${rsvp.maybe ? `, ${rsvp.maybe} maybe` : ""}. ${exp.own
         ? `Your club usually sees about ${Math.round(exp.rate * 100)}% of sign-ups show up (${exp.came} came of ${exp.going} signed up).`
         : "Planning estimate: about 73% of sign-ups usually come. Tick attendance and this learns your club's real rate."} Plan food and seats for ${exp.n}, not the full list.</p>
       <p><button class="btn" type="button" data-event-remind="${x.id}">Copy day-before reminder</button></p>` : ""}
     ${!upcoming && rsvp.going && came ? `<p class="muted small">Show-up: ${came} came of ${rsvp.going} signed up (${Math.round(came / rsvp.going * 100)}%).</p>` : ""}
     ${(() => { const m = eventMoney(x); if (!m.planned && !m.entries) return "";
       return `<div class="event-money"><p><span class="badge ${m.over ? "warn" : "good"}">${m.planned ? (m.over ? "Over budget by " + fmtAmt(m.spent - m.planned) : fmtAmt(m.left) + " left of planned") : "No planned budget set"}</span></p>
       ${m.planned ? `<div class="progress-line" role="img" aria-label="Spent ${m.pct}% of planned budget"><i style="width:${m.pct}%"></i></div>` : ""}
       <p class="muted small">Planned ${fmtAmt(m.planned)} · spent ${fmtAmt(m.spent)}${m.raised ? ` · raised ${fmtAmt(m.raised)}` : ""} · ${m.entries} budget ${m.entries === 1 ? "entry" : "entries"} linked. Link spending in Club → Budget → For event.</p></div>`; })()}
     ${dUntil !== null && dUntil <= 0 ? debriefBlock(x) : ""}
     ${shiftBlock(x)}
     ${mediaBlock(x)}
     <details class="attendance"><summary>Attendance · ${(x.attendance || []).length} checked in</summary>
       <div class="attend-grid">${store.members.length ? store.members.map((m) => `<button type="button" class="chip ${(x.attendance || []).includes(m.id) ? "active" : ""}" data-attend="${x.id}:${m.id}" aria-pressed="${(x.attendance || []).includes(m.id)}">${esc(m.name)}</button>`).join("") : "<p class=\"muted small\">Add members first.</p>"}</div>
       <p><button class="btn" type="button" data-share-event="${x.id}">Copy check-in text</button>
       <button class="btn" type="button" data-qr-event="${x.id}">QR check-in</button>
       <button class="btn" type="button" data-copy-checkin="${x.id}">Copy check-in link</button></p>
       <div class="qr-box" id="qr-${x.id}" hidden></div>
     </details></article>`;
  }).join("") || emptyState("No events yet"," Create your first event above.");
}
function renderTasks() {
  const today = new Date(); today.setHours(0,0,0,0);
  const overdue = (x) => !x.done && x.due && new Date(x.due + "T00:00:00") < today;
  const rank = { High: 0, Normal: 1, Low: 2 };
  const list = [...store.tasks].filter((x) => taskFilter === "All" || (taskFilter === "Open" && !x.done) || (taskFilter === "Done" && x.done) || (taskFilter === "Overdue" && overdue(x)))
    .sort((a,b) => (a.done - b.done) || ((rank[a.priority] ?? 1) - (rank[b.priority] ?? 1)) || String(a.due||"9999").localeCompare(String(b.due||"9999")));
  $("#taskList").innerHTML = list.length ? list.map((x) =>
    `<article class="item"><div class="row card-title">${cardIcon("tasks")}<h3>${x.done ? "✓ " : ""}${esc(x.title)}</h3>
     <button class="delete" type="button" data-del="tasks:${x.id}">Delete</button></div>
     <p><span class="badge ${x.priority === "High" ? "warn" : ""}">${esc(x.priority || "Normal")}</span>${overdue(x) ? '<span class="badge warn">Overdue</span>' : ""}${(() => { const b = !x.done && x.due ? busyFor(taskOwner(x), x.due) : null; return b ? `<span class="badge warn">Owner busy then (${esc(b.kind)}, until ${esc(b.to)})</span>` : ""; })()}</p>
     <p class="muted">${esc(x.owner || "Unassigned")}${x.due ? " · due " + esc(x.due) : ""}</p>
     <button class="btn" type="button" data-done="${x.id}">${x.done ? "Mark not done" : "Mark done"}</button></article>`).join("")
    : emptyState("No tasks here"," Add a task and give it an owner.");
}

function renderBudget() {
  if (!Array.isArray(store.budget)) store.budget = [];
  const fmt = (n) => Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });
  const income = store.budget.filter((x) => x.kind === "Income").reduce((a,x) => a + Number(x.amount || 0), 0);
  const expense = store.budget.filter((x) => x.kind !== "Income").reduce((a,x) => a + Number(x.amount || 0), 0);
  const sel = $("#budgetEventSelect");
  if (sel) { const cur = sel.value;
    sel.innerHTML = '<option value="">Not for an event</option>' + (store.events || []).map((e) =>
      `<option value="${esc(e.id)}">${esc(e.name)}${e.date ? " · " + esc(e.date) : ""}</option>`).join("");
    sel.value = cur; }
  const sum = $("#budgetSummary"); if (!sum) return;
  sum.innerHTML = `<div class="mini-stat"><strong>${fmt(income)}</strong><span>Income</span></div><div class="mini-stat"><strong>${fmt(expense)}</strong><span>Expenses</span></div><div class="mini-stat"><strong>${fmt(income - expense)}</strong><span>Balance</span></div>`;
  $("#budgetList").innerHTML = store.budget.length ? [...store.budget].sort((a,b)=>String(b.date||"").localeCompare(String(a.date||""))).map((x) =>
    `<article class="item"><div class="row"><h3>${esc(x.title)}</h3><button class="delete" type="button" data-del="budget:${x.id}">Delete</button></div>
     <p><span class="badge ${x.kind === "Income" ? "good" : "warn"}">${esc(x.kind)}</span><span class="badge">${fmt(x.amount)}</span>${x.category ? `<span class="badge">${esc(x.category)}</span>` : ""}${x.date ? `<span class="badge">${esc(x.date)}</span>` : ""}${(() => { const ev = (store.events || []).find((e) => e.id === x.eventId); return ev ? `<span class="badge good">For: ${esc(ev.name)}</span>` : ""; })()}</p></article>`).join("")
    : emptyState("No budget entries yet"," Add fees, sponsorship or event costs above.");
}

/* ---------- v3.4 dues: who paid, who has not ----------
   Research: dues tracking is where chat-first clubs break hardest --
   "I paid" messages scatter across the group chat, cash at events and
   mobile-money alerts, and the treasurer rebuilds the truth from
   scroll. A round here is the single record: tick, remind, bank it.
   Names only in every copy-out; phone numbers never enter the text. */
function duesStats(round) {
  const members = Array.isArray(store.members) ? store.members : [];
  const paidIds = new Set(round.paid || []);
  const paid = members.filter((m) => paidIds.has(m.id));
  const unpaid = members.filter((m) => !paidIds.has(m.id));
  const amount = Number(round.amount || 0);
  return { members, paid, unpaid, amount,
    collected: paid.length * amount, expected: members.length * amount };
}
function duesReminderText(round) {
  const s = duesStats(round);
  const club = profile && profile.club ? profile.club : "our club";
  const lines = [`Hi everyone, dues reminder from ${club}:`, "",
    `${round.title} — ${s.amount} per member${round.deadline ? `, by ${round.deadline}` : ""}.`];
  if (round.howToPay) lines.push(`How to pay: ${round.howToPay}`);
  lines.push("", `Paid so far: ${s.paid.length} of ${s.members.length}.`);
  if (s.unpaid.length) lines.push(`Still to pay: ${s.unpaid.map((m) => m.name).join(", ")}.`);
  else lines.push("Everyone has paid. Thank you!");
  lines.push("", "Full list is in Campus Klub → Club → Dues.");
  return lines.join("\n");
}
function renderDues() {
  if (!Array.isArray(store.dues)) store.dues = [];
  const box = $("#duesList"); if (!box) return;
  const fmt = (n) => Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });
  box.innerHTML = store.dues.length ? store.dues.map((round) => {
    const s = duesStats(round);
    const pct = s.members.length ? Math.round(s.paid.length / s.members.length * 100) : 0;
    const d = daysUntil(round.deadline);
    const deadlineBadge = round.closed ? '<span class="badge">Closed</span>'
      : !round.deadline ? ""
      : d < 0 ? `<span class="badge warn">Deadline passed · ${esc(round.deadline)}</span>`
      : d === 0 ? '<span class="badge warn">Due today</span>'
      : `<span class="badge">Due in ${d}d · ${esc(round.deadline)}</span>`;
    const banked = Number(round.budgetAdded || 0);
    const toBank = s.collected - banked;
    return `<article class="item ${round.closed ? "dues-closed" : ""}">
     <div class="row"><h3>${esc(round.title)}</h3><button class="delete" type="button" data-del="dues:${round.id}">Delete</button></div>
     <p><span class="badge">${fmt(s.amount)} / member</span>${deadlineBadge}${round.howToPay ? `<span class="badge">${esc(round.howToPay)}</span>` : ""}</p>
     <div class="progress-line" role="img" aria-label="${s.paid.length} of ${s.members.length} paid"><i style="width:${pct}%"></i></div>
     <p class="muted">${s.paid.length} of ${s.members.length} paid · collected ${fmt(s.collected)} of ${fmt(s.expected)}${banked ? ` · ${fmt(banked)} added to Budget` : ""}</p>
     ${s.unpaid.length ? `<p class="muted small">Still to pay: ${esc(s.unpaid.map((m) => m.name).join(", "))}</p>` : '<p class="muted small">Everyone has paid.</p>'}
     <details><summary><strong>Tick who paid</strong></summary>
       <div class="dues-members">${s.members.length ? s.members.map((m) =>
         `<label class="check"><input type="checkbox" data-dues-paid="${round.id}:${m.id}" ${(round.paid || []).includes(m.id) ? "checked" : ""}> ${esc(m.name)} <span class="muted small">${esc(m.wing || "")}</span></label>`).join("")
         : '<p class="muted small">Add members first, then tick who paid.</p>'}</div>
     </details>
     <div class="button-row">
       <button class="btn" type="button" data-dues-remind="${round.id}">Copy reminder</button>
       ${toBank > 0 ? `<button class="btn primary" type="button" data-dues-bank="${round.id}">Add ${fmt(toBank)} to Budget</button>` : ""}
       <button class="btn" type="button" data-dues-close="${round.id}">${round.closed ? "Reopen round" : "Close round"}</button>
     </div></article>`;
  }).join("") : emptyState("No dues rounds yet", " Start one above — monthly dues, an event fee, anything members pay.");
}

/* ---------- members with privacy rule ---------- */
function visiblePhone(member) {
  if (member.gender === "female") {
    const viewerIsGB = profile && ["President / Lead", "Vice President", "Secretary", "Governing Body"].includes(profile.role);
    if (member.gbPhone && viewerIsGB) return member.phone || "—";
    return "Hidden for privacy";
  }
  return member.phone || "—";
}
function renderMembers() {
  const q = ($("#memberSearch").value || "").toLowerCase();
  const wings = ["All", ...new Set(store.members.map((m) => m.wing).filter(Boolean))];
  $("#wingChips").innerHTML = wings.map((w) => `<button type="button" class="chip ${wingFilter === w ? "active" : ""}" data-wing-filter="${esc(w)}">${esc(w)}</button>`).join("");
  const roles = ["All", ...new Set(store.members.map((m) => m.role).filter(Boolean))];
  $("#roleChips").innerHTML = roles.map((r) => `<button type="button" class="chip ${roleFilter === r ? "active" : ""}" data-role-filter="${esc(r)}">${esc(r)}</button>`).join("");
  $("#memberStats").innerHTML = `<div class="mini-stat"><strong>${store.members.length}</strong><span>Members</span></div>
    <div class="mini-stat"><strong>${new Set(store.members.map((m) => m.wing)).size}</strong><span>Teams</span></div>
    <div class="mini-stat"><strong>${store.members.filter((m) => ["President / Lead", "Vice President", "Secretary", "Treasurer"].includes(m.role)).length}</strong><span>Leads</span></div>`;
  const list = store.members.filter((m) => (wingFilter === "All" || m.wing === wingFilter) && (roleFilter === "All" || m.role === roleFilter) &&
    [m.name, m.wing, m.role, skillList(m).join(" "), m.helpNote || ""].join(" ").toLowerCase().includes(q));
  const palette = ["#0b4f8a", "#0a6b3a", "#6d28d9", "#b45309", "#be185d", "#0e7490"];
  $("#memberList").innerHTML = list.length ? list.map((m, i) => {
    const initials = m.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0].toUpperCase()).join("") || "?";
    return `<article class="item"><div class="member-row">
     <span class="avatar" style="background:${palette[i % palette.length]}" aria-hidden="true">${esc(initials)}</span>
     <div class="grow"><div class="row"><h3>${esc(m.name)}</h3>
     <button class="delete" type="button" data-del="members:${m.id}">Delete</button></div>
     <p><span class="badge">${esc(m.role)}</span><span class="badge">${esc(m.wing)}</span>${isNewMember(m) ? '<span class="badge good">New member</span>' : ""}${(() => { const b = busyFor(m.name); return b ? `<span class="badge warn">${esc(b.kind)} · busy until ${esc(b.to)}</span>` : ""; })()}</p>
     <p class="muted">Email: ${esc(m.email || "—")}<br>Phone: ${esc(visiblePhone(m))}</p>
     ${skillList(m).length ? `<p>${skillList(m).map((s) => `<span class="badge good">${esc(s)}</span>`).join("")}</p>` : ""}
     ${m.joined ? "" : `<p><button class="btn small-btn" type="button" data-mark-new="${m.id}">Mark as new member</button></p>`}</div></div></article>`;
  }).join("")
    : emptyState("No members found"," Add members above, or clear the filter.");
  renderPermissions();
}
const PERMISSIONS = [
 ["President / Lead","Add / remove","Create / edit","View / edit","Approve","If allowed"],
 ["Vice President","Add / edit","Create / edit","View","Approve","If allowed"],
 ["Secretary","Add / edit","Create / edit","View","Draft","If allowed"],
 ["Treasurer","View","View","Add / edit","View","Hidden"],
 ["Team Lead","View team","Team tasks","View","Draft","Hidden"],
 ["Member","View","Own tasks","View","Suggest","Hidden"]];
function renderPermissions(){
  const body=$("#permBody"); if(!body) return;
  $("#yourRoleLine").textContent = profile ? `Your role: ${profile.role}` : "Set up your profile to see your role.";
  body.innerHTML = PERMISSIONS.map(row=>`<tr class="${profile&&profile.role===row[0]?"perm-you":""}">${row.map((c,i)=>i?`<td>${esc(c)}</td>`:`<th scope="row">${esc(c)}${profile&&profile.role===c?" (you)":""}</th>`).join("")}</tr>`).join("");
}
$("#memberSearch").addEventListener("input", renderMembers);
$("#memberForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const isNew = f.get("isNew") === "on";
  store.members.unshift({
    id: uid(), name: f.get("name"), gender: f.get("gender"), wing: f.get("wing"),
    role: f.get("role"), email: f.get("email"), phone: f.get("phone"),
    skills: String(f.get("skills") || "").trim(), helpNote: "",
    gbPhone: f.get("gbPhone") === "on",
    joined: isNew ? todayISO() : "", welcomeSent: "", buddy: "", firstTask: "", quietCheckedOn: ""
  });
  save("members", store.members);
  logActivity(`Member added: ${f.get("name")}`, "members", false);
  e.target.reset(); renderAll();
  showToast(isNew ? "Member added — welcome tracker started below" : "Member added");
});


/* ---------- v3.11: meeting quorum, event budget vs actual, doc expiry ----------
   Research: decisions made without quorum get re-litigated, event money
   drifts because planned and spent live in different chats/sheets, and
   constitutions/permits quietly expire between tenures. One record each. */
function fmtAmt(n){ return Number(n||0).toLocaleString(undefined,{maximumFractionDigits:2}); }
function meetingNames(x){
  const listed=String(x.attendees||"").split(",").map(s=>s.trim()).filter(Boolean);
  const names=listed.length?listed:(store.members||[]).map(m=>m.name).filter(Boolean);
  return [...new Set(names)];
}
function meetingRsvp(x){
  const names=meetingNames(x), r=x.rsvps||{};
  const going=names.filter(n=>r[n]==="going"), maybe=names.filter(n=>r[n]==="maybe"),
        cant=names.filter(n=>r[n]==="cant"), noReply=names.filter(n=>!r[n]);
  const quorum=Math.max(0,Number(x.quorum||0));
  return {names,going,maybe,cant,noReply,quorum,met:quorum>0&&going.length>=quorum,need:Math.max(0,quorum-going.length)};
}
function eventMoney(x){
  const planned=Math.max(0,Number(x.plannedBudget||0));
  const linked=(store.budget||[]).filter(b=>b.eventId&&b.eventId===x.id);
  const spent=linked.filter(b=>b.kind!=="Income").reduce((a,b)=>a+Number(b.amount||0),0);
  const raised=linked.filter(b=>b.kind==="Income").reduce((a,b)=>a+Number(b.amount||0),0);
  return {planned,spent,raised,left:planned-spent,over:planned>0&&spent>planned,
          pct:planned?Math.min(100,Math.round(spent/planned*100)):0,entries:linked.length};
}
function docExpiry(x){
  const d=daysUntil(x.expiresOn);
  if(d===null) return null;
  return {d,state:d<0?"expired":d<=30?"soon":"ok",
    label:d<0?`Expired ${-d}d ago`:d===0?"Expires today":`Expires in ${d}d`};
}
function quorumRiskData(){
  return (store.meetings||[]).map(x=>({x,s:meetingRsvp(x),d:daysUntil(x.date)}))
    .filter(o=>o.d!==null&&o.d>=0&&o.d<=7&&o.s.quorum>0&&!o.s.met)
    .sort((a,b)=>a.d-b.d);
}
function docExpiryData(){
  return (store.docs||[]).map(x=>({x,e:docExpiry(x)}))
    .filter(o=>o.e&&o.e.d<=30).sort((a,b)=>a.e.d-b.e.d);
}
function eventOverData(){
  return (store.events||[]).map(x=>({x,m:eventMoney(x)}))
    .filter(o=>o.m.over).sort((a,b)=>(b.m.spent-b.m.planned)-(a.m.spent-a.m.planned));
}

/* ---------- meetings, docs, opportunities, AI ---------- */
function renderMeetings() {
  $("#meetingList").innerHTML = store.meetings.map((x) => {
    const s = meetingRsvp(x);
    const rsvpBlock = s.names.length ? `<div class="meeting-rsvp">
     <p><span class="badge good">${s.going.length} going</span><span class="badge">${s.maybe.length} maybe</span><span class="badge">${s.cant.length} can't</span><span class="badge ${s.noReply.length ? "warn" : ""}">${s.noReply.length} no reply</span>${s.quorum ? `<span class="badge ${s.met ? "good" : "warn"}">${s.met ? "Quorum met" : `Quorum: need ${s.need} more`}</span>` : ""}</p>
     ${s.noReply.length ? `<p class="muted small">No reply yet: ${esc(s.noReply.join(", "))}. Silence is not a yes — nudge them before deciding anything.</p>` : ""}
     <details><summary><strong>Mark replies</strong></summary><div class="rsvp-people">${s.names.map((n) =>
       `<div class="rsvp-person"><span>${esc(n)}</span><span class="button-row">${[["going","Going"],["maybe","Maybe"],["cant","Can't"]].map(([v,l]) =>
         `<button class="chip ${(x.rsvps || {})[n] === v ? "active" : ""}" type="button" data-meeting-rsvp="${x.id}|${encodeURIComponent(n)}|${v}" aria-pressed="${(x.rsvps || {})[n] === v}">${l}</button>`).join("")}</span></div>`).join("")}</div></details>
     ${s.noReply.length ? `<p><button class="btn" type="button" data-meeting-remind="${x.id}">Copy RSVP reminder</button></p>` : ""}
     </div>` : "";
    return `<article class="item"><div class="row card-title">${cardIcon("meetings")}<h3>${esc(x.title)}</h3>
     <button class="delete" type="button" data-del="meetings:${x.id}">Delete</button></div>
     ${x.date ? `<p><span class="badge">${esc(x.date)}</span></p>` : ""}
     ${x.attendees ? `<p class="muted">Attendees: ${esc(x.attendees)}</p>` : ""}
     ${rsvpBlock}
     ${x.agenda ? `<p><strong>Agenda</strong></p><div class="output">${esc(x.agenda)}</div>` : ""}
     ${x.minutes ? `<p><strong>Minutes</strong></p><div class="output">${esc(x.minutes)}</div>` : ""}
     ${x.minutes || x.agenda ? `<p><button class="btn" type="button" data-share-meeting="${x.id}">Copy minutes</button> <button class="btn" type="button" data-download-meeting="${x.id}">Download</button></p>` : ""}
     ${x.actions ? `<p><strong>Action items</strong></p><div class="output">${esc(x.actions)}</div><p><button class="btn" type="button" data-meeting-tasks="${x.id}">Make tasks</button></p>` : ""}
     <p><button class="btn" type="button" data-readback="${x.id}">Copy readback</button></p>
     </article>`; }).join("") || emptyState("No meetings yet"," Add your first meeting above.");
  renderCarryForward();
}
function renderDocs() {
  const cats = ["All", ...new Set(store.docs.map((x) => x.category))];
  const count = (c) => c === "All" ? store.docs.length : store.docs.filter((x) => x.category === c).length;
  $("#docChips").innerHTML = cats.map((c) => `<button type="button" class="chip ${docFilter === c ? "active" : ""}" data-doc-filter="${esc(c)}">${esc(c)} · ${count(c)}</button>`).join("");
  const top = cats.slice(1).sort((a,b)=>count(b)-count(a)).slice(0,3);
  $("#docCatSummary").innerHTML = `<div class="mini-stat"><strong>${store.docs.length}</strong><span>Documents</span></div><div class="mini-stat"><strong>${cats.length-1}</strong><span>Categories</span></div><div class="mini-stat"><strong>${store.docs.filter(x=>x.pinned).length}</strong><span>Pinned</span></div><div class="mini-stat"><strong>${docExpiryData().length}</strong><span>Expire ≤30d</span></div>` + (top.length?`<p class="muted small" style="grid-column:1/-1">Most used: ${top.map(c=>esc(c)+" ("+count(c)+")").join(" · ")}</p>`:"");
  const q = ($("#docSearch")?.value || "").toLowerCase();
  const docs = store.docs.filter((x) => (docFilter === "All" || x.category === docFilter) && [x.title,x.category,x.note].join(" ").toLowerCase().includes(q));
  $("#docList").innerHTML = [...docs].sort((a,b)=>((b.pinned||0)-(a.pinned||0)) || String(a.expiresOn||"9999").localeCompare(String(b.expiresOn||"9999"))).map((x) =>
    itemCard("docs", x, (x.pinned ? "📌 " : "") + x.title,
      `<span class="badge">${esc(x.category)}</span>${(() => { const e = docExpiry(x); return e ? ` <span class="badge ${e.state === "ok" ? "good" : "warn"}">${e.label} · ${esc(x.expiresOn)}</span>${x.renewOwner ? ` <span class="badge">Renew: ${esc(x.renewOwner)}</span>` : ' <span class="badge warn">No renewal owner</span>'}` : ""; })()} ${esc(x.note || "")}${x.link ? ` <a href="${esc(x.link)}" target="_blank" rel="noopener">Open</a> <button class="chip" type="button" data-copy="${esc(x.link)}">Copy link</button>` : ""} <button class="chip" type="button" data-pin-doc="${x.id}">${x.pinned ? "Unpin" : "Pin"}</button>`)
  ).join("") || emptyState("No documents yet"," Add a document link above.");
}
function renderOpps() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const sorted = [...store.opportunities].filter((x) => oppFilter === "all" || (oppFilter === "saved" && savedOpps.includes(x.id)) || (oppFilter === "urgent" && (new Date(x.deadline + "T00:00:00") - today) / 86400000 <= 14 && (new Date(x.deadline + "T00:00:00") - today) >= 0)).sort((a, b) => String(a.deadline || "9999").localeCompare(String(b.deadline || "9999")));
  $("#oppList").innerHTML = sorted.map((x) => {
    const days = x.deadline ? Math.round((new Date(x.deadline + "T00:00:00") - today) / 86400000) : null;
    const label = days === null ? "No deadline set" : days < 0 ? "Closed" : days === 0 ? "Closes today" : `${days} days left`;
    return `<article class="item"><div class="row card-title">${cardIcon("opportunities")}<h3>${esc(x.title)}</h3><button class="delete" type="button" data-del="opportunities:${x.id}">Delete</button></div>
      <p class="muted">${esc(x.org || "")} · deadline ${esc(x.deadline)}</p>
      <p><span class="badge ${days !== null && days <= 7 ? "warn" : "good"}">${label}</span>
      <button class="chip ${savedOpps.includes(x.id) ? "active" : ""}" type="button" data-save-opp="${x.id}">${savedOpps.includes(x.id) ? "Saved" : "Save"}</button>
      ${x.link ? `<a class="chip" href="${esc(x.link)}" target="_blank" rel="noopener">Apply</a>` : ""} <button class="chip" type="button" data-copy="${esc("Reminder: " + x.title + " (" + (x.org||"") + ") closes " + x.deadline + (x.link ? " " + x.link : ""))}">Copy reminder</button></p></article>`;
  }).join("") || emptyState("No opportunities yet"," Add a deadline above so nobody misses it.");
}
function renderAI() {
  const filters = ["All", "Design", "Research", "Video", "Slides", "Writing"];
  $("#aiChips").innerHTML = filters.map((f) => `<button type="button" class="chip ${aiFilter === f ? "active" : ""}" data-ai-filter="${f}">${f}</button>`).join("");
  const q = ($("#aiSearch")?.value || "").toLowerCase();
  const match = (t) => aiFilter === "All" || (Array.isArray(t.cats) && t.cats.includes(aiFilter));
  const tools = window.CAMPUSKIT_AI_TOOLS.filter((t) => match(t) && (t.name + " " + t.task + " " + t.why).toLowerCase().includes(q))
;
  $("#aiList").innerHTML = tools.length ? tools.map((t) => {
    return `<article class="item ai-card brand-${esc(t.brand || "tool")} ${t.brand === "grok" ? "grok-card" : ""}"><div class="ai-row">
       <span class="ai-icon ${t.full ? "ai-icon-full" : ""}" style="background:${t.tile || "#111827"}" aria-hidden="true">${BRAND_ICONS[t.brand] || svgIcon(t.icon || "spark")}</span>
       <div class="grow" style="flex:1;min-width:0">
       <div class="row"><h3>${esc(t.name)}</h3></div>
       <p><span class="badge">${esc(t.task)}</span><span class="badge">${esc(t.price)}</span></p>
       <p>${esc(t.why)}</p>
       <p class="ai-actions"><a class="ai-btn ai-btn-play" href="${esc(t.play)}" target="_blank" rel="noopener">${svgIcon("play")}Play Store</a><a class="ai-btn ai-btn-web" href="${esc(t.link)}" target="_blank" rel="noopener">${svgIcon("globe")}Website</a></p>
       </div></div></article>`; }).join("") : emptyState("No tools found", " Try another filter.");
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
  renderDocs(); renderOpps(); renderAI(); renderTalk(); renderBudget(); renderDues(); renderSavedCaptions(); renderSummaries(); renderFocus(); renderMonth(); renderTemplates(); renderFollow(); renderLoad(); renderRoleCards(); renderWelcome(); renderQuiet(); renderShoutouts(); renderSuggestions(); renderPartners(); renderBusy(); renderEquipment(); renderApplicants(); renderClaims(); renderFeedback(); renderAlumni(); renderCertificates(); renderVenueBookings(); renderTraining(); renderSpeakers(); renderDayChecklists(); renderSkills(); renderTermPlanner(); renderHelpRequests(); renderQuietPeriods(); renderSponsorProof(); renderRunSheets();
}


/* ---------- Talk: channels, threads, decisions, wiki ---------- */
let talkChannel = "ch-ann", talkReplyTo = "", talkFilter = "All";
function myName(){ return (profile && profile.name) || "You"; }
function renderTalk(){
  if(!Array.isArray(store.channels)||!store.channels.length) store.channels=[{id:"ch-ann",name:"announcements",purpose:"Important updates."}];
  ["messages","decisions","wiki"].forEach(k=>{ if(!Array.isArray(store[k])) store[k]=[]; });
  if(!store.channels.some(c=>c.id===talkChannel)) talkChannel=store.channels[0].id;
  const ch=store.channels.find(c=>c.id===talkChannel);
  const unread=store.messages.filter(m=>m.kind==="Update"&&m.author!==myName()&&!(m.acks||[]).includes(myName())).length;
  const mustForMe=store.messages.filter(m=>m.mustSee&&m.author!==myName()&&!(m.acks||[]).includes(myName())).length;
  const el=$("#talkChannels"); if(!el) return;
  el.innerHTML=store.channels.map(c=>`<button type="button" class="chip ${c.id===talkChannel?"active":""}" data-talk-channel="${c.id}">#${esc(c.name)}</button>`).join("");
  $("#talkPurpose").textContent="#"+ch.name+" — "+(ch.purpose||"")+(mustForMe?` · ${mustForMe} must-see need${mustForMe>1?"":"s"} your Got it`:unread?` · ${unread} update${unread>1?"s":""} need Got it`:"");
  const msgs=store.messages.filter(m=>m.channel===talkChannel&&(talkFilter==="All"||(talkFilter==="Saved"?(m.savedBy||[]).includes(myName()):talkFilter==="Pinned"?m.pinned:talkFilter==="Must-see"?m.mustSee:m.kind===talkFilter)));
  /* Must-see still waiting on someone stays at the top until
     everyone has tapped Got it; everything else keeps its order. */
  const roots=msgs.filter(m=>!m.parent)
    .map((m,i)=>({m,i,top:m.mustSee&&mustSeeWaiting(m).length?0:1}))
    .sort((a,b)=>a.top-b.top||a.i-b.i).map(x=>x.m);
  const replies=msgs.filter(m=>m.parent);
  const card=(m,child)=>{
    const waiting=m.mustSee?mustSeeWaiting(m):[];
    const total=m.mustSee?mustSeeAudience(m).length:0;
    const got=total-waiting.length;
    return `<article class="item talk-msg ${m.pinned?"pinned":""} ${m.mustSee?"must-see":""} ${child?"talk-reply":""}">
    <div class="row"><strong>${esc(m.author||"Member")}</strong><span>${m.mustSee?`<span class="badge ${waiting.length?"warn":"good"}">Must-see</span> `:""}<span class="badge">${esc(m.kind||"Update")}</span></span></div>
    <p>${esc(m.text)}</p>
    <p class="muted small">${esc(m.at||"")} · ${(m.acks||[]).length} Got it${m.pinned?" · Pinned":""}${m.mustSee&&total?waiting.length?` · ${got}/${total} confirmed · waiting: ${esc(namesLine(waiting,8))}`:` · ${got}/${total} — everyone confirmed`:""}</p>
    <div class="button-row">
      <button class="btn small-btn" type="button" data-talk-ack="${m.id}">${(m.acks||[]).includes(myName())?"Got it ✓":"Got it"}</button>
      ${child?"":`<button class="btn small-btn" type="button" data-talk-reply="${m.id}">Reply</button>`}
      <button class="btn small-btn" type="button" data-talk-mustsee="${m.id}">${m.mustSee?"Must-see ✓":"Must-see"}</button>
      ${m.mustSee&&waiting.length?`<button class="btn small-btn" type="button" data-talk-remind="${m.id}">Copy reminder</button>`:""}
      <button class="btn small-btn" type="button" data-talk-pin="${m.id}">${m.pinned?"Unpin":"Pin"}</button>
      <button class="btn small-btn" type="button" data-talk-save="${m.id}">${(m.savedBy||[]).includes(myName())?"Saved":"Save"}</button>
      <button class="btn small-btn" type="button" data-talk-task="${m.id}">Make task</button>
      <button class="btn small-btn" type="button" data-talk-decision="${m.id}">Decision</button>
    </div></article>`;};
  $("#talkList").innerHTML=roots.length?roots.map(m=>card(m,false)+replies.filter(x=>x.parent===m.id).map(x=>card(x,true)).join("")).join(""):emptyState("Nothing here yet"," Post the first update in #"+ch.name+".");
  $("#decisionList").innerHTML=store.decisions.length?store.decisions.map(d=>`<article class="item"><strong>${esc(d.title)}</strong><p>${esc(d.detail||"")}</p><p class="muted small">${esc(d.date||"")}</p></article>`).join(""):emptyState("No decisions yet"," Mark a message as Decision so it never gets buried.");
  $("#wikiList").innerHTML=store.wiki.length?store.wiki.map(w=>`<article class="item"><strong>${esc(w.title)}</strong><p>${esc(w.body||"")}</p></article>`).join(""):emptyState("Wiki is empty"," Add how things work, for new members and handover.");
  const rb=$("#talkReplyLine"); if(rb){ const p=store.messages.find(m=>m.id===talkReplyTo); rb.textContent=p?("Replying to: "+p.text.slice(0,70)):""; }
}
document.addEventListener("click",(e)=>{
  const chB=e.target.closest("[data-talk-channel]"); if(chB){talkChannel=chB.dataset.talkChannel;talkReplyTo="";renderTalk();return;}
  const fB=e.target.closest("[data-talk-filter]"); if(fB){talkFilter=fB.dataset.talkFilter;$$("[data-talk-filter]").forEach(b=>b.classList.toggle("active",b===fB));renderTalk();return;}
  const find=(attr)=>{const b=e.target.closest("["+attr+"]");return b?store.messages.find(m=>m.id===b.getAttribute(attr)):null;};
  let m;
  if(m=find("data-talk-ack")){m.acks=m.acks||[];const i=m.acks.indexOf(myName());i>=0?m.acks.splice(i,1):m.acks.push(myName());
    /* Must-see unpins itself once everyone has confirmed. */
    if(m.mustSee&&mustSeeAudience(m).length&&!mustSeeWaiting(m).length)m.pinned=false;
    save("messages",store.messages);renderTalk();renderFollow();}
  else if(m=find("data-talk-reply")){talkReplyTo=m.id;renderTalk();$("#talkText")?.focus();}
  else if(m=find("data-talk-mustsee")){m.mustSee=!m.mustSee;if(m.mustSee){m.kind="Update";m.pinned=true;}save("messages",store.messages);renderTalk();renderFollow();showToast(m.mustSee?"Must-see: pinned until everyone taps Got it":"No longer must-see");}
  else if(m=find("data-talk-remind")){shareOrCopy(mustSeeReminderText(m),e.target.closest("[data-talk-remind]"),"Reminder copied — only those still waiting are named");}
  else if(m=find("data-talk-pin")){m.pinned=!m.pinned;save("messages",store.messages);renderTalk();}
  else if(m=find("data-talk-save")){m.savedBy=m.savedBy||[];const i=m.savedBy.indexOf(myName());i>=0?m.savedBy.splice(i,1):m.savedBy.push(myName());save("messages",store.messages);renderTalk();}
  else if(m=find("data-talk-task")){store.tasks.unshift({id:uid(),title:m.text.slice(0,90),owner:"",due:"",done:false,priority:"Normal"});save("tasks",store.tasks);logActivity("Task from Talk: "+m.text.slice(0,50),"events",false);renderAll();showToast("Task added in Events");}
  else if(m=find("data-talk-decision")){store.decisions.unshift({id:uid(),title:m.text.slice(0,90),detail:"From #"+(store.channels.find(c=>c.id===m.channel)?.name||"talk")+" · "+(m.author||""),date:todayISO()});save("decisions",store.decisions);renderTalk();showToast("Saved to Decision log");}
});
$("#talkForm")?.addEventListener("submit",(e)=>{e.preventDefault();const f=new FormData(e.target);const text=String(f.get("text")||"").trim();if(!text)return;
  const mustSee=f.get("mustSee")==="on"&&!talkReplyTo;
  store.messages.push({id:uid(),channel:talkChannel,author:myName(),kind:mustSee?"Update":(f.get("kind")||"Update"),text,at:todayISO(),pinned:mustSee,mustSee,acks:[],savedBy:[],parent:talkReplyTo});
  talkReplyTo="";save("messages",store.messages);logActivity("Talk: "+text.slice(0,50),"talk",false);e.target.reset();renderTalk();renderFollow();showToast(mustSee?"Must-see posted — pinned until everyone taps Got it":"Posted");});
$("#channelForm")?.addEventListener("submit",(e)=>{e.preventDefault();const f=new FormData(e.target);const name=String(f.get("name")||"").trim().toLowerCase().replace(/[^a-z0-9-]+/g,"-").replace(/^-|-$/g,"");if(!name)return;
  const c={id:uid(),name,purpose:String(f.get("purpose")||"")};store.channels.push(c);talkChannel=c.id;save("channels",store.channels);e.target.reset();renderTalk();showToast("#"+name+" created");});
$("#wikiForm")?.addEventListener("submit",(e)=>{e.preventDefault();const f=new FormData(e.target);
  store.wiki.unshift({id:uid(),title:f.get("title"),body:f.get("body")});save("wiki",store.wiki);e.target.reset();renderTalk();showToast("Wiki page saved");});
$("#shareDigestBtn")?.addEventListener("click",async(e)=>{
  const pinned=store.messages.filter(m=>m.pinned).slice(-5), dec=store.decisions.slice(0,5);
  const thanks=recentShoutouts(30).slice(0,3);
  const text=(profile?profile.club:"My club")+" update\n\n"+(pinned.map(m=>"- "+m.text).join("\n")||"No pinned updates")+"\n\nDecisions:\n"+(dec.map(d=>"- "+d.title).join("\n")||"None yet")
    +(thanks.length?"\n\nShout-outs:\n"+thanks.map(s=>`- ${s.member} — ${s.what}`).join("\n"):"")
    +"\n\nFull details in Campus Klub.";
  if(navigator.share){try{await navigator.share({text});return;}catch(err){}}
  await copyText(text,e.currentTarget);showToast("Digest copied. Paste in WhatsApp or Messenger");});

/* ---------- v3.3 follow-through + handover ----------
   Research: clubs lose work in three quiet ways -- promises buried in
   group chat, silence read as agreement, and one person holding the
   accounts/contacts when a tenure ends. Needs attention surfaces the
   first two; the handover pack fixes the third. Names only in every
   copy-out: phone numbers never enter these texts. */
const arrOf = (k) => (Array.isArray(store[k]) ? store[k] : []);
const daysUntil = (dateStr) => {
  if (!dateStr) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const d = new Date(dateStr + "T00:00:00");
  return Number.isNaN(d) ? null : Math.round((d - today) / 86400000);
};
const taskOwner = (t) => {
  const o = String(t.owner || "").trim();
  return o && o.toLowerCase() !== "unassigned" ? o : "";
};
function followData() {
  const open = arrOf("tasks").filter((t) => !t.done);
  const byDue = (a, b) => String(a.due || "9999").localeCompare(String(b.due || "9999"));
  const overdue = open.filter((t) => daysUntil(t.due) !== null && daysUntil(t.due) < 0).sort(byDue);
  const unassigned = open.filter((t) => !taskOwner(t)).sort(byDue);
  const dueSoon = open.filter((t) => { const d = daysUntil(t.due); return d !== null && d >= 0 && d <= 3; }).sort(byDue);
  const memberNames = [...new Set(arrOf("members").map((m) => m.name).filter(Boolean))];
  const gotItRows = arrOf("messages")
    .filter((m) => m.kind === "Update")
    .map((m) => ({
      msg: m,
      missing: memberNames.filter((n) => n !== m.author && !(m.acks || []).includes(n))
    }))
    .filter((x) => x.missing.length);
  /* Must-see escalates above ordinary updates, and is never listed
     twice: the ordinary group excludes must-see messages. */
  const mustSeeMissing = gotItRows.filter((x) => x.msg.mustSee).slice(-5).reverse();
  const missingGotIt = gotItRows.filter((x) => !x.msg.mustSee).slice(-5).reverse();
  const debriefDue = arrOf("events")
    .filter((e) => { const d = daysUntil(e.date); return d !== null && d < 0 && d >= -7 && !hasDebrief(e); })
    .sort((a, b) => b.date.localeCompare(a.date));
  const closing = arrOf("opportunities")
    .filter((o) => { const d = daysUntil(o.deadline); return d !== null && d >= 0 && d <= 7; })
    .sort((a, b) => a.deadline.localeCompare(b.deadline));
  const duesDue = arrOf("dues")
    .filter((r) => !r.closed)
    .map((r) => ({ round: r, stats: duesStats(r), d: daysUntil(r.deadline) }))
    .filter((x) => x.stats.unpaid.length && x.d !== null && x.d <= 7)
    .sort((a, b) => a.d - b.d);
  const upcomingEvents = arrOf("events")
    .filter((e) => { const d = daysUntil(e.date); return d !== null && d >= 0; })
    .sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);
  return { overdue, unassigned, dueSoon, missingGotIt, mustSeeMissing, debriefDue, closing, upcomingEvents, duesDue, load: loadData(), roles: roleCardData(), welcome: welcomeData(), quiet: quietData(), approvals: approvalData(), shiftGaps: shiftGapData(), suggestions: suggestionData(), partners: partnerData(), busyClashes: busyClashData(), mediaDue: mediaDueData(), equipment: equipmentData(), applicants: applicantData(), claims: claimData(), quorumRisk: quorumRiskData(), docExpiry: docExpiryData(), eventOver: eventOverData(), feedback: feedbackData(), alumni: alumniData(), certs: certData(), bookings: bookingData(), training: trainingData(), speakers: speakerData(), dayChecklists: dayChecklistData(), term: termData(), help: helpData(), quietPeriods: quietPeriodData(), proof: proofData(), runSheets: runSheetData() };
}
const shortText = (v, n = 72) => { const s = String(v || ""); return s.length > n ? s.slice(0, n - 1) + "…" : s; };
const namesLine = (names, cap = 6) =>
  names.slice(0, cap).join(", ") + (names.length > cap ? ` +${names.length - cap} more` : "");
function renderFollow() {
  const box = $("#followList"); if (!box) return;
  const f = followData();
  const row = (view, title, meta, badge, warn) =>
    `<button class="follow-row" type="button" data-go="${view}"><span><strong>${esc(title)}</strong><small>${esc(meta)}</small></span><span class="badge ${warn ? "warn" : "good"}">${esc(badge)}</span></button>`;
  const group = (title, rows, total) => rows.length
    ? `<div class="follow-group"><h3>${esc(title)} <span class="badge">${total}</span></h3>${rows.slice(0, 5).join("")}${total > 5 ? `<p class="muted small">+${total - 5} more</p>` : ""}</div>` : "";
  const groups = [
    group("Must-see — still waiting", f.mustSeeMissing.map((x) =>
      row("talk", shortText(x.msg.text), `Waiting on: ${namesLine(x.missing)}`,
        `${x.missing.length} to confirm`, true)), f.mustSeeMissing.length),
    group("Overdue tasks", f.overdue.map((t) =>
      row("events", t.title, `${taskOwner(t) || "No owner"} · due ${t.due}`, `${-daysUntil(t.due)}d late`, true)), f.overdue.length),
    group("No owner yet", f.unassigned.map((t) =>
      row("events", t.title, t.due ? `Due ${t.due}` : "No due date", "Needs owner", true)), f.unassigned.length),
    group("Due in 3 days", f.dueSoon.map((t) => {
      const d = daysUntil(t.due);
      return row("events", t.title, `${taskOwner(t) || "No owner"} · due ${t.due}`, d === 0 ? "Due today" : `Due in ${d}d`, d === 0);
    }), f.dueSoon.length),
    group("Still missing Got it", f.missingGotIt.map((x) =>
      row("talk", shortText(x.msg.text), `Waiting on: ${namesLine(x.missing)}`,
        `${x.missing.length} to confirm`, true)), f.missingGotIt.length),
    group("Closing this week", f.closing.map((o) => {
      const d = daysUntil(o.deadline);
      return row("opportunities", o.title, `${o.org || "Opportunity"} · closes ${o.deadline}`,
        d === 0 ? "Closes today" : `Closes in ${d}d`, true);
    }), f.closing.length),
    group("Dues still unpaid", f.duesDue.map((x) =>
      row("club", x.round.title,
        `${x.stats.unpaid.length} still to pay: ${namesLine(x.stats.unpaid.map((m) => m.name))}`,
        x.d < 0 ? `${-x.d}d late` : x.d === 0 ? "Due today" : `Due in ${x.d}d`, true)), f.duesDue.length),
    group("Carrying a lot", f.load.overloaded.map((c) =>
      row("club", c.name, `${c.count} open tasks · typical load is ${f.load.median}. Share one task.`,
        "Share the load", true)), f.load.overloaded.length),
    group("Key roles with no backup", f.roles.noBackup.map((c) =>
      row("members", c.role, `${c.holder || "No holder named"} · name a backup so work survives an absence`,
        "No backup", true)), f.roles.noBackup.length),
    group("New members waiting", f.welcome.overdueRows.map((r) =>
      row("members", r.m.name,
        `Joined ${r.age}d ago · still needs: ${r.overdue.map((st) => st.label.toLowerCase()).join(", ")}`,
        "Welcome step late", true)), f.welcome.overdueRows.length),
    group("Quiet members — check in personally", f.quiet.rows.map((r) =>
      row("club", r.m.name,
        r.lastDate ? `Last came ${r.lastDate} · missed last ${r.streak} event${r.streak === 1 ? "" : "s"}`
          : `No event attended yet · missed last ${r.streak} events`,
        "Check in", true)), f.quiet.rows.length),
    group("Debrief while it is fresh", f.debriefDue.map((e) => {
      const d = -daysUntil(e.date);
      return row("events", e.name, `Held ${e.date} · 5 minutes: what to keep, stop, start`,
        d === 1 ? "Yesterday" : `${d}d ago`, true);
    }), f.debriefDue.length),
    group("Posts waiting for approval", f.approvals.waiting.map((p) => {
      const late = daysUntil(p.reviewBy) !== null && daysUntil(p.reviewBy) < 0;
      return row("pr", p.title,
        `Waiting on ${p.approver || "an approver — name one"}${p.reviewBy ? ` · review by ${p.reviewBy}` : ""}${p.date ? ` · posts ${p.date}` : ""}`,
        late ? "Review overdue" : "In review", late);
    }), f.approvals.waiting.length),
    group("Volunteer shifts still open", f.shiftGaps.map((x) =>
      row("events", x.event.name,
        `${x.gaps.map((g) => `${g.role}${g.start ? ` ${g.start}` : ""} needs ${g.missing} more`).join(" · ")}${x.conflicts.length ? ` · double-booked: ${namesLine(x.conflicts.map((c) => c.name))}` : ""}`,
        x.d === 0 ? "Event today" : `Event in ${x.d}d`, true)), f.shiftGaps.length),
    group("New suggestions to read", f.suggestions.fresh.length ? [
      row("club", `${f.suggestions.fresh.length} anonymous suggestion${f.suggestions.fresh.length === 1 ? "" : "s"}`,
        `Oldest waiting ${f.suggestions.oldestAge === 0 ? "since today" : `${f.suggestions.oldestAge}d`} · read and triage in Club → Suggestion box`,
        "Read privately", true)] : [], f.suggestions.fresh.length),
    group("Sponsor follow-ups due", f.partners.due.map((p) => {
      const d = daysUntil(p.nextFollowUp);
      return row("pr", p.org,
        `${p.status}${p.owner ? ` · ${p.owner} owns it` : " · nobody owns it"}${p.contact ? ` · contact: ${p.contact}` : ""}${p.promised ? ` · promised: ${shortText(p.promised, 60)}` : ""}`,
        d < 0 ? `Follow-up ${-d}d late` : d === 0 ? "Follow up today" : `Follow up in ${d}d`, d <= 0);
    }), f.partners.due.length),
    group("Photos not collected yet", f.mediaDue.map((x) =>
      row("events", x.event.name,
        x.pending.length ? `Waiting on photos from: ${namesLine(x.pending)}${x.consentOn ? "" : " · consent check still open"}`
          : "Photos in — consent check still open before posting",
        "Collect + check", true)), f.mediaDue.length),
    group("Tasks due while owner is busy", f.busyClashes.map((x) =>
      row("events", x.task.title,
        `${taskOwner(x.task)} is ${x.period.kind.toLowerCase()} ${x.period.from} to ${x.period.to} · due ${x.task.due} — who can cover or move the date?`,
        "Needs cover", true)), f.busyClashes.length),
    group("Equipment overdue", f.equipment.overdue.map((x) =>
      row("club", x.name,
        `With ${x.holder}${x.lentOn ? ` since ${x.lentOn}` : ""} · due back ${x.dueBack} — copy a reminder in Club → Equipment`,
        `${-daysUntil(x.dueBack)}d late`, true)), f.equipment.overdue.length),
    group("Applicants waiting too long", f.applicants.stale.map((a) =>
      row("members", a.name,
        `${a.stage} since ${a.appliedOn}${a.wing ? ` · wants ${a.wing}` : ""}${a.owner ? ` · ${a.owner} follows up` : " · nobody owns follow-up"}`,
        `Waiting ${daysSince(a.appliedOn)}d`, true)), f.applicants.stale.length),
    group("Claims waiting", f.claims.stale.map((c) =>
      row("club", c.what,
        `${c.who} · ${fmtMoney(c.amount)} · ${c.status.toLowerCase()}${c.receipt === "No receipt" ? " · no receipt" : ""}`,
        `Waiting ${daysSince(c.submittedOn)}d`, true)), f.claims.stale.length),
    group("Meetings short of quorum", f.quorumRisk.map((o) =>
      row("meetings", o.x.title,
        `${o.s.going.length} going, quorum is ${o.s.quorum} — need ${o.s.need} more${o.s.noReply.length ? ` · no reply: ${namesLine(o.s.noReply)}` : ""}`,
        o.d === 0 ? "Meeting today" : `Meeting in ${o.d}d`, true)), f.quorumRisk.length),
    group("Documents expiring", f.docExpiry.map((o) =>
      row("docs", o.x.title,
        `${o.x.category || "Document"} · expires ${o.x.expiresOn}${o.x.renewOwner ? ` · ${o.x.renewOwner} renews it` : " · nobody owns renewal"}`,
        o.e.label, true)), f.docExpiry.length),
    group("Events over budget", f.eventOver.map((o) =>
      row("events", o.x.name,
        `Planned ${fmtAmt(o.m.planned)} · spent ${fmtAmt(o.m.spent)} — check linked Budget entries`,
        `Over by ${fmtAmt(o.m.spent - o.m.planned)}`, true)), f.eventOver.length),
    group("Feedback — ask while it is fresh", f.feedback.needsAsk.map((x) => {
      const d = -daysUntil(x.event.date);
      return row("events", x.event.name,
        x.count ? `${x.count} response${x.count === 1 ? "" : "s"}${x.came ? ` of ${x.came} checked in (${x.rate}%)` : ""} — copy the ask in Events → Event feedback`
          : "No responses yet — copy the ask in Events → Event feedback, replies collapse after 48 hours",
        d === 0 ? "Held today" : d === 1 ? "Yesterday" : `${d}d ago`, true);
    }), f.feedback.needsAsk.length),
    group("Certificates waiting", f.certs.stale.map((c) =>
      row("club", c.name,
        `${c.type} · ${c.eventName || "event?"} · ${certStatus(c).toLowerCase()}${c.spellingChecked ? "" : " · spelling not checked yet"}`,
        c.eventDate && daysSince(c.eventDate) >= 7 ? `${daysSince(c.eventDate)}d since event` : "Check spelling", true)), f.certs.stale.length),
    group("Alumni — say hello", f.alumni.stale.map((a) =>
      row("members", a.name,
        `${a.openTo && a.openTo.length ? "Open to " + a.openTo.join(", ").toLowerCase() : "Alumnus / mentor"}${a.expertise ? ` · ${a.expertise}` : ""} — copy a warm intro in Members → Alumni & mentors`,
        a.lastContacted ? `Not contacted in ${Math.floor(daysSince(a.lastContacted) / 30)} months` : "Never contacted", true)), f.alumni.stale.length),
    group("Venue bookings — not approved yet", f.bookings.urgent.map((b) =>
      row("events", b.venue,
        `${b.purpose || b.eventName || "Booking"}${b.date ? ` · ${b.date}${b.time ? " " + b.time : ""}` : ""} · ${bookingStatus(b).toLowerCase()}${b.requestedBy ? ` · ${b.requestedBy} asks` : " · nobody named to ask"} — copy the message in Events → Venue bookings`,
        b.urgentReason, true)), f.bookings.urgent.length),
    group("Training sessions — needs help", f.training.needs.map((t) =>
      row("members", t.topic,
        `${t.date ? `${t.date}${t.time ? " " + t.time : ""} · ` : ""}${t.trainer ? `trainer ${t.trainer}` : "no trainer named"} · ${trainingAttendees(t).length} signed up — copy the announcement in Members → Training sessions`,
        t.needsReason, true)), f.training.needs.length),
    group("Guest speakers — needs action", f.speakers.urgent.map((s) =>
      row("events", s.name,
        `${s.topic ? s.topic + " · " : ""}${s.eventName || "Guest talk"}${s.date ? ` · ${s.date}` : ""} · ${speakerStatus(s).toLowerCase()}${s.owner ? ` · ${s.owner} invites` : " · nobody named to invite"} — copy the message in Events → Guest speakers`,
        s.urgentReason, true)), f.speakers.urgent.length),
    group("Event-day checklist — not ready", f.dayChecklists.urgent.map((c) =>
      row("events", c.eventName,
        `${c.done} of ${c.items.length} checks done${c.owner ? ` · ${c.owner} owns the room check` : " · no owner named"} — tick them off in Events → Event-day checklist`,
        c.urgentReason, true)), f.dayChecklists.urgent.length),
    group("Term milestones — overdue or due this week", f.term.urgent.map((m) =>
      row("club", m.title,
        `${m.term ? m.term + " · " : ""}${m.owner ? m.owner + " owns it" : "nobody owns it yet"}${m.date ? " · target " + m.date : ""} — set the date and owner in Club → Term planner`,
        m.urgentReason, true)), f.term.urgent.length),
    group("Help requests — still need a volunteer", f.help.urgent.map((h) =>
      row("members", h.title,
        `${h.skill ? "Skill: " + h.skill + " · " : ""}asked by ${h.requester || "a member"}${h.deadline ? " · needed by " + h.deadline : ""}${h.volunteers.length ? " · helping: " + namesLine(h.volunteers) : " · nobody volunteered yet"} — volunteer in Members → Help requests`,
        h.urgentReason, true)), f.help.urgent.length),
    group("Quiet period — set it up before exams", f.quietPeriods.urgent.map((q) =>
      row("club", q.title || "Quiet period",
        `${q.from} to ${q.to} · back ${q.resume}${q.cover ? " · cover: " + q.cover : " · no cover lead"} — copy the slow-reply notice in Club \u2192 Exam-week quiet mode`,
        q.urgentReason, true)), f.quietPeriods.urgent.length),
    group("Sponsor promises — proof due", f.proof.urgent.map((p) =>
      row("pr", `${p.org}: ${p.promise}`,
        `${p.status.toLowerCase()}${p.due ? " · due " + p.due : ""}${p.owner ? " · " + p.owner + " owns it" : " · nobody owns it"} — update it in PR \u2192 Sponsor proof pack`,
        p.urgentReason, true)), f.proof.urgent.length),
    group("Run of show — not confirmed", f.runSheets.urgent.map((s) =>
      row("events", s.eventName,
        `${s.done} of ${s.rows.length} rows confirmed${s.owner ? " · " + s.owner + " calls the show" : " · no show caller named"} — confirm rows in Events \u2192 Run of show`,
        s.urgentReason, true)), f.runSheets.urgent.length),
    group("Upcoming events", f.upcomingEvents.map((e) => {
      const d = daysUntil(e.date);
      return row("events", e.name, `${e.type || "Event"} · ${e.date}`,
        d === 0 ? "Today" : d === 1 ? "Tomorrow" : `In ${d}d`, false);
    }), f.upcomingEvents.length)
  ].filter(Boolean);
  const attention = f.overdue.length + f.unassigned.length + f.missingGotIt.length + f.mustSeeMissing.length + f.debriefDue.length + f.duesDue.length + f.load.overloaded.length + f.roles.noBackup.length + f.welcome.overdueRows.length + f.quiet.rows.length + f.approvals.overdue.length + f.shiftGaps.length + (f.suggestions.fresh.length ? 1 : 0) + f.partners.overdue.length + f.mediaDue.length + f.busyClashes.length + f.equipment.overdue.length + f.applicants.stale.length + f.claims.stale.length + f.quorumRisk.length + f.docExpiry.length + f.eventOver.length + f.feedback.needsAsk.length + f.certs.stale.length + Math.min(f.alumni.stale.length, 5) + f.bookings.urgent.length + f.training.needs.length + f.speakers.urgent.length + f.dayChecklists.urgent.length + f.term.urgent.length + f.help.urgent.length + f.quietPeriods.urgent.length + f.proof.urgent.length + f.runSheets.urgent.length;
  const sum = $("#followSummary");
  if (sum) sum.textContent = attention ? `${attention} need${attention === 1 ? "s" : ""} a nudge` : "All clear";
  box.innerHTML = groups.length ? groups.join("")
    : emptyState("All clear", " Nothing overdue, unowned or unconfirmed. Nice work.");
  const hp = $("#handoverPreview");
  if (hp) hp.textContent = handoverText();
}
function nudgeText() {
  const f = followData();
  const club = profile && profile.club ? profile.club : "our club";
  const lines = [`Hi everyone, quick follow-up from ${club}:`, ""];
  if (f.overdue.length) {
    lines.push("Overdue:");
    f.overdue.forEach((t) => lines.push(`- ${t.title} (${taskOwner(t) || "no owner yet"}, due ${t.due})`));
    lines.push("");
  }
  const unowned = f.unassigned.filter((t) => !f.overdue.includes(t));
  if (unowned.length) {
    lines.push("Needs an owner — who can take these?");
    unowned.forEach((t) => lines.push(`- ${t.title}${t.due ? ` (due ${t.due})` : ""}`));
    lines.push("");
  }
  if (f.mustSeeMissing.length) {
    lines.push("Must-see — please tap Got it in Campus Klub Talk:");
    f.mustSeeMissing.forEach((x) => lines.push(`- "${shortText(x.msg.text, 90)}" — still waiting: ${namesLine(x.missing, 10)}`));
    lines.push("");
  }
  if (f.missingGotIt.length) {
    lines.push("Please tap Got it in Campus Klub Talk:");
    f.missingGotIt.forEach((x) => lines.push(`- "${shortText(x.msg.text, 90)}" — still waiting: ${namesLine(x.missing, 10)}`));
    lines.push("");
  }
  if (f.duesDue.length) {
    lines.push("Dues still unpaid:");
    f.duesDue.forEach((x) => lines.push(`- ${x.round.title} (${x.stats.amount} each${x.round.deadline ? `, by ${x.round.deadline}` : ""}) — ${namesLine(x.stats.unpaid.map((m) => m.name), 10)}`));
    lines.push("");
  }
  if (f.load.overloaded.length) {
    lines.push("Carrying a lot — who can take one task?");
    f.load.overloaded.forEach((c) => lines.push(`- ${c.name}: ${c.count} open tasks${f.load.least && f.load.least.name !== c.name ? ` (lightest load: ${f.load.least.name}, ${f.load.least.count})` : ""}`));
    lines.push("");
  }
  if (f.roles.noBackup.length) {
    lines.push("Key roles still need a named backup:");
    f.roles.noBackup.forEach((c) => lines.push(`- ${c.role} (${c.holder || "holder?"})`));
    lines.push("");
  }
  /* New members are named warmly; quiet members never are -- their
     check-in is personal, in Club -> Quiet members. */
  if (f.welcome.overdueRows.length) {
    lines.push("New members — please make them feel at home:");
    f.welcome.overdueRows.forEach((r) => lines.push(`- ${r.m.name} (joined ${r.age}d ago) — still needs: ${r.overdue.map((st) => st.label.toLowerCase()).join(", ")}`));
    lines.push("");
  }
  if (f.approvals.waiting.length) {
    lines.push("Posts waiting for approval — one approver each, please review:");
    f.approvals.waiting.forEach((p) => lines.push(`- ${p.title} — waiting on ${p.approver || "an approver"}${p.reviewBy ? `, review by ${p.reviewBy}` : ""}${p.date ? `, posts ${p.date}` : ""}`));
    lines.push("");
  }
  if (f.shiftGaps.length) {
    lines.push("Volunteer shifts still open — who can take one?");
    f.shiftGaps.forEach((x) => x.gaps.forEach((g) =>
      lines.push(`- ${x.event.name} (${x.event.date}): ${g.role}${g.start ? ` ${g.start}${g.end ? `–${g.end}` : ""}` : ""} needs ${g.missing} more`)));
    lines.push("");
  }
  if (f.partners.due.length) {
    lines.push("Sponsor / partner follow-ups due — owners, please send yours:");
    f.partners.due.forEach((p) => lines.push(`- ${p.org} (${p.status}${p.owner ? `, ${p.owner}` : ", no owner yet"}${p.nextFollowUp ? `, follow up ${p.nextFollowUp}` : ""})`));
    lines.push("");
  }
  if (f.mediaDue.length) {
    lines.push("Event photos still to collect — please share yours:");
    f.mediaDue.forEach((x) => lines.push(`- ${x.event.name}${x.pending.length ? ` — waiting on: ${namesLine(x.pending, 10)}` : " — consent check still open"}`));
    lines.push("");
  }
  if (f.busyClashes.length) {
    lines.push("Tasks due while the owner is busy (exams / away) — who can cover?");
    f.busyClashes.forEach((x) => lines.push(`- ${x.task.title} (${taskOwner(x.task)}, due ${x.task.due})`));
    lines.push("");
  }
  if (f.equipment.overdue.length) {
    lines.push("Equipment overdue — please bring these back:");
    f.equipment.overdue.forEach((x) => lines.push(`- ${x.name} (with ${x.holder}, due back ${x.dueBack})`));
    lines.push("");
  }
  /* Applicants are never named in the group nudge, like quiet
     members -- recruitment follow-up is personal. */
  if (f.claims.stale.length) {
    lines.push("Reimbursement claims waiting — treasurer, please approve or pay:");
    f.claims.stale.forEach((c) => lines.push(`- ${c.what} (${c.who}, ${fmtMoney(c.amount)}, ${c.status.toLowerCase()})`));
    lines.push("");
  }
  if (f.feedback.needsAsk.length) {
    lines.push("Event feedback — two minutes, please, while it is fresh:");
    f.feedback.needsAsk.forEach((x) => lines.push(`- ${x.event.name} (${x.event.date})${x.count ? ` — ${x.count} response${x.count === 1 ? "" : "s"} so far` : " — no responses yet"}`));
    lines.push("");
  }
  if (f.certs.ready.length) {
    lines.push("Certificates ready to collect:");
    f.certs.ready.forEach((c) => lines.push(`- ${c.name} (${c.type}${c.eventName ? `, ${c.eventName}` : ""})`));
    lines.push("");
  }
  /* Alumni are never named in the group nudge, like applicants --
     saying hello to a mentor is personal. */
  if (f.bookings.urgent.length) {
    lines.push("Venue bookings not approved yet — owners, please chase admin:");
    f.bookings.urgent.forEach((b) => lines.push(`- ${b.venue}${b.date ? ` (${b.date}${b.time ? " " + b.time : ""})` : ""} — ${bookingStatus(b).toLowerCase()}${b.requestedBy ? `, ${b.requestedBy} asks` : ", nobody named to ask"}`));
    lines.push("");
  }
  if (f.training.needs.length) {
    lines.push("Training sessions coming up — a trainer and more sign-ups, please:");
    f.training.needs.forEach((t) => lines.push(`- ${t.topic}${t.date ? ` (${t.date})` : ""} — ${t.trainer ? `with ${t.trainer}` : "no trainer yet"}, ${trainingAttendees(t).length} signed up`));
    lines.push("");
  }
  if (f.speakers.urgent.length) {
    lines.push("Guest speakers — owners, please follow up:");
    f.speakers.urgent.forEach((s) => lines.push(`- ${s.name}${s.eventName ? ` (${s.eventName})` : ""} — ${speakerStatus(s).toLowerCase()}${s.owner ? `, ${s.owner} invites` : ", nobody named to invite"}`));
    lines.push("");
  }
  if (f.term.urgent.length) {
    lines.push("Term milestones overdue or due this week — owners, please update yours:");
    f.term.urgent.forEach((m) => lines.push(`- ${m.title}${m.term ? ` (${m.term})` : ""} — ${m.owner || "no owner yet"}${m.date ? `, target ${m.date}` : ""}`));
    lines.push("");
  }
  if (f.help.urgent.length) {
    lines.push("Help requests still need a volunteer — who can take one?");
    f.help.urgent.forEach((h) => lines.push(`- ${h.title}${h.skill ? ` (skill: ${h.skill})` : ""}${h.deadline ? `, needed by ${h.deadline}` : ""} — asked by ${h.requester || "a member"}`));
    lines.push("");
  }
  if (f.quietPeriods.urgent.length) {
    lines.push("Quiet period coming — cover lead and slow-reply notice, please:");
    f.quietPeriods.urgent.forEach((q) => lines.push(`- ${q.title || "Quiet period"} (${q.from} to ${q.to}, back ${q.resume}) — ${q.cover ? "cover: " + q.cover : "no cover lead yet"}${q.noticeSentOn ? "" : ", notice not sent"}`));
    lines.push("");
  }
  if (f.proof.urgent.length) {
    lines.push("Sponsor promises needing proof or a make-good — owners, please update:");
    f.proof.urgent.forEach((p) => lines.push(`- ${p.org}: ${p.promise} (${p.status.toLowerCase()}${p.due ? ", due " + p.due : ""}${p.owner ? ", " + p.owner : ", no owner yet"})`));
    lines.push("");
  }
  if (f.runSheets.urgent.length) {
    lines.push("Run of show not confirmed — owners, please confirm your rows:");
    f.runSheets.urgent.forEach((s) => lines.push(`- ${s.eventName}: ${s.done} of ${s.rows.length} confirmed${s.blocked ? `, ${s.blocked} blocked` : ""}${s.owner ? `, ${s.owner} calls the show` : ", no show caller yet"}`));
    lines.push("");
  }
  if (f.dayChecklists.urgent.length) {
    lines.push("Event-day checklists not ready — room and tech checks, please:");
    f.dayChecklists.urgent.forEach((c) => lines.push(`- ${c.eventName}: ${c.done} of ${c.items.length} done${c.owner ? `, ${c.owner} owns it` : ", no owner yet"}`));
    lines.push("");
  }
  if (f.debriefDue.length) {
    lines.push("Quick debrief while it is fresh (Events page, Keep / Stop / Start):");
    f.debriefDue.forEach((e) => lines.push(`- ${e.name} (${e.date})`));
    lines.push("");
  }
  if (!f.overdue.length && !unowned.length && !f.missingGotIt.length && !f.mustSeeMissing.length && !f.debriefDue.length && !f.duesDue.length && !f.load.overloaded.length && !f.roles.noBackup.length && !f.welcome.overdueRows.length && !f.approvals.waiting.length && !f.shiftGaps.length && !f.partners.due.length && !f.mediaDue.length && !f.busyClashes.length && !f.equipment.overdue.length && !f.claims.stale.length && !f.feedback.needsAsk.length && !f.certs.ready.length && !f.bookings.urgent.length && !f.training.needs.length && !f.speakers.urgent.length && !f.dayChecklists.urgent.length && !f.term.urgent.length && !f.help.urgent.length && !f.quietPeriods.urgent.length && !f.proof.urgent.length && !f.runSheets.urgent.length)
    lines.push("All caught up — nothing overdue, unowned or unconfirmed.", "");
  lines.push("Thank you! Full details are in Campus Klub.");
  return lines.join("\n");
}
function handoverText() {
  const club = profile && profile.club ? profile.club : "My club";
  const money = (n) => Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });
  const out = [`${club} — handover pack`, `Made ${todayISO()} with Campus Klub v${APP_VERSION}`, "",
    "For the next tenure. Female members' phone numbers are not included.",
    "Never write passwords in this file — hand them over in person or with a password manager.", ""];
  const members = arrOf("members");
  out.push(`MEMBERS (${members.length})`);
  if (!members.length) out.push("- None added yet.");
  const roleRank = { "President / Lead": 0, "Vice President": 1, "Secretary": 2, "Treasurer": 3, "Team Lead": 4, "Member": 5 };
  [...new Set(members.map((m) => m.wing || "General"))].sort().forEach((wing) => {
    out.push(`${wing}:`);
    members.filter((m) => (m.wing || "General") === wing)
      .sort((a, b) => (roleRank[a.role] ?? 9) - (roleRank[b.role] ?? 9) || String(a.name).localeCompare(String(b.name)))
      .forEach((m) => {
        const contact = [m.email || "", m.gender === "female" ? "" : (m.phone || "")].filter(Boolean).join(" · ");
        out.push(`- ${m.name} — ${m.role || "Member"}${contact ? ` (${contact})` : ""}`);
      });
  });
  out.push("");
  const cards = arrOf("roleCards");
  out.push(`ROLE CARDS (${cards.length})`);
  if (!cards.length) out.push("- None yet. Add them in Members → Role cards: what the role does, time per week, what done means, and a named backup.");
  cards.forEach((c) => {
    out.push(`- ${c.role} — ${c.holder || "holder?"} · backup: ${c.backup || "NONE — name one"}${c.hours ? ` · about ${c.hours} hrs/week` : ""}`);
    if (c.responsibilities) out.push(`  Does: ${shortText(c.responsibilities, 300)}`);
    if (c.doneMeans) out.push(`  Done means: ${shortText(c.doneMeans, 200)}`);
  });
  out.push("");
  const wel = welcomeData(), qui = quietData();
  if (wel.active.length || qui.rows.length) {
    out.push("PEOPLE TO LOOK AFTER");
    wel.active.forEach((r) => out.push(`- New: ${r.m.name} (joined ${r.m.joined}) — done ${r.doneCount} of 4${r.m.buddy ? `, buddy ${r.m.buddy}` : ", no buddy yet"}${r.overdue.length ? `; late: ${r.overdue.map((st) => st.label.toLowerCase()).join(", ")}` : ""}`));
    qui.rows.forEach((r) => out.push(`- Quiet: ${r.m.name} — ${r.lastDate ? `last came ${r.lastDate}, ` : "no event attended yet, "}missed last ${r.streak} events. Check in personally, not in the group chat.`));
    out.push("");
  }
  const thanks = shoutoutData();
  out.push(`SHOUT-OUTS (${thanks.all.length})`);
  if (!thanks.all.length) out.push("- None logged yet. Thank people specifically and soon — feeling unthanked is the top reason volunteers leave.");
  thanks.all.slice(0, 10).forEach((s) => out.push(`- ${s.date || ""} ${s.member} — ${s.what}`));
  if (thanks.all.length && thanks.overdue.length)
    out.push(`- Not thanked in 60+ days (or never): ${thanks.overdue.map((r) => r.m.name).join(", ")}. Spread the thanks around.`);
  out.push("");
  const debriefed = arrOf("events").filter((e) => hasDebrief(e))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).slice(0, 5);
  out.push("EVENT DEBRIEFS (Keep / Stop / Start)");
  if (!debriefed.length) out.push("- None yet. After each event, spend 5 minutes on the Events page so the next team inherits the lessons, not just the files.");
  debriefed.forEach((e) => {
    out.push(`- ${e.name}${e.date ? ` (${e.date})` : ""}`);
    if (e.debrief.keep) out.push(`  Keep: ${shortText(e.debrief.keep, 300)}`);
    if (e.debrief.stop) out.push(`  Stop: ${shortText(e.debrief.stop, 300)}`);
    if (e.debrief.start) out.push(`  Start: ${shortText(e.debrief.start, 300)}`);
  });
  out.push("");
  const open = arrOf("tasks").filter((t) => !t.done)
    .sort((a, b) => String(a.due || "9999").localeCompare(String(b.due || "9999")));
  out.push(`OPEN TASKS (${open.length})`);
  if (!open.length) out.push("- None. Everything is done.");
  open.forEach((t) => {
    const d = daysUntil(t.due);
    out.push(`- ${t.title} — ${taskOwner(t) || "UNASSIGNED"}${t.due ? ` · due ${t.due}${d !== null && d < 0 ? " (OVERDUE)" : ""}` : ""}${t.priority && t.priority !== "Normal" ? ` · ${t.priority} priority` : ""}`);
  });
  out.push("");
  const decisions = arrOf("decisions").slice(0, 10);
  out.push("RECENT DECISIONS");
  if (!decisions.length) out.push("- None recorded yet.");
  decisions.forEach((d) => out.push(`- ${d.title}${d.detail ? ` — ${d.detail}` : ""}${d.date ? ` (${d.date})` : ""}`));
  out.push("");
  const wiki = arrOf("wiki");
  out.push(`CLUB WIKI (${wiki.length} pages)`);
  if (!wiki.length) out.push("- Empty. Add how things work in Talk → Club wiki.");
  wiki.forEach((w) => { out.push(`## ${w.title}`, shortText(w.body, 600), ""); });
  const docs = arrOf("docs");
  out.push(`DOCUMENTS (${docs.length})`);
  if (!docs.length) out.push("- None listed yet.");
  docs.forEach((d) => out.push(`- ${d.title} [${d.category || "Other"}]${d.link ? ` ${d.link}` : ""}${d.note ? ` — ${d.note}` : ""}`));
  out.push("");
  const budget = arrOf("budget");
  const income = budget.filter((x) => x.kind === "Income").reduce((a, x) => a + Number(x.amount || 0), 0);
  const expense = budget.filter((x) => x.kind !== "Income").reduce((a, x) => a + Number(x.amount || 0), 0);
  out.push("BUDGET", `- Income: ${money(income)}`, `- Expenses: ${money(expense)}`, `- Balance: ${money(income - expense)}`);
  [...budget].sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).slice(0, 10)
    .forEach((x) => out.push(`- ${x.date || ""} ${x.kind}: ${x.title} — ${money(x.amount)}${x.category ? ` (${x.category})` : ""}`));
  out.push("");
  const dues = arrOf("dues");
  if (dues.length) {
    out.push("", "DUES");
    dues.forEach((r) => {
      const s = duesStats(r);
      out.push(`- ${r.title}: ${money(s.amount)} per member${r.deadline ? `, deadline ${r.deadline}` : ""}${r.closed ? " (closed)" : ""} — ${s.paid.length} of ${s.members.length} paid, collected ${money(s.collected)} of ${money(s.expected)}${Number(r.budgetAdded || 0) ? `, ${money(r.budgetAdded)} added to Budget` : ""}`);
      if (s.unpaid.length && !r.closed) out.push(`  Still to pay: ${s.unpaid.map((m) => m.name).join(", ")}`);
    });
  }
  const events = arrOf("events").filter((e) => { const d = daysUntil(e.date); return d !== null && d >= 0; })
    .sort((a, b) => a.date.localeCompare(b.date));
  const opps = arrOf("opportunities").filter((o) => { const d = daysUntil(o.deadline); return d !== null && d >= 0; })
    .sort((a, b) => a.deadline.localeCompare(b.deadline));
  const pipe = arrOf("posts").filter((p) => postStatus(p) !== "Posted")
    .sort((a, b) => String(a.date || "9999").localeCompare(String(b.date || "9999")));
  out.push(`POSTS IN THE PIPELINE (${pipe.length})`);
  if (!pipe.length) out.push("- Nothing waiting. Draft → In review → Approved → Posted, one named approver per post.");
  pipe.forEach((p) => out.push(`- ${p.title} [${postStatus(p)}]${p.platform ? ` · ${p.platform}` : ""}${p.date ? ` · posts ${p.date}` : ""}${p.owner ? ` · owner ${p.owner}` : ""}${p.approver ? ` · approver ${p.approver}` : " · NO APPROVER NAMED"}${p.reviewBy ? ` · review by ${p.reviewBy}` : ""}`));
  out.push("");
  const sugg = suggestionData();
  out.push(`SUGGESTION BOX (${sugg.all.length} received, ${sugg.fresh.length} still new)`);
  out.push("- Anonymous by design: no author is stored. Read new ones, triage, and announce what changed (You asked, we did) so members trust the box.");
  sugg.all.filter((s) => s.status === "Planned" || s.status === "Done").slice(0, 10)
    .forEach((s) => out.push(`- [${s.status}] ${s.topic}: ${shortText(s.text, 200)}${s.response ? ` — response: ${shortText(s.response, 200)}` : ""}`));
  out.push("");
  const partners = partnerData().all;
  out.push(`SPONSORS AND PARTNERS (${partners.length})`);
  if (!partners.length) out.push("- None tracked yet. Add them in PR -> Sponsors: who contacted whom, what was promised, next follow-up. Silence after an event is what loses a sponsor.");
  partners.forEach((p) => out.push(`- ${p.org} [${p.status}]${p.contact ? ` · contact ${p.contact}` : ""}${p.owner ? ` · our owner ${p.owner}` : " · NO OWNER"}${p.event ? ` · for ${p.event}` : ""}${p.promised ? ` · promised: ${shortText(p.promised, 160)}` : ""}${p.nextFollowUp ? ` · next follow-up ${p.nextFollowUp}` : ""} · thank-you ${p.thankYouOn ? "sent " + p.thankYouOn : "NOT sent"} · report ${p.reportOn ? "sent " + p.reportOn : "NOT sent"}`));
  out.push("");
  const busy = busyData();
  const busyRows = [...busy.active, ...busy.upcoming];
  out.push(`BUSY WEEKS (${busyRows.length} current or coming)`);
  if (!busyRows.length) out.push("- Nobody marked busy. Exams and travel go in Club -> Busy weeks so tasks stop landing mid-exam.");
  busyRows.forEach((b) => out.push(`- ${b.member}: ${b.kind} ${b.from} to ${b.to}${b.note ? ` (${shortText(b.note, 80)})` : ""}`));
  out.push("");
  const mediaEvents = arrOf("events").filter((e) => mediaStarted(e))
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || ""))).slice(0, 8);
  out.push("EVENT PHOTOS AND CONSENT");
  if (!mediaEvents.length) out.push("- No photo collection tracked yet. On each event: who holds photos, collected or not, who asked not to be posted, consent checked, ready to post.");
  mediaEvents.forEach((e) => {
    const md = mediaData(e);
    out.push(`- ${e.name}${e.date ? ` (${e.date})` : ""}: ${md.collected}/${md.holders.length} photo sets collected${md.pending.length ? `, waiting on ${md.pending.join(", ")}` : ""} · consent ${md.consentOn ? "checked " + md.consentOn : "NOT checked"} · ${md.ready ? "ready to post" : "not ready to post"}`);
    if (md.doNotPost.length) out.push(`  Do not post (asked not to appear): ${md.doNotPost.join(", ")}. Keep this list inside the club.`);
  });
  out.push("");
  const equip = equipmentData();
  out.push(`EQUIPMENT (${equip.all.length} items, ${equip.out.length} out, ${equip.overdue.length} overdue)`);
  if (!equip.all.length) out.push("- No equipment register yet. Add items in Club -> Equipment: name, where kept, condition, who has it, due back.");
  equip.all.forEach((x) => out.push(`- ${x.name}${x.category ? ` [${x.category}]` : ""}${x.home ? ` · kept at ${x.home}` : ""} · condition ${x.condition || "Good"} · ${x.holder ? `WITH ${x.holder}${x.lentOn ? ` since ${x.lentOn}` : ""}, due back ${x.dueBack || "no date set"}${daysUntil(x.dueBack) !== null && daysUntil(x.dueBack) < 0 ? " (OVERDUE)" : ""}` : "available"}${x.note ? ` · ${shortText(x.note, 100)}` : ""}`));
  out.push("");
  const apps = applicantData();
  out.push(`RECRUITMENT (${apps.all.length} applicants)`);
  if (!apps.all.length) out.push("- No applicants tracked. Members -> Recruitment: Applied, Shortlisted, Interview, Selected, Joined, one owner per person.");
  else out.push(`- Pipeline: ${APPLICANT_STAGES.map((s) => `${s} ${apps.counts[s] || 0}`).join(" · ")}`);
  apps.all.filter((a) => a.stage !== "Joined" && a.stage !== "Not this time")
    .forEach((a) => out.push(`- ${a.name} [${a.stage}]${a.wing ? ` · wants ${a.wing}` : ""} · applied ${a.appliedOn || "?"}${a.interviewOn ? ` · interview ${a.interviewOn}` : ""}${a.owner ? ` · followed up by ${a.owner}` : " · NO OWNER"}`));
  out.push("");
  const claims = claimData();
  out.push(`REIMBURSEMENT CLAIMS (${claims.open.length} open)`);
  if (!claims.all.length) out.push("- No claims. Members who spend their own money log it in Club -> Reimbursement claims with the receipt.");
  claims.open.forEach((c) => out.push(`- [${c.status}] ${c.what} — ${c.who}, ${money(c.amount)}${c.spentOn ? `, spent ${c.spentOn}` : ""} · ${c.receipt || "receipt?"}${c.receiptNote ? ` (${shortText(c.receiptNote, 80)})` : ""}`));
  if (claims.open.length) out.push(`- Still to approve: ${money(claims.waitingAmount)} · approved, still to pay: ${money(claims.approvedAmount)}`);
  out.push("");
  const fb = feedbackData();
  out.push(`EVENT FEEDBACK (${fb.all.length} responses)`);
  if (!fb.groups.length) out.push("- None logged yet. Ask within a day of each event — replies collapse after 48 hours — and log responses in Events -> Event feedback.");
  fb.groups.forEach((g) => out.push(`- ${g.eventName}: ${g.count} response${g.count === 1 ? "" : "s"}${g.avg !== null ? `, average ${g.avg}/5` : ""}${g.came ? `, ${g.rate}% of ${g.came} checked in` : ""} · would attend again: ${g.again.Yes} yes, ${g.again.Maybe} maybe, ${g.again.No} no`));
  out.push("");
  const alum = alumniData();
  out.push(`ALUMNI AND MENTORS (${alum.all.length})`);
  if (!alum.all.length) out.push("- None yet. Add graduates in Members -> Alumni & mentors: what they do now, expertise, what they are open to. No phone numbers are stored.");
  alum.all.forEach((a) => out.push(`- ${a.name}${a.batch ? ` (${a.batch})` : ""}${a.nowDoing ? ` — ${a.nowDoing}` : ""}${a.expertise ? ` · expertise: ${a.expertise}` : ""}${a.openTo && a.openTo.length ? ` · open to: ${a.openTo.join(", ").toLowerCase()}` : ""}${a.contactNote ? ` · reach via ${a.contactNote}` : ""} · last contacted ${a.lastContacted || "never"}`));
  out.push("");
  const certs = certData();
  out.push(`CERTIFICATES (${certs.all.length}: ${certs.counts.Pending} pending, ${certs.counts.Printed} printed, ${certs.counts.Issued} issued)`);
  if (!certs.all.length) out.push("- None tracked yet. Club -> Certificates: names exactly as printed, spelling-checked, Pending -> Printed -> Issued.");
  certs.all.filter((c) => certStatus(c) !== "Issued")
    .forEach((c) => out.push(`- [${certStatus(c)}] ${c.name} — ${c.type}${c.eventName ? `, ${c.eventName}` : ""}${c.spellingChecked ? " · spelling checked" : " · SPELLING NOT CHECKED"}`));
  out.push("");
  const bookings = bookingData();
  out.push(`VENUE BOOKINGS (${bookings.all.length}: ${bookings.counts["To request"]} to request, ${bookings.counts.Requested} requested, ${bookings.counts.Approved} approved, ${bookings.counts.Rejected} rejected)`);
  if (!bookings.all.length) out.push("- None tracked yet. Events -> Venue bookings: room, date, who asks admin, follow-up date. Verbal requests get forgotten.");
  bookings.all.filter((b) => bookingStatus(b) !== "Rejected")
    .forEach((b) => out.push(`- [${bookingStatus(b)}] ${b.venue}${b.date ? ` · ${b.date}${b.time ? " " + b.time : ""}` : ""}${b.purpose || b.eventName ? ` · for ${b.purpose || b.eventName}` : ""}${b.requestedBy ? ` · ${b.requestedBy} asks` : " · NOBODY NAMED TO ASK"}${b.askTo ? ` · ask ${b.askTo}` : ""}${b.followUp && bookingStatus(b) !== "Approved" ? ` · follow up by ${b.followUp}` : ""}`));
  out.push("");
  const training = trainingData();
  out.push(`TRAINING SESSIONS (${training.planned.length} planned, ${training.done.length} done)`);
  if (!training.all.length) out.push("- None yet. Members -> Training sessions: members teach members (design, speaking, spreadsheets), with sign-ups and materials.");
  training.planned.forEach((t) => out.push(`- [Planned] ${t.topic}${t.date ? ` · ${t.date}${t.time ? " " + t.time : ""}` : ""} · trainer ${t.trainer || "NONE YET"} · ${trainingAttendees(t).length} signed up${t.seats ? ` of ${t.seats} seats` : ""}${t.materials ? ` · materials: ${shortText(t.materials, 120)}` : ""}`));
  training.done.slice(0, 5).forEach((t) => out.push(`- [Done] ${t.topic}${t.trainer ? ` with ${t.trainer}` : ""} · ${trainingAttendees(t).length} attended`));
  out.push("");
  const speakers = speakerData();
  out.push(`GUEST SPEAKERS (${speakers.open.length} open, ${speakers.counts.Thanked} thanked)`);
  if (!speakers.all.length) out.push("- None tracked yet. Events -> Guest speakers: who invites, follow-up date, confirmed, thanked. Invitations buried in chat get forgotten.");
  speakers.open.forEach((s) => out.push(`- [${speakerStatus(s)}] ${s.name}${s.org ? ` (${s.org})` : ""}${s.topic ? ` · ${s.topic}` : ""}${s.eventName ? ` · for ${s.eventName}` : ""}${s.date ? ` · ${s.date}${s.time ? " " + s.time : ""}` : ""}${s.owner ? ` · ${s.owner} invites` : " · NOBODY NAMED TO INVITE"}${s.contactNote ? ` · reach via ${s.contactNote}` : ""}${s.followUp && speakerStatus(s) !== "Confirmed" ? ` · follow up by ${s.followUp}` : ""} · materials ${speakerMaterials(s).done}/4${speakerMaterials(s).missing.length ? " (missing: " + speakerMaterials(s).missing.map((x) => x.label.toLowerCase()).join(", ") + ")" : " complete"}`));
  speakers.all.filter((s) => speakerStatus(s) === "Thanked").slice(0, 5)
    .forEach((s) => out.push(`- [Thanked] ${s.name}${s.topic ? ` · ${s.topic}` : ""}${s.thankedOn ? ` · thanked ${s.thankedOn}` : ""}`));
  out.push("");
  const dayLists = dayChecklistData();
  out.push(`EVENT-DAY CHECKLISTS (${dayLists.all.length})`);
  if (!dayLists.all.length) out.push("- None yet. Events -> Event-day checklist: room, projector, mic, slides backup, ticked off before doors open.");
  dayLists.all.forEach((c) => {
    out.push(`- ${c.eventName}${c.date ? ` (${c.date})` : ""}: ${c.done} of ${c.items.length} done${c.owner ? ` · owner ${c.owner}` : " · NO OWNER"}`);
    const left = c.items.filter((i) => !i.done).map((i) => i.label);
    if (left.length) out.push(`  Still unchecked: ${left.join("; ")}`);
  });
  out.push("");
  const skills = skillData();
  out.push(`SKILL DIRECTORY (${skills.withSkills.length} of ${skills.rows.length} members listed)`);
  if (!skills.withSkills.length) out.push("- No skills listed yet. Members -> Skill directory: who can design, host, write, do spreadsheets.");
  skills.allSkills.forEach((s) => {
    const names = skills.withSkills.filter((r) =>
      r.skills.some((x) => x.toLowerCase() === s.label.toLowerCase())).map((r) => r.m.name);
    out.push(`- ${s.label}: ${names.join(", ")}`);
  });
  if (skills.without.length && skills.withSkills.length)
    out.push(`- Still unlisted: ${skills.without.map((r) => r.m.name).join(", ")}. Ask them what they can help with.`);
  out.push("");
  const term = termData();
  out.push(`TERM PLANNER (${term.done.length} of ${term.all.length} milestones done)`);
  if (!term.all.length) out.push("- No term plan yet. Club -> Term planner: recruitment, orientation, flagship event, AGM, handover, each with a date and owner.");
  term.all.forEach((m) => out.push(`- [${m.status}] ${m.title}${m.term ? ` (${m.term})` : ""}${m.date ? ` · target ${m.date}` : " · NO DATE SET"} · owner ${m.owner || "NONE — name one"}${m.notes ? ` · ${shortText(m.notes, 120)}` : ""}`));
  out.push("");
  const help = helpData();
  out.push(`HELP REQUESTS (${help.open.length} open, ${help.done.length} done)`);
  if (!help.all.length) out.push("- None posted. Members -> Help requests: skill needed, brief, deadline, volunteers.");
  help.open.forEach((h) => out.push(`- [${h.status}] ${h.title}${h.skill ? ` · skill: ${h.skill}` : ""} · asked by ${h.requester || "a member"}${h.deadline ? ` · needed by ${h.deadline}` : ""} · helping: ${h.volunteers.join(", ") || "NOBODY YET"}`));
  out.push("");
  const quietPeriods = quietPeriodData();
  out.push(`EXAM-WEEK QUIET PERIODS (${quietPeriods.active.length} active, ${quietPeriods.upcoming.length} coming)`);
  if (!quietPeriods.all.length) out.push("- None planned. Club -> Exam-week quiet mode: plan exam pauses with a cover lead and a slow-reply notice, so silence is explained, not guessed at.");
  quietPeriods.all.filter((q) => q.state !== "Past").forEach((q) =>
    out.push(`- [${q.state}] ${q.title || "Quiet period"} ${q.from} to ${q.to}, back ${q.resume} · cover: ${q.cover || "NONE — name one"} · notice ${q.noticeSentOn ? "sent " + q.noticeSentOn : "NOT sent"} · ${q.tasksIn.length} open tasks and ${q.eventsIn.length} events fall inside`));
  out.push("");
  const proof = proofData();
  out.push(`SPONSOR PROOF PACK (${proof.counts.Delivered} delivered, ${proof.open.length} open, ${proof.counts.Missed} missed)`);
  if (!proof.all.length) out.push("- No sponsor promises tracked as proof rows yet. PR -> Sponsor proof pack: one row per promise with owner, due date and evidence, then an honest recap.");
  proof.all.forEach((p) =>
    out.push(`- [${p.status}] ${p.org}: ${p.promise}${p.event ? ` (${p.event})` : ""}${p.due ? ` · due ${p.due}` : ""} · owner ${p.owner || "NONE"}${p.evidence ? ` · proof: ${shortText(p.evidence, 160)}` : " · NO PROOF YET"}${p.makeGood ? ` · make-good: ${shortText(p.makeGood, 160)}` : ""}`));
  out.push("");
  const runSheets = runSheetData();
  out.push(`RUN OF SHOW (${runSheets.all.length})`);
  if (!runSheets.all.length) out.push("- None yet. Events -> Run of show: per-event-type minute-by-minute plan, one owner per row, cue, materials and fallback.");
  runSheets.all.forEach((s) => {
    out.push(`- ${s.eventName}${s.type ? ` (${s.type})` : ""}${s.date ? ` · ${s.date}` : ""}: ${s.done} of ${s.rows.length} confirmed${s.blocked ? `, ${s.blocked} BLOCKED` : ""} · show caller ${s.owner || "NONE — name one"}`);
    s.rows.filter((r) => r.status === "Blocked" || !String(r.owner || "").trim())
      .forEach((r) => out.push(`  ${r.time || "--:--"} ${r.action} [${r.status || "Pending"}]${r.owner ? " — " + r.owner : " — OWNER TO NAME"}${r.fallback ? ` · fallback: ${r.fallback}` : ""}`));
  });
  out.push("");
  out.push("COMING UP");
  if (!events.length && !opps.length) out.push("- Nothing scheduled.");
  events.forEach((e) => {
    out.push(`- Event: ${e.name} · ${e.date}`);
    const sd = shiftData(e);
    sd.shifts.forEach((s) => out.push(`  Shift: ${s.role}${s.start ? ` ${s.start}${s.end ? `–${s.end}` : ""}` : ""} — ${(s.people || []).join(", ") || "nobody yet"} (${(s.people || []).length}/${s.needed || 1})`));
  });
  opps.forEach((o) => out.push(`- Deadline: ${o.title}${o.org ? ` (${o.org})` : ""} · closes ${o.deadline}${o.link ? ` ${o.link}` : ""}`));
  out.push("", "ACCOUNTS AND ASSETS CHECKLIST",
    "Tick each one off together, outgoing and incoming leads side by side.",
    "Prompts only — never write a password, PIN or recovery code here.",
    "[ ] Social accounts (Facebook page/group, Instagram, LinkedIn, YouTube, TikTok) — add new admins, remove old ones",
    "[ ] Club email inbox — hand over, update recovery email and phone",
    "[ ] Drive / cloud files — transfer ownership of folders, not just share links",
    "[ ] Website and domain — registrar login, renewal date, who pays",
    "[ ] Bank account — signatories changed at the bank, latest statement filed",
    "[ ] Mobile money / payment accounts — balance confirmed together",
    "[ ] Cash box and receipts — counted together, amount written in Budget",
    "[ ] Keys — office, cupboard, notice board, storage",
    "[ ] Equipment — camera, tripod, projector, banners, stamps, printer; note condition",
    "[ ] Passwords — changed after handover, two-factor authentication on, stored in a password manager",
    "[ ] Contacts that matter — venue, printers, sponsors, faculty adviser, media",
    "[ ] Promises still open — anything promised to a sponsor, guest or member not yet delivered",
    "", "Good luck to the next team.");
  return out.join("\n");
}
$("#copyNudgeBtn")?.addEventListener("click", async (e) => {
  await copyText(nudgeText(), e.currentTarget);
  showToast("Nudge copied. Paste in WhatsApp or Messenger");
});
$("#copyHandoverBtn")?.addEventListener("click", async (e) => {
  await copyText(handoverText(), e.currentTarget);
  showToast("Handover pack copied");
});
$("#downloadHandoverBtn")?.addEventListener("click", () => {
  downloadText(handoverText(), "campus-klub-handover.txt");
  showToast("Handover pack downloaded");
});

/* ---------- v3.5 load check, role cards, meeting carry-forward ----------
   Research: club burnout comes from the same small group carrying many
   portfolios, unclear roles, knowledge held by one person and no
   debriefs (Lifesaving Australia club burnout guide; Team Game Finder
   volunteer guide). Prevention: one-page role cards with a definition
   of done, a visible load check, and two-deep backups for key roles.
   Meeting actions die when vague: verb + one owner + due date +
   definition of done, read back at the end, reviewed first at the next
   meeting, open items carried forward (Attunefy, Anto, Coplain).
   Names only in every copy-out; phone numbers never enter these texts. */
const KEY_ROLES = ["President / Lead", "Vice President", "Secretary", "Treasurer", "Team Lead"];
function loadData() {
  const open = arrOf("tasks").filter((t) => !t.done);
  const counts = new Map();
  open.forEach((t) => { const o = taskOwner(t); if (o) counts.set(o, (counts.get(o) || 0) + 1); });
  const carriers = [...counts.entries()].map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
  const sorted = carriers.map((c) => c.count).sort((a, b) => a - b);
  const median = sorted.length ? sorted[Math.floor((sorted.length - 1) / 2)] : 0;
  carriers.forEach((c) => { c.overloaded = c.count >= 5 || (c.count >= 3 && median > 0 && c.count >= 2 * median); });
  const unassigned = open.filter((t) => !taskOwner(t))
    .sort((a, b) => String(a.due || "9999").localeCompare(String(b.due || "9999")));
  const memberLoad = arrOf("members").filter((m) => m.name)
    .map((m) => ({ name: m.name, count: counts.get(m.name) || 0, busy: busyFor(m.name) }))
    .sort((a, b) => a.count - b.count || a.name.localeCompare(b.name));
  /* Never suggest handing work to someone in a marked busy period
     (exams, travel) while anyone else is free. */
  const least = memberLoad.find((m) => !m.busy) || memberLoad[0] || null;
  return { open, carriers, median, unassigned, memberLoad,
    least, busyNow: memberLoad.filter((m) => m.busy),
    overloaded: carriers.filter((c) => c.overloaded) };
}
function roleCardData() {
  const cards = arrOf("roleCards");
  const noBackup = cards.filter((c) => KEY_ROLES.includes(c.role) && !String(c.backup || "").trim());
  const memberKeyRoles = [...new Set(arrOf("members").map((m) => m.role).filter((r) => KEY_ROLES.includes(r)))];
  const missing = memberKeyRoles.filter((r) => !cards.some((c) => c.role === r));
  return { cards, noBackup, missing };
}
function loadSuggestionText() {
  const l = loadData(), r = roleCardData();
  const club = profile && profile.club ? profile.club : "our club";
  const lines = [`Load check from ${club}:`, ""];
  if (l.overloaded.length) {
    lines.push("Carrying a lot — please share one task:");
    l.overloaded.forEach((c) => lines.push(`- ${c.name}: ${c.count} open tasks (typical load ${l.median})`));
    lines.push("");
  }
  if (l.unassigned.length) lines.push(`${l.unassigned.length} open task${l.unassigned.length === 1 ? "" : "s"} still need an owner.`, "");
  if (l.least && (l.overloaded.length || l.unassigned.length))
    lines.push(`Lightest load right now: ${l.least.name} (${l.least.count} open)${l.least.busy ? " — note: marked busy, ask gently" : ""}. Good first ask.`, "");
  if (l.busyNow && l.busyNow.length)
    lines.push(`In a busy period right now (please do not add work): ${l.busyNow.map((m) => `${m.name} (${m.busy.kind} until ${m.busy.to})`).join(", ")}.`, "");
  if (r.noBackup.length) {
    lines.push("Key roles still need a named backup:");
    r.noBackup.forEach((c) => lines.push(`- ${c.role} (${c.holder || "holder?"})`));
    lines.push("");
  }
  if (!l.overloaded.length && !l.unassigned.length && !r.noBackup.length)
    lines.push("Load looks balanced and key roles have backups. Thank you, everyone.", "");
  lines.push("Full list is in Campus Klub → Club → Load check.");
  return lines.join("\n");
}
function renderLoad() {
  const box = $("#loadList"); if (!box) return;
  const l = loadData(), r = roleCardData();
  const sum = $("#loadSummary");
  if (sum) sum.textContent = l.overloaded.length ? `${l.overloaded.length} carrying a lot`
    : l.unassigned.length ? `${l.unassigned.length} unassigned` : "Balanced";
  const max = Math.max(1, ...l.carriers.map((c) => c.count));
  const rows = l.carriers.map((c) => `<div class="load-row">
      <span class="load-name"><strong>${esc(c.name)}</strong>${c.overloaded ? ' <span class="badge warn">Carrying a lot</span>' : ""}${(() => { const b = busyFor(c.name); return b ? ` <span class="badge warn">${esc(b.kind)} until ${esc(b.to)}</span>` : ""; })()}</span>
      <span class="progress-line load-bar ${c.overloaded ? "hot" : ""}" role="img" aria-label="${c.count} open tasks"><i style="width:${Math.round(c.count / max * 100)}%"></i></span>
      <span class="load-count">${c.count}</span>
      ${c.overloaded && l.least && l.least.name !== c.name
        ? `<button class="btn small-btn" type="button" data-load-move="${esc(c.name)}">Move one to ${esc(l.least.name)} (${l.least.count})</button>` : ""}
    </div>`);
  if (l.unassigned.length) rows.push(`<div class="load-row">
      <span class="load-name"><strong>Unassigned</strong> <span class="badge warn">Needs owner</span></span>
      <span class="progress-line load-bar hot" role="img" aria-label="${l.unassigned.length} unassigned tasks"><i style="width:${Math.round(l.unassigned.length / Math.max(max, l.unassigned.length) * 100)}%"></i></span>
      <span class="load-count">${l.unassigned.length}</span>
      ${l.least ? `<button class="btn small-btn" type="button" data-load-assign="1">Give one to ${esc(l.least.name)} (${l.least.count})</button>` : ""}
    </div>`);
  const notes = [];
  if (!l.open.length) notes.push("No open tasks. Load is clear.");
  else if (!l.overloaded.length) notes.push(`Typical load is ${l.median} open task${l.median === 1 ? "" : "s"}. Nobody is carrying far more than others.`);
  if (l.open.length && !arrOf("members").length) notes.push("Add members to get a lightest-load suggestion for reassigning.");
  if (r.noBackup.length) notes.push(`No backup named: ${r.noBackup.map((c) => c.role).join(", ")}. Fix in Members → Role cards.`);
  if (r.missing.length) notes.push(`No role card yet: ${r.missing.join(", ")}.`);
  if (l.busyNow && l.busyNow.length) notes.push(`Busy right now, so not suggested for new work: ${l.busyNow.map((m) => `${m.name} (${m.busy.kind} until ${m.busy.to})`).join(", ")}.`);
  box.innerHTML = (rows.length ? `<div class="load-list">${rows.join("")}</div>` : "")
    + notes.map((n) => `<p class="muted small load-note">${esc(n)}</p>`).join("");
}
$("#copyLoadBtn")?.addEventListener("click", async (e) => {
  if (navigator.share) { try { await navigator.share({ text: loadSuggestionText() }); return; } catch (err) {} }
  await copyText(loadSuggestionText(), e.currentTarget);
  showToast("Suggestion copied. Paste in WhatsApp or Messenger");
});
document.addEventListener("click", (e) => {
  const move = e.target.closest("[data-load-move]");
  const assign = e.target.closest("[data-load-assign]");
  if (!move && !assign) return;
  const l = loadData();
  if (!l.least) { showToast("Add members first"); return; }
  let task = null;
  if (move) {
    /* Move their least urgent open task: latest due date first. */
    task = l.open.filter((t) => taskOwner(t) === move.dataset.loadMove)
      .sort((a, b) => String(b.due || "9999").localeCompare(String(a.due || "9999")))[0];
  } else task = l.unassigned[0];
  if (!task) return;
  task.owner = l.least.name;
  save("tasks", store.tasks);
  logActivity(`Task moved to ${l.least.name}: ${task.title}`, "events", false);
  renderAll();
  showToast(`"${shortText(task.title, 40)}" now with ${l.least.name}`);
});
let editingRoleCard = "";
function renderRoleCards() {
  const box = $("#roleCardList"); if (!box) return;
  if (!Array.isArray(store.roleCards)) store.roleCards = [];
  const names = [...new Set(arrOf("members").map((m) => m.name).filter(Boolean))];
  const nameList = $("#memberNames");
  if (nameList) nameList.innerHTML = names.map((n) => `<option value="${esc(n)}">`).join("");
  const roles = [...new Set([...KEY_ROLES, ...arrOf("members").map((m) => m.role), ...store.roleCards.map((c) => c.role)].filter(Boolean))];
  const roleList = $("#roleNames");
  if (roleList) roleList.innerHTML = roles.map((r) => `<option value="${esc(r)}">`).join("");
  const r = roleCardData();
  const hint = $("#roleCardHint");
  if (hint) {
    const bits = [];
    if (r.missing.length) bits.push(`No card yet for: ${r.missing.join(", ")}.`);
    if (r.noBackup.length) bits.push(`No backup named: ${r.noBackup.map((c) => c.role).join(", ")}.`);
    hint.textContent = bits.join(" ") || (r.cards.length ? "Every key role here has a card and a backup." : "");
  }
  const rank = (role) => { const i = KEY_ROLES.indexOf(role); return i < 0 ? 9 : i; };
  box.innerHTML = r.cards.length ? [...r.cards]
    .sort((a, b) => rank(a.role) - rank(b.role) || String(a.role).localeCompare(String(b.role)))
    .map((c) => `<article class="item"><div class="row card-title">${cardIcon("meetings")}<h3>${esc(c.role)}</h3>
      <button class="delete" type="button" data-del="roleCards:${c.id}">Delete</button></div>
      <p><span class="badge">${esc(c.holder || "Holder?")}</span>${c.backup
        ? `<span class="badge good">Backup: ${esc(c.backup)}</span>`
        : `<span class="badge ${KEY_ROLES.includes(c.role) ? "warn" : ""}">No backup yet</span>`}${c.hours ? `<span class="badge">About ${esc(c.hours)} hrs/week</span>` : ""}</p>
      ${c.responsibilities ? `<p>${esc(c.responsibilities)}</p>` : ""}
      ${c.doneMeans ? `<p class="muted">Done means: ${esc(c.doneMeans)}</p>` : ""}
      <p><button class="btn small-btn" type="button" data-role-edit="${c.id}">Edit card</button></p></article>`).join("")
    : emptyState("No role cards yet", " Add one above for each key role, with a named backup.");
}
function resetRoleCardForm() {
  editingRoleCard = "";
  $("#roleCardForm")?.reset();
  const btn = $("#roleCardSubmit"); if (btn) btn.textContent = "Save role card";
  const cancel = $("#roleCardCancel"); if (cancel) cancel.hidden = true;
}
$("#roleCardForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!Array.isArray(store.roleCards)) store.roleCards = [];
  const f = new FormData(e.target);
  const card = { role: String(f.get("role") || "").trim(), holder: String(f.get("holder") || "").trim(),
    responsibilities: String(f.get("responsibilities") || "").trim(), hours: String(f.get("hours") || "").trim(),
    doneMeans: String(f.get("doneMeans") || "").trim(), backup: String(f.get("backup") || "").trim() };
  if (!card.role) return;
  const existing = store.roleCards.find((c) => c.id === editingRoleCard);
  if (existing) Object.assign(existing, card);
  else store.roleCards.unshift({ id: uid(), ...card });
  save("roleCards", store.roleCards);
  logActivity(`Role card saved: ${card.role}`, "members", false);
  resetRoleCardForm();
  renderAll();
  showToast(existing ? "Role card updated" : "Role card saved");
});
$("#roleCardCancel")?.addEventListener("click", resetRoleCardForm);
document.addEventListener("click", (e) => {
  const edit = e.target.closest("[data-role-edit]");
  if (!edit) return;
  const card = arrOf("roleCards").find((c) => c.id === edit.dataset.roleEdit);
  const form = $("#roleCardForm");
  if (!card || !form) return;
  editingRoleCard = card.id;
  ["role", "holder", "responsibilities", "hours", "doneMeans", "backup"]
    .forEach((k) => { if (form.elements[k]) form.elements[k].value = card[k] || ""; });
  const btn = $("#roleCardSubmit"); if (btn) btn.textContent = "Save changes";
  const cancel = $("#roleCardCancel"); if (cancel) cancel.hidden = false;
  form.scrollIntoView({ behavior: "smooth", block: "center" });
  form.elements.role?.focus({ preventScroll: true });
});
function carryData() {
  const open = arrOf("tasks").filter((t) => !t.done);
  const byDue = (a, b) => String(a.due || "9999").localeCompare(String(b.due || "9999"));
  const overdue = open.filter((t) => { const d = daysUntil(t.due); return d !== null && d < 0; }).sort(byDue);
  const dueSoon = open.filter((t) => { const d = daysUntil(t.due); return d !== null && d >= 0 && d <= 7; }).sort(byDue);
  return { open, overdue, dueSoon, items: [...overdue, ...dueSoon] };
}
function renderCarryForward() {
  const box = $("#carryList"); if (!box) return;
  const c = carryData();
  const sum = $("#carrySummary");
  if (sum) sum.textContent = c.items.length ? `${c.items.length} to review first` : "Nothing carried";
  if (!c.items.length) {
    box.innerHTML = emptyState("Nothing carried forward",
      c.open.length ? ` ${c.open.length} open task${c.open.length === 1 ? "" : "s"}, none overdue or due this week.`
        : " No open tasks. Actions from the next meeting will appear here until done.");
    return;
  }
  box.innerHTML = c.items.slice(0, 8).map((t) => {
    const d = daysUntil(t.due);
    const badge = d < 0 ? `${-d}d late` : d === 0 ? "Due today" : `Due in ${d}d`;
    return `<div class="follow-row carry-row"><span><strong>${esc(t.title)}</strong>
      <small>${esc(taskOwner(t) || "No owner yet")} · due ${esc(t.due)}</small></span>
      <span class="badge warn">${badge}</span>
      <button class="btn small-btn" type="button" data-done="${t.id}">Mark done</button></div>`;
  }).join("") + (c.items.length > 8 ? `<p class="muted small">+${c.items.length - 8} more in Events → Tasks.</p>` : "");
}
function readbackText(meeting) {
  const club = profile && profile.club ? profile.club : "Our club";
  const lines = [`${club} — meeting readback`,
    meeting ? `${meeting.title}${meeting.date ? " · " + meeting.date : ""}` : todayISO(), "", "Decisions:"];
  const decs = arrOf("decisions");
  const sameDay = meeting && meeting.date ? decs.filter((d) => d.date === meeting.date) : [];
  const showDec = sameDay.length ? sameDay : decs.slice(0, 3);
  lines.push(...(showDec.length ? showDec.map((d) => `- ${d.title}`) : ["- None recorded."]));
  lines.push("", "Actions — who does what, by when:");
  const actionLines = meeting ? String(meeting.actions || "").split("\n").map((s) => s.trim()).filter(Boolean) : [];
  if (actionLines.length) {
    actionLines.forEach((line) => {
      const p = line.split("—").map((x) => x.trim());
      lines.push(`- ${p[0]} — ${p[1] || "owner?"} — ${p[2] || "date?"}`);
    });
  } else {
    const c = carryData();
    const items = (c.items.length ? c.items : [...c.open]
      .sort((a, b) => String(a.due || "9999").localeCompare(String(b.due || "9999")))).slice(0, 8);
    lines.push(...(items.length
      ? items.map((t) => `- ${t.title} — ${taskOwner(t) || "owner?"} — ${t.due || "date?"}`)
      : ["- No open actions."]));
  }
  lines.push("", "Anything above not done is carried forward and reviewed first at the next meeting.",
    "Full details in Campus Klub → Meetings.");
  return lines.join("\n");
}
async function shareReadback(meeting, btn) {
  const text = readbackText(meeting);
  if (navigator.share) { try { await navigator.share({ text }); return; } catch (err) {} }
  await copyText(text, btn);
  showToast("Readback copied. Paste in WhatsApp or Messenger");
}
$("#copyReadbackBtn")?.addEventListener("click", (e) => shareReadback(null, e.currentTarget));

/* ---------- v3.6 welcome tracker, quiet members, expected turnout ----------
   Research: new-member retention is decided early -- the first 72
   hours and first 90 days. What works: a welcome within a day, a
   named buddy who greets them at the second event, a tiny first
   task within the first month, and an invite to the next event
   within 7 days (whos-in.app club retention + first-time attendees
   guides; somiti.net member onboarding; thanaelfontaine.eu student
   community retention). Members who skip 3+ events in a row, or go
   quiet for about 30 days, need a personal check-in before they
   silently leave. Events: about 27% of advance sign-ups do not
   come, and day-before sign-ups are the most reliable (86%)
   (Helptivo QR check-in data, 169 sign-ups across 8 events). Fixes:
   plan food and seats for the expected headcount, not the list;
   one clear day-before reminder with an easy cancel line; a kind
   private follow-up, never a public call-out (helptivo.com
   reduce-no-shows; realevents.co RSVP guide). RSVP here is counts
   only (no names, no capacity), so there is no waitlist -- expected
   turnout is the honest version of the same planning help.
   All new fields live on member/event records, so they sync,
   export and import like all other club data. Names only in every
   copy-out; phone numbers never enter these texts. */
function daysSince(dateStr) {
  const d = daysUntil(dateStr);
  return d === null ? null : -d;
}
function isNewMember(m) {
  const age = m && m.joined ? daysSince(m.joined) : null;
  return age !== null && age >= 0 && age <= 90;
}
function memberAttendedEvent(m) {
  return arrOf("events").some((e) => (e.attendance || []).includes(m.id));
}
function welcomeSteps(m) {
  return [
    { key: "welcomeSent", label: "Welcome sent", done: !!m.welcomeSent, due: 1, hint: "within 1 day" },
    { key: "buddy", label: m.buddy ? `Buddy: ${m.buddy}` : "Buddy named", done: !!String(m.buddy || "").trim(), due: 3, hint: "in first 3 days" },
    { key: "firstTask", label: "First small task", done: !!m.firstTask, due: 14, hint: "within 2 weeks" },
    { key: "firstEvent", label: "First event attended", done: memberAttendedEvent(m), due: 30, hint: "within first month", auto: true }
  ];
}
function welcomeData() {
  const rows = arrOf("members").filter((m) => m.joined).map((m) => {
    const age = daysSince(m.joined);
    const steps = welcomeSteps(m);
    const overdue = steps.filter((st) => !st.done && age !== null && age >= st.due);
    const doneCount = steps.filter((st) => st.done).length;
    return { m, age, steps, overdue, doneCount, complete: doneCount === steps.length };
  }).filter((r) => !r.complete || (r.age !== null && r.age <= 90))
    .sort((a, b) => (b.overdue.length - a.overdue.length) ||
      String(a.m.joined).localeCompare(String(b.m.joined)));
  return { rows, overdueRows: rows.filter((r) => r.overdue.length),
    active: rows.filter((r) => !r.complete) };
}
function nextEvent() {
  return arrOf("events").filter((e) => { const d = daysUntil(e.date); return d !== null && d >= 0; })
    .sort((a, b) => a.date.localeCompare(b.date))[0] || null;
}
function eventWhen(e) {
  return [e.date, e.time, e.venue].filter(Boolean).join(" · ");
}
function welcomeText(m) {
  const club = profile && profile.club ? profile.club : "our club";
  const first = String(m.name || "").trim().split(/\s+/)[0] || "there";
  const next = nextEvent();
  const lines = [`Hi ${first}, welcome to ${club}!`, "",
    `You are in ${m.wing || "the club"}${m.role && m.role !== "Member" ? ` as ${m.role}` : ""}. We are glad you joined.`];
  if (m.buddy) lines.push(`${m.buddy} is your buddy — say hi to them first, and ask them anything.`);
  else lines.push("Ask any of us anything — no question is too small in your first weeks.");
  if (next) lines.push("", `Next up: ${next.name}${eventWhen(next) ? ` (${eventWhen(next)})` : ""}. Come along — we will look out for you.`);
  lines.push("", "Your first small task will come soon, so you can try real club work early.",
    "", "See you at the next event!");
  return lines.join("\n");
}
function renderWelcome() {
  const box = $("#welcomeList"); if (!box) return;
  const w = welcomeData();
  const sum = $("#welcomeSummary");
  if (sum) sum.textContent = w.overdueRows.length ? `${w.overdueRows.length} step${w.overdueRows.length === 1 ? "" : "s"} late`
    : w.active.length ? `${w.active.length} settling in` : "All settled";
  if (!w.rows.length) {
    box.innerHTML = emptyState("No new members being tracked",
      " Add a member with the welcome tracker ticked, or tap Mark as new member on an existing member.");
    return;
  }
  box.innerHTML = w.rows.map((r) => `<article class="item">
    <div class="row"><h3>${esc(r.m.name)}</h3>
      ${r.complete ? '<span class="badge good">Settled in</span>'
        : r.overdue.length ? `<span class="badge warn">${r.overdue.length} step${r.overdue.length === 1 ? "" : "s"} late</span>`
        : `<span class="badge">${r.doneCount} of 4 done</span>`}</div>
    <p class="muted small">Joined ${esc(r.m.joined)}${r.age !== null ? ` · ${r.age} day${r.age === 1 ? "" : "s"} ago` : ""}${r.m.wing ? ` · ${esc(r.m.wing)}` : ""}</p>
    <div class="welcome-steps">${r.steps.map((st) => st.auto
      ? `<span class="chip step-chip ${st.done ? "done" : ""}" title="${esc(st.hint)}">${st.done ? "✓ " : ""}${esc(st.label)}</span>`
      : `<button type="button" class="chip step-chip ${st.done ? "done" : ""}" data-welcome-step="${r.m.id}:${st.key}" aria-pressed="${st.done}" title="${esc(st.hint)}">${st.done ? "✓ " : ""}${esc(st.label)}</button>`).join("")}</div>
    ${r.m.buddy ? "" : `<div class="buddy-row"><input id="buddy-${esc(r.m.id)}" list="memberNames" placeholder="Buddy name — who greets them?" aria-label="Buddy for ${esc(r.m.name)}">
      <button class="btn small-btn" type="button" data-buddy-set="${r.m.id}">Name buddy</button></div>`}
    <div class="button-row">
      <button class="btn small-btn" type="button" data-welcome-copy="${r.m.id}">Copy welcome</button>
      ${r.m.buddy ? `<button class="btn small-btn" type="button" data-buddy-clear="${r.m.id}">Change buddy</button>` : ""}
    </div></article>`).join("");
}
function quietData() {
  /* Only past events with attendance actually ticked count -- an
     empty attendance list usually means nobody recorded it, not
     that nobody came. New members are the welcome tracker's job. */
  const recorded = arrOf("events")
    .filter((e) => { const d = daysUntil(e.date); return d !== null && d < 0 && (e.attendance || []).length; })
    .sort((a, b) => b.date.localeCompare(a.date));
  const rows = [];
  if (recorded.length < 2) return { rows, recorded };
  for (const m of arrOf("members")) {
    const age = m.joined ? daysSince(m.joined) : null;
    if (age !== null && age < 30) continue;
    if (busyFor(m.name)) continue; /* exams/away: they told us, no check-in nudge */
    let streak = 0;
    for (const e of recorded) {
      if ((e.attendance || []).includes(m.id)) break;
      streak++;
    }
    const last = recorded.find((e) => (e.attendance || []).includes(m.id));
    const sinceLast = last ? daysSince(last.date) : null;
    const checkedAge = m.quietCheckedOn ? daysSince(m.quietCheckedOn) : null;
    if (checkedAge !== null && checkedAge < 14) continue;
    if (!(streak >= 3 || (sinceLast !== null && sinceLast >= 30 && streak >= 1))) continue;
    rows.push({ m, streak, lastDate: last ? last.date : "", sinceLast });
  }
  rows.sort((a, b) => (b.streak - a.streak) || String(a.m.name).localeCompare(String(b.m.name)));
  return { rows, recorded };
}
function quietText(r) {
  const club = profile && profile.club ? profile.club : "the club";
  const first = String(r.m.name || "").trim().split(/\s+/)[0] || "there";
  const next = nextEvent();
  const lines = [`Hi ${first}, just checking in from ${club}.`, "",
    "We have missed you at the last few events and wanted to see how you are doing. No pressure at all — studies and life come first."];
  if (next) lines.push("", `If you would like to come back, the next one is ${next.name}${eventWhen(next) ? ` (${eventWhen(next)})` : ""}. We would love to see you there.`);
  lines.push("", "And if something about the club is not working for you, tell me honestly — we would rather fix it than lose you.");
  return lines.join("\n");
}
function renderQuiet() {
  const box = $("#quietList"); if (!box) return;
  const q = quietData();
  const sum = $("#quietSummary");
  if (sum) sum.textContent = q.rows.length ? `${q.rows.length} to check on` : "Nobody quiet";
  if (!q.rows.length) {
    box.innerHTML = emptyState("Nobody has gone quiet",
      q.recorded.length < 2
        ? " Tick attendance on past events and this will spot members who stop coming."
        : " Everyone has come to a recent event, or was checked on in the last 2 weeks.");
    return;
  }
  box.innerHTML = `<div class="follow-list">${q.rows.map((r) => `<div class="follow-row quiet-row">
    <span><strong>${esc(r.m.name)}</strong>
    <small>${r.lastDate ? `Last came ${esc(r.lastDate)} (${r.sinceLast}d ago)` : "No event attended yet"} · missed last ${r.streak} event${r.streak === 1 ? "" : "s"}${r.m.wing ? ` · ${esc(r.m.wing)}` : ""}</small></span>
    <span class="button-row">
      <button class="btn small-btn" type="button" data-quiet-copy="${r.m.id}">Copy check-in</button>
      <button class="btn small-btn" type="button" data-quiet-done="${r.m.id}">Checked on them</button>
    </span></div>`).join("")}</div>`;
}
function showUpRate() {
  let going = 0, came = 0, events = 0;
  for (const e of arrOf("events")) {
    const d = daysUntil(e.date), g = Number((e.rsvp || {}).going || 0), c = (e.attendance || []).length;
    if (d !== null && d < 0 && g > 0 && c > 0) { going += g; came += c; events++; }
  }
  /* Own rate only with enough history to mean something; capped so
     one odd event cannot wreck the plan. Otherwise the researched
     planning estimate: about 73% of sign-ups come. */
  if (going >= 10 && came >= 5)
    return { rate: Math.min(1, Math.max(0.3, came / going)), own: true, going, came, events };
  return { rate: 0.73, own: false, going, came, events };
}
function expectedTurnout(e) {
  const going = Number((e.rsvp || {}).going || 0);
  const maybe = Number((e.rsvp || {}).maybe || 0);
  const r = showUpRate();
  return { n: Math.round((going + maybe / 2) * r.rate), going, maybe, ...r };
}
function eventReminderText(e) {
  const club = profile && profile.club ? profile.club : "our club";
  const exp = expectedTurnout(e);
  const lines = [`Hi everyone, reminder from ${club}:`, "",
    `${e.name}${eventWhen(e) ? ` — ${eventWhen(e)}` : ""}.`];
  if (exp.going) lines.push(`${exp.going} signed up so far. We are planning food and seats for about ${exp.n}.`);
  lines.push("", "Still coming? Great — see you there.",
    "Can't make it anymore? No problem at all — just reply here so we can plan food and seats. No need to explain.",
    "", "Thank you!");
  return lines.join("\n");
}
async function shareOrCopy(text, btn, toastMsg) {
  if (navigator.share) { try { await navigator.share({ text }); return true; } catch (err) { /* fall through to copy */ } }
  await copyText(text, btn);
  showToast(toastMsg);
  return true;
}
document.addEventListener("click", async (e) => {
  const markNew = e.target.closest("[data-mark-new]");
  if (markNew) {
    const m = arrOf("members").find((x) => x.id === markNew.dataset.markNew);
    if (!m) return;
    m.joined = todayISO(); m.welcomeSent = m.welcomeSent || ""; m.buddy = m.buddy || "";
    m.firstTask = m.firstTask || "";
    save("members", store.members); renderAll();
    showToast(`${m.name} is in the welcome tracker below`);
    return;
  }
  const step = e.target.closest("[data-welcome-step]");
  if (step) {
    const [mid, key] = step.dataset.welcomeStep.split(":");
    const m = arrOf("members").find((x) => x.id === mid);
    if (!m || !["welcomeSent", "firstTask"].includes(key)) return;
    m[key] = m[key] ? "" : todayISO();
    save("members", store.members); renderAll();
    showToast(m[key] ? "Step done" : "Step reopened");
    return;
  }
  const buddySet = e.target.closest("[data-buddy-set]");
  if (buddySet) {
    const m = arrOf("members").find((x) => x.id === buddySet.dataset.buddySet);
    const input = document.getElementById("buddy-" + buddySet.dataset.buddySet);
    const name = input ? input.value.trim() : "";
    if (!m) return;
    if (!name) { showToast("Type the buddy's name first"); input?.focus(); return; }
    if (name.toLowerCase() === String(m.name).toLowerCase()) { showToast("Buddy should be someone else"); return; }
    m.buddy = name;
    save("members", store.members); renderAll();
    showToast(`${name} is ${m.name}'s buddy`);
    return;
  }
  const buddyClear = e.target.closest("[data-buddy-clear]");
  if (buddyClear) {
    const m = arrOf("members").find((x) => x.id === buddyClear.dataset.buddyClear);
    if (!m) return;
    m.buddy = "";
    save("members", store.members); renderAll();
    return;
  }
  const welcomeCopy = e.target.closest("[data-welcome-copy]");
  if (welcomeCopy) {
    const m = arrOf("members").find((x) => x.id === welcomeCopy.dataset.welcomeCopy);
    if (!m) return;
    await shareOrCopy(welcomeText(m), welcomeCopy, "Welcome copied. Paste it to them directly");
    if (!m.welcomeSent) { m.welcomeSent = todayISO(); save("members", store.members); renderAll(); }
    return;
  }
  const quietCopy = e.target.closest("[data-quiet-copy]");
  if (quietCopy) {
    const r = quietData().rows.find((x) => x.m.id === quietCopy.dataset.quietCopy);
    if (!r) return;
    await shareOrCopy(quietText(r), quietCopy, "Check-in copied. Send it to them personally");
    return;
  }
  const quietDone = e.target.closest("[data-quiet-done]");
  if (quietDone) {
    const m = arrOf("members").find((x) => x.id === quietDone.dataset.quietDone);
    if (!m) return;
    m.quietCheckedOn = todayISO();
    save("members", store.members); renderAll();
    showToast(`Checked on ${m.name}. Back in 2 weeks if still quiet`);
    return;
  }
  const remind = e.target.closest("[data-event-remind]");
  if (remind) {
    const ev = arrOf("events").find((x) => x.id === remind.dataset.eventRemind);
    if (!ev) return;
    await shareOrCopy(eventReminderText(ev), remind, "Reminder copied. Paste in WhatsApp or Messenger");
  }
});

document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-readback]");
  if (!btn) return;
  shareReadback(arrOf("meetings").find((m) => m.id === btn.dataset.readback) || null, btn);
});


/* ---------- v3.7 shout-outs, event debrief, must-see updates ----------
   Research: feeling underappreciated is the top reason volunteers
   leave; informal, specific, timely thanks (within 24-48 hours)
   beats annual awards, and regularly acknowledged volunteers are
   about 40% more likely to volunteer again -- but only if thanks
   are spread fairly, not always to the same faces (Points of Light
   via tidyhq.com volunteer recognition guide; marchingbandmedia.com).
   Announcements die in group chat because must-see notices look
   like everything else; the fix is a separate must-see tier,
   acknowledgement instead of read ticks, reminding only those
   still waiting, and pinning until acknowledged (msgorb.com;
   grouperly.com; play2earnsports.com team announcement guide).
   After an event, a 5-minute Keep / Stop / Start debrief saved on
   the event record is what the next organisers actually inherit.
   Shout-outs are a normal synced/exported collection (empty in
   the seed, like dues, so real clubs never inherit a fake one);
   debrief and mustSee live on existing event/message records, so
   old saved data loads with sensible defaults. Names only in
   every copy-out; phone numbers never enter these texts. */
function shoutoutData() {
  const all = [...arrOf("shoutouts")]
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  const lastByName = new Map();
  all.forEach((s) => {
    const key = String(s.member || "").trim().toLowerCase();
    if (key && !lastByName.has(key)) lastByName.set(key, s.date || "");
  });
  /* Fairness: established members (not joined in the last 2 weeks)
     with no shout-out in 60+ days, or never. New members are the
     welcome tracker's job, not a fairness gap yet. */
  const overdue = arrOf("members").filter((m) => m.name)
    .map((m) => {
      const last = lastByName.get(String(m.name).trim().toLowerCase()) || "";
      return { m, last, age: last ? daysSince(last) : null };
    })
    .filter((r) => {
      const joinedAge = r.m.joined ? daysSince(r.m.joined) : null;
      if (joinedAge !== null && joinedAge < 14) return false;
      return r.age === null || r.age >= 60;
    })
    .sort((a, b) => (b.age ?? 9999) - (a.age ?? 9999) || String(a.m.name).localeCompare(String(b.m.name)));
  return { all, overdue };
}
function recentShoutouts(days) {
  return shoutoutData().all.filter((s) => {
    const age = s.date ? daysSince(s.date) : null;
    return age !== null && age >= 0 && age <= days;
  });
}
function shoutoutText(s) {
  const club = profile && profile.club ? profile.club : "our club";
  const first = String(s.member || "").trim().split(/\s+/)[0] || "friend";
  return [`Shout-out to ${s.member}!`, "",
    `Thank you for ${String(s.what || "").trim().replace(/\.$/, "")}.`,
    "", `Small things like this keep ${club} running. We see you, ${first} — thank you.`].join("\n");
}
function renderShoutouts() {
  const box = $("#shoutoutList"); if (!box) return;
  const d = shoutoutData();
  const sum = $("#shoutoutSummary");
  if (sum) sum.textContent = d.all.length ? `${d.all.length} logged` : "None yet";
  const fair = $("#shoutoutFairness");
  if (fair) fair.textContent = !d.all.length
    ? "No shout-outs yet. Thank someone this week — specific and soon beats big and late."
    : d.overdue.length
      ? `Fairness check: not thanked in 60+ days (or never) — ${namesLine(d.overdue.map((r) => r.m.name), 6)}. Who has quietly helped lately?`
      : "Fairness check: everyone has been thanked in the last 60 days. Keep it going.";
  box.innerHTML = d.all.length ? d.all.slice(0, 8).map((s) => `<article class="item">
    <div class="row"><h3>${esc(s.member)}</h3>
      <button class="delete" type="button" data-del="shoutouts:${s.id}">Delete</button></div>
    <p>${esc(s.what)}</p>
    <p class="muted small">${esc(s.date || "")}</p>
    <div class="button-row"><button class="btn small-btn" type="button" data-shoutout-copy="${s.id}">Copy shout-out</button></div>
  </article>`).join("") + (d.all.length > 8 ? `<p class="muted small">+${d.all.length - 8} earlier shout-outs in the Handover pack.</p>` : "")
    : emptyState("No shout-outs yet", " Log the first one above, then copy it to the group chat.");
}
$("#shoutoutForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const member = String(f.get("member") || "").trim();
  const what = String(f.get("what") || "").trim();
  if (!member || !what) { showToast("Who, and what did they do?"); return; }
  if (!Array.isArray(store.shoutouts)) store.shoutouts = [];
  store.shoutouts.unshift({ id: uid(), member, what, date: f.get("date") || todayISO() });
  save("shoutouts", store.shoutouts);
  logActivity(`Shout-out: ${member}`, "club", false);
  e.target.reset(); renderAll();
  showToast(`Shout-out logged for ${member}. Copy it to the group chat`);
});
function hasDebrief(e) {
  const d = e && e.debrief;
  return !!(d && [d.keep, d.stop, d.start].some((v) => String(v || "").trim()));
}
function debriefBlock(x) {
  const d = x.debrief || {};
  const done = hasDebrief(x);
  const field = (key, label, hint) => `<label>${label}
    <textarea id="debrief-${key}-${esc(x.id)}" rows="2" placeholder="${hint}">${esc(d[key] || "")}</textarea></label>`;
  const fresh = (() => { const d = daysUntil(x.date); return d !== null && d <= 0 && d >= -7; })();
  return `<details class="attendance debrief" ${!done && fresh ? "open" : ""}>
    <summary>Debrief · Keep / Stop / Start${done ? " ✓" : " — 5 minutes while it is fresh"}</summary>
    <div class="debrief-fields">
      ${field("keep", "Keep — what worked?", "e.g. Registration desk at the door")}
      ${field("stop", "Stop — what hurt?", "e.g. Starting 30 minutes late")}
      ${field("start", "Start — try next time?", "e.g. Sound check the day before")}
    </div>
    <p><button class="btn" type="button" data-debrief-save="${x.id}">Save debrief</button>
    ${done ? `<button class="btn" type="button" data-debrief-copy="${x.id}">Copy debrief</button>` : ""}</p>
  </details>`;
}
function debriefText(e) {
  const club = profile && profile.club ? profile.club : "our club";
  const d = e.debrief || {};
  const lines = [`${e.name} — debrief (${club}${e.date ? `, ${e.date}` : ""})`, ""];
  if (d.keep) lines.push(`Keep: ${d.keep}`);
  if (d.stop) lines.push(`Stop: ${d.stop}`);
  if (d.start) lines.push(`Start: ${d.start}`);
  lines.push("", "Saved in Campus Klub for the next team.");
  return lines.join("\n");
}
function mustSeeAudience(m) {
  return [...new Set(arrOf("members").map((x) => x.name).filter(Boolean))]
    .filter((n) => n !== m.author);
}
function mustSeeWaiting(m) {
  return mustSeeAudience(m).filter((n) => !(m.acks || []).includes(n));
}
function mustSeeReminderText(m) {
  /* Names ONLY the people still waiting -- everyone who already
     confirmed is left in peace, unlike a group-chat re-ping. */
  const club = profile && profile.club ? profile.club : "our club";
  const waiting = mustSeeWaiting(m);
  return [`Hi ${namesLine(waiting, 10)}, gentle reminder from ${club}:`, "",
    `"${shortText(m.text, 160)}"`, "",
    "Please open Campus Klub Talk and tap Got it, so we know you saw it. Thank you!"].join("\n");
}
document.addEventListener("click", async (e) => {
  const shoutCopy = e.target.closest("[data-shoutout-copy]");
  if (shoutCopy) {
    const s = arrOf("shoutouts").find((x) => x.id === shoutCopy.dataset.shoutoutCopy);
    if (s) await shareOrCopy(shoutoutText(s), shoutCopy, "Shout-out copied. Paste in WhatsApp or Messenger");
    return;
  }
  const debSave = e.target.closest("[data-debrief-save]");
  if (debSave) {
    const ev = arrOf("events").find((x) => x.id === debSave.dataset.debriefSave);
    if (!ev) return;
    const read = (key) => (document.getElementById(`debrief-${key}-${ev.id}`)?.value || "").trim();
    ev.debrief = { keep: read("keep"), stop: read("stop"), start: read("start"), at: todayISO() };
    save("events", store.events);
    logActivity(`Debrief: ${ev.name}`, "events", false);
    renderAll();
    showToast(hasDebrief(ev) ? "Debrief saved for the next team" : "Debrief cleared");
    return;
  }
  const debCopy = e.target.closest("[data-debrief-copy]");
  if (debCopy) {
    const ev = arrOf("events").find((x) => x.id === debCopy.dataset.debriefCopy);
    if (ev) await shareOrCopy(debriefText(ev), debCopy, "Debrief copied");
  }
});

/* ---------- v3.8 approval pipeline, shift roster, suggestion box ----------
   Research: content approvals stall not because approvers are slow
   but because it is unclear who is next, feedback scatters across
   chats, and no review deadline exists (heyorbit.tech approval
   guide; socialagentry.com approval workflow). Fix: Draft -> In
   review -> Approved -> Posted with ONE named approver, a review-by
   date, request-changes rounds, and overdue reviews surfaced in
   Needs attention. Old "Ready" posts read as Approved, so saved
   data keeps working.
   Event-day volunteering breaks as invisible gaps: a sign-up is
   not a schedule, gaps nobody can see never get claimed, short
   named shifts (about 2-3 hours) fill and finish best, and
   no-shows are mostly forgetting (signupgenius volunteer guide;
   signupspark.app shift guide). Fix: per-event shifts with role,
   time, how many needed, tap-to-assign members, visible gaps,
   double-booking conflicts, long-shift hint, copy-ready roster.
   Members leave clubs quietly: complaining costs socially when
   leaders are friends, and a suggestion box only works when
   anonymity is technical (no author field at all) and members see
   what changed (raayek.com student club feedback; tellsafe.app
   member feedback). Fix: anonymous box with triage
   (New -> Seen -> Planned -> Done) and a "You asked, we did"
   copy-out. Suggestions are a count only in Needs attention and
   never enter Copy nudge. Names only in every other copy-out;
   phone numbers never enter these texts. */
function postStatus(p) {
  const s = String((p && p.status) || "Draft");
  if (s === "Ready") return "Approved"; /* pre-v3.8 label */
  return ["Draft", "In review", "Approved", "Posted"].includes(s) ? s : "Draft";
}
function approvalData() {
  const posts = arrOf("posts");
  const waiting = posts.filter((p) => postStatus(p) === "In review")
    .sort((a, b) => String(a.reviewBy || a.date || "9999").localeCompare(String(b.reviewBy || b.date || "9999")));
  const overdue = waiting.filter((p) => daysUntil(p.reviewBy) !== null && daysUntil(p.reviewBy) < 0);
  const noApprover = waiting.filter((p) => !String(p.approver || "").trim());
  return { waiting, overdue, noApprover };
}
function reviewRequestText(p) {
  const club = profile && profile.club ? profile.club : "our club";
  const first = String(p.approver || "").trim().split(/\s+/)[0];
  return [`Hi${first ? ` ${first}` : ""}, one post needs your approval for ${club}:`, "",
    `- ${p.title}${p.platform ? ` (${p.platform})` : ""}${p.date ? `, posts ${p.date}` : ""}`,
    p.reviewBy ? `- Please review by ${p.reviewBy}` : "- Please review when you can",
    "", "Approve it or request changes in Campus Klub → PR → Posts. Thank you!"].join("\n");
}
const shiftMins = (t) => {
  const m = String(t || "").match(/^(\d{1,2}):(\d{2})$/);
  return m ? Number(m[1]) * 60 + Number(m[2]) : null;
};
function shiftData(event) {
  const shifts = Array.isArray(event && event.shifts) ? event.shifts : [];
  const gaps = shifts
    .map((s) => ({ ...s, missing: Math.max(0, (Number(s.needed) || 1) - (s.people || []).length) }))
    .filter((s) => s.missing > 0);
  const filled = shifts.reduce((a, s) => a + Math.min((s.people || []).length, Number(s.needed) || 1), 0);
  const wanted = shifts.reduce((a, s) => a + (Number(s.needed) || 1), 0);
  /* Double-booked: same person on two shifts whose times overlap.
     Untimed shifts cannot prove a clash, so they never flag. */
  const conflicts = [];
  const byName = new Map();
  shifts.forEach((s) => (s.people || []).forEach((n) => {
    const key = String(n).trim().toLowerCase();
    if (!byName.has(key)) byName.set(key, []);
    byName.get(key).push(s);
  }));
  byName.forEach((list, key) => {
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const a = list[i], b = list[j];
      const as = shiftMins(a.start), ae = shiftMins(a.end), bs = shiftMins(b.start), be = shiftMins(b.end);
      if (as !== null && ae !== null && bs !== null && be !== null && as < be && bs < ae)
        conflicts.push({ name: (a.people || []).find((n) => String(n).trim().toLowerCase() === key) || key, a: a.role, b: b.role });
    }
  });
  return { shifts, gaps, filled, wanted, conflicts };
}
function shiftGapData() {
  return arrOf("events")
    .map((event) => ({ event, d: daysUntil(event.date), ...shiftData(event) }))
    .filter((x) => x.d !== null && x.d >= 0 && x.d <= 7 && (x.gaps.length || x.conflicts.length))
    .sort((a, b) => a.d - b.d);
}
function rosterText(event) {
  const club = profile && profile.club ? profile.club : "our club";
  const sd = shiftData(event);
  const lines = [`${event.name} — volunteer shifts (${club}${event.date ? `, ${event.date}` : ""}${event.venue ? `, ${event.venue}` : ""})`, ""];
  if (!sd.shifts.length) lines.push("No shifts yet. Add them in Campus Klub → Events.");
  sd.shifts.forEach((s) => lines.push(
    `- ${s.role}${s.start ? ` ${s.start}${s.end ? `–${s.end}` : ""}` : ""}: ${(s.people || []).join(", ") || "nobody yet"} (${(s.people || []).length}/${s.needed || 1})`));
  if (sd.gaps.length) {
    lines.push("", "Still needed — who can take one?");
    sd.gaps.forEach((g) => lines.push(`- ${g.role}${g.start ? ` ${g.start}${g.end ? `–${g.end}` : ""}` : ""}: ${g.missing} more`));
  }
  if (sd.conflicts.length) {
    lines.push("", "Please check — double-booked:");
    sd.conflicts.forEach((c) => lines.push(`- ${c.name}: ${c.a} and ${c.b} overlap`));
  }
  lines.push("", "Thank you! Full roster is in Campus Klub → Events.");
  return lines.join("\n");
}
function shiftBlock(x) {
  const sd = shiftData(x);
  const members = arrOf("members");
  const summary = sd.shifts.length
    ? `Volunteer shifts · ${sd.filled}/${sd.wanted} filled${sd.gaps.length ? ` · ${sd.gaps.reduce((a, g) => a + g.missing, 0)} still needed` : " · all covered"}${sd.conflicts.length ? ` · ${sd.conflicts.length} double-booked` : ""}`
    : "Volunteer shifts · none yet — who does what on the day?";
  const rows = sd.shifts.map((s) => {
    const start = shiftMins(s.start), end = shiftMins(s.end);
    const long = start !== null && end !== null && end - start > 240;
    const missing = Math.max(0, (Number(s.needed) || 1) - (s.people || []).length);
    return `<div class="shift-row">
      <div class="row"><strong>${esc(s.role)}</strong>
      <button class="delete" type="button" data-shift-del="${x.id}:${s.id}">Delete</button></div>
      <p><span class="badge">${s.start ? `${esc(s.start)}${s.end ? `–${esc(s.end)}` : ""}` : "Time TBC"}</span><span class="badge ${missing ? "warn" : "good"}">${(s.people || []).length}/${s.needed || 1}${missing ? ` · needs ${missing} more` : " · covered"}</span>${long ? '<span class="badge warn">Long shift — split it if you can</span>' : ""}</p>
      <div class="attend-grid">${members.length ? members.map((m) =>
        `<button type="button" class="chip ${(s.people || []).includes(m.name) ? "active" : ""}" data-shift-person="${x.id}:${s.id}:${esc(m.name)}" aria-pressed="${(s.people || []).includes(m.name)}">${esc(m.name)}</button>`).join("")
        : '<span class="muted small">Add members first, then tap names to assign.</span>'}</div>
    </div>`;
  }).join("");
  const conflictLine = sd.conflicts.length
    ? `<p class="muted small">Double-booked: ${sd.conflicts.map((c) => `${esc(c.name)} (${esc(c.a)} + ${esc(c.b)})`).join("; ")}. Tap a name to unassign.</p>` : "";
  return `<details class="attendance shifts" ${sd.gaps.length && daysUntil(x.date) !== null && daysUntil(x.date) >= 0 && daysUntil(x.date) <= 7 ? "open" : ""}>
    <summary>${esc(summary)}</summary>
    <p class="muted small">Short, named shifts fill best — about 2–3 hours each. Tap member names to assign.</p>
    ${rows}${conflictLine}
    <div class="shift-add">
      <label>Shift <input id="shift-role-${esc(x.id)}" placeholder="e.g. Registration, Photography, Sound, Clean-up"></label>
      <label>From <input id="shift-start-${esc(x.id)}" type="time"></label>
      <label>To <input id="shift-end-${esc(x.id)}" type="time"></label>
      <label>People needed <input id="shift-needed-${esc(x.id)}" type="number" min="1" max="50" value="1"></label>
      <button class="btn" type="button" data-shift-add="${x.id}">Add shift</button>
      ${sd.shifts.length ? `<button class="btn" type="button" data-shift-copy="${x.id}">Copy roster</button>` : ""}
    </div>
  </details>`;
}
function suggestionData() {
  const all = [...arrOf("suggestions")]
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  const fresh = all.filter((s) => (s.status || "New") === "New");
  const oldest = fresh.length ? fresh[fresh.length - 1] : null;
  return { all, fresh, oldestAge: oldest && oldest.date ? Math.max(0, daysSince(oldest.date) ?? 0) : 0 };
}
function youAskedText(s) {
  const club = profile && profile.club ? profile.club : "our club";
  return [`You asked, we did — ${club}`, "",
    `Suggestion (${s.topic || "General"}): ${s.text}`,
    s.response ? `What changed: ${s.response}` : "We have picked this up — more soon.",
    "", "Keep them coming in Campus Klub → Club → Suggestion box. It is anonymous."].join("\n");
}
function renderSuggestions() {
  const box = $("#suggestionList"); if (!box) return;
  const d = suggestionData();
  const sum = $("#suggestionSummary");
  if (sum) sum.textContent = d.fresh.length ? `${d.fresh.length} new to read` : d.all.length ? `${d.all.length} received` : "Empty";
  const next = { "New": ["Seen", "Mark seen"], "Seen": ["Planned", "Plan it"], "Planned": ["Done", "Mark done"], "Done": ["Seen", "Reopen"] };
  box.innerHTML = d.all.length ? d.all.slice(0, 12).map((s) => {
    const st = s.status || "New";
    const [to, label] = next[st] || next.New;
    return `<article class="item">
     <div class="row"><h3>${esc(s.topic || "Suggestion")}</h3>
     <button class="delete" type="button" data-del="suggestions:${s.id}">Delete</button></div>
     <p>${esc(s.text)}</p>
     <p><span class="badge ${st === "New" ? "warn" : st === "Done" ? "good" : ""}">${esc(st)}</span>${s.date ? `<span class="badge">${esc(s.date)}</span>` : ""}<span class="badge">Anonymous</span></p>
     ${s.response ? `<p class="muted small">Response: ${esc(s.response)}</p>` : ""}
     <div class="suggestion-response">
       <input id="sugg-response-${esc(s.id)}" placeholder="What changed? (for You asked, we did)" value="${esc(s.response || "")}" aria-label="Response">
       <button class="btn small-btn" type="button" data-sugg-response="${s.id}">Save response</button>
     </div>
     <div class="button-row">
       <button class="btn small-btn" type="button" data-sugg-status="${s.id}:${to}">${label}</button>
       ${st === "Planned" || st === "Done" ? `<button class="btn small-btn" type="button" data-sugg-copy="${s.id}">Copy You asked, we did</button>` : ""}
     </div></article>`;
  }).join("") + (d.all.length > 12 ? `<p class="muted small">+${d.all.length - 12} earlier suggestions.</p>` : "")
    : emptyState("No suggestions yet", " Share the box at the next meeting — anonymous, no name stored.");
}
$("#suggestionForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = String(f.get("text") || "").trim();
  if (!text) { showToast("Write the suggestion first"); return; }
  if (!Array.isArray(store.suggestions)) store.suggestions = [];
  /* No author, no device, no exact time -- date only. Anonymity is
     structural, not a promise someone has to trust. */
  store.suggestions.unshift({ id: uid(), topic: String(f.get("topic") || "Other"), text, date: todayISO(), status: "New", response: "" });
  save("suggestions", store.suggestions);
  e.target.reset(); renderAll();
  showToast("Sent anonymously. Thank you");
});
document.addEventListener("click", async (e) => {
  const changes = e.target.closest("[data-post-changes]");
  if (changes) {
    const post = arrOf("posts").find((x) => x.id === changes.dataset.postChanges); if (!post) return;
    post.status = "Draft"; post.changesRequestedOn = todayISO();
    save("posts", store.posts); logActivity(`Changes requested: ${post.title}`, "pr", false);
    renderAll(); showToast("Back to Draft — owner fixes, then sends again"); return;
  }
  const remind = e.target.closest("[data-post-remind]");
  if (remind) {
    const post = arrOf("posts").find((x) => x.id === remind.dataset.postRemind); if (!post) return;
    await shareOrCopy(reviewRequestText(post), remind, "Review request copied"); return;
  }
  const shiftAdd = e.target.closest("[data-shift-add]");
  if (shiftAdd) {
    const ev = arrOf("events").find((x) => x.id === shiftAdd.dataset.shiftAdd); if (!ev) return;
    const role = (document.getElementById(`shift-role-${ev.id}`)?.value || "").trim();
    if (!role) { showToast("Name the shift, e.g. Registration"); return; }
    const start = document.getElementById(`shift-start-${ev.id}`)?.value || "";
    const end = document.getElementById(`shift-end-${ev.id}`)?.value || "";
    if (start && end && shiftMins(end) <= shiftMins(start)) { showToast("End time must be after start time"); return; }
    const needed = Math.max(1, Math.min(50, parseInt(document.getElementById(`shift-needed-${ev.id}`)?.value, 10) || 1));
    if (!Array.isArray(ev.shifts)) ev.shifts = [];
    ev.shifts.push({ id: uid(), role, start, end, needed, people: [] });
    ev.shifts.sort((a, b) => String(a.start || "99").localeCompare(String(b.start || "99")));
    save("events", store.events); logActivity(`Shift added: ${role} (${ev.name})`, "events", false);
    renderAll(); showToast(`Shift added — tap names to assign`); return;
  }
  const shiftDel = e.target.closest("[data-shift-del]");
  if (shiftDel) {
    const [eid, sid] = shiftDel.dataset.shiftDel.split(":");
    const ev = arrOf("events").find((x) => x.id === eid); if (!ev || !Array.isArray(ev.shifts)) return;
    ev.shifts = ev.shifts.filter((s) => s.id !== sid);
    save("events", store.events); renderAll(); showToast("Shift deleted"); return;
  }
  const shiftPerson = e.target.closest("[data-shift-person]");
  if (shiftPerson) {
    const parts = shiftPerson.dataset.shiftPerson.split(":");
    const ev = arrOf("events").find((x) => x.id === parts[0]); if (!ev) return;
    const shift = (ev.shifts || []).find((s) => s.id === parts[1]); if (!shift) return;
    const name = parts.slice(2).join(":");
    shift.people = Array.isArray(shift.people) ? shift.people : [];
    shift.people = shift.people.includes(name) ? shift.people.filter((n) => n !== name) : [...shift.people, name];
    save("events", store.events); renderAll();
    const sd = shiftData(ev);
    const busyThen = shift.people.includes(name) ? busyFor(name, ev.date) : null;
    showToast(sd.conflicts.some((c) => c.name === name) ? `${name} is double-booked — check overlap`
      : busyThen ? `${name} is marked ${busyThen.kind.toLowerCase()} then (until ${busyThen.to}) — check with them`
      : `${shift.role}: ${shift.people.length}/${shift.needed || 1}`);
    return;
  }
  const shiftCopy = e.target.closest("[data-shift-copy]");
  if (shiftCopy) {
    const ev = arrOf("events").find((x) => x.id === shiftCopy.dataset.shiftCopy); if (!ev) return;
    await shareOrCopy(rosterText(ev), shiftCopy, "Roster copied. Paste in WhatsApp or Messenger"); return;
  }
  const suggStatus = e.target.closest("[data-sugg-status]");
  if (suggStatus) {
    const [id, to] = suggStatus.dataset.suggStatus.split(":");
    const s = arrOf("suggestions").find((x) => x.id === id); if (!s) return;
    s.status = to; save("suggestions", store.suggestions); renderAll();
    showToast(to === "Done" ? "Done — copy You asked, we did so members see it" : `Marked ${to.toLowerCase()}`); return;
  }
  const suggResponse = e.target.closest("[data-sugg-response]");
  if (suggResponse) {
    const s = arrOf("suggestions").find((x) => x.id === suggResponse.dataset.suggResponse); if (!s) return;
    s.response = (document.getElementById(`sugg-response-${s.id}`)?.value || "").trim();
    save("suggestions", store.suggestions); renderAll(); showToast("Response saved"); return;
  }
  const suggCopy = e.target.closest("[data-sugg-copy]");
  if (suggCopy) {
    const s = arrOf("suggestions").find((x) => x.id === suggCopy.dataset.suggCopy); if (!s) return;
    await shareOrCopy(youAskedText(s), suggCopy, "Copied — post it where members will see"); return;
  }
});

/* ---------- v3.9 sponsors, busy weeks, photo consent ----------
   Research: sponsors renew when the club closes the loop fast --
   a thank-you plus a short post-event report (attendance, photos,
   what was delivered) within about 48 hours; going dark after the
   event reads as disinterest (joincampuslink.com campus sponsor
   guide; classplay.study sponsorship follow-up; fnny.com event
   follow-up). In chat-first clubs that promise lives in one
   person's memory, so here every partner has one named owner, the
   promise in writing, a next follow-up date, and thank-you/report
   steps that cannot quietly slip.
   Busy weeks: exam periods are when student volunteers vanish and
   tasks pile onto whoever is still visible. Marking a busy period
   once lets Load check, task badges, shift assignment and Needs
   attention route work around it instead of into it.
   Photos: event photos scatter across members' phones, and the
   person who asked not to be posted is remembered by nobody at
   posting time. Fix: per event, who holds photos, collected or
   not, a do-not-post list checked before posting, and a ready
   flag that only unlocks when collection + consent are done --
   then one tap puts a recap into the approval pipeline. The
   do-not-post names never enter any copy-out text.
   Partners and busy periods are normal synced/exported
   collections (empty in the seed, like dues); media lives on the
   event record. No phone numbers are stored in any of the three. */
const PARTNER_STAGES = ["To contact", "Contacted", "Promised", "Delivered", "Thanked", "Report sent", "Closed"];
const partnerStage = (p) => PARTNER_STAGES.includes(p && p.status) ? p.status : "To contact";
const partnerOpen = (p) => !["Report sent", "Closed"].includes(partnerStage(p));
function partnerData() {
  const all = [...arrOf("partners")].sort((a, b) =>
    (partnerOpen(b) - partnerOpen(a)) ||
    String(a.nextFollowUp || "9999").localeCompare(String(b.nextFollowUp || "9999")) ||
    String(a.org || "").localeCompare(String(b.org || "")));
  const due = all.filter((p) => partnerOpen(p) && daysUntil(p.nextFollowUp) !== null && daysUntil(p.nextFollowUp) <= 3);
  const overdue = due.filter((p) => daysUntil(p.nextFollowUp) < 0);
  return { all, due, overdue };
}
function partnerText(p) {
  const club = profile && profile.club ? profile.club : "our club";
  const first = String(p.contact || "").trim().split(/[\s,]+/)[0];
  const stage = partnerStage(p);
  const lines = [`Hello${first ? ` ${first}` : ""},`, ""];
  if (stage === "Delivered" || stage === "Thanked" || stage === "Report sent") {
    lines.push(`Thank you from ${club} for supporting ${p.event || "our event"}. Your support made a real difference to our members.`);
    if (p.promised) lines.push("", `As promised: ${p.promised}.`);
    lines.push("", "We would love to share a short report with attendance and photos, and hear how it looked from your side. Would a brief call this week suit you?");
  } else if (stage === "Promised") {
    lines.push(`Thank you from ${club} for agreeing to support ${p.event || "our event"}.`);
    if (p.promised) lines.push("", `From our side we promised: ${p.promised}. We are on it.`);
    lines.push("", "Please tell us if you need anything else from us before the day.");
  } else {
    lines.push(`I am writing from ${club}${p.event ? ` about ${p.event}` : ""}. We would love ${p.org || "your organisation"} to be part of it.`);
    if (p.promised) lines.push("", `What we can offer: ${p.promised}.`);
    lines.push("", "Would you be open to a short conversation this week? Happy to share our proposal first.");
  }
  lines.push("", `Warm regards,${p.owner ? `\n${p.owner}` : ""}\n${club}`);
  return lines.join("\n");
}
function renderPartners() {
  const box = $("#partnerList"); if (!box) return;
  if (!Array.isArray(store.partners)) store.partners = [];
  const d = partnerData();
  const sum = $("#partnerSummary");
  if (sum) sum.textContent = d.overdue.length ? `${d.overdue.length} follow-up${d.overdue.length === 1 ? "" : "s"} late`
    : d.due.length ? `${d.due.length} due soon` : d.all.length ? `${d.all.length} tracked` : "None yet";
  const nextLabel = { "To contact": "Mark contacted", "Contacted": "Mark promised", "Promised": "Mark delivered",
    "Delivered": "Thank-you sent", "Thanked": "Report sent", "Report sent": "Close loop", "Closed": "Reopen" };
  box.innerHTML = d.all.length ? d.all.map((p) => {
    const st = partnerStage(p);
    const dd = daysUntil(p.nextFollowUp);
    const dueBadge = !partnerOpen(p) || dd === null ? ""
      : dd < 0 ? `<span class="badge warn">Follow-up ${-dd}d late · ${esc(p.nextFollowUp)}</span>`
      : dd === 0 ? '<span class="badge warn">Follow up today</span>'
      : dd <= 3 ? `<span class="badge warn">Follow up in ${dd}d · ${esc(p.nextFollowUp)}</span>`
      : `<span class="badge">Follow up ${esc(p.nextFollowUp)}</span>`;
    return `<article class="item">
     <div class="row"><h3>${esc(p.org)}</h3>
     <button class="delete" type="button" data-del="partners:${p.id}">Delete</button></div>
     <p><span class="badge ${st === "Closed" || st === "Report sent" ? "good" : ""}">${esc(st)}</span>${dueBadge}${p.event ? `<span class="badge">${esc(p.event)}</span>` : ""}</p>
     <p class="muted">${p.contact ? `Contact: ${esc(p.contact)}` : "No contact named"}${p.owner ? ` · our owner: ${esc(p.owner)}` : " · nobody owns this yet"}${p.lastContact ? ` · last contact ${esc(p.lastContact)}` : ""}${p.promised ? `<br>Promised: ${esc(p.promised)}` : ""}</p>
     <div class="welcome-steps">
       <button type="button" class="chip step-chip ${p.thankYouOn ? "done" : ""}" data-partner-step="${p.id}:thankYouOn" aria-pressed="${!!p.thankYouOn}">${p.thankYouOn ? "✓ " : ""}Thank-you sent${p.thankYouOn ? ` · ${esc(p.thankYouOn)}` : ""}</button>
       <button type="button" class="chip step-chip ${p.reportOn ? "done" : ""}" data-partner-step="${p.id}:reportOn" aria-pressed="${!!p.reportOn}">${p.reportOn ? "✓ " : ""}Report sent${p.reportOn ? ` · ${esc(p.reportOn)}` : ""}</button>
     </div>
     <div class="button-row">
       <button class="btn small-btn" type="button" data-partner-next="${p.id}">${nextLabel[st]}</button>
       <button class="btn small-btn" type="button" data-partner-copy="${p.id}">Copy message</button>
       ${partnerOpen(p) ? `<button class="btn small-btn" type="button" data-partner-snooze="${p.id}">Follow up in 7 days</button>` : ""}
     </div></article>`;
  }).join("") : emptyState("No sponsors tracked yet", " Add the first one above — who contacted whom, what was promised, and the next follow-up date.");
}
$("#partnerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const org = String(f.get("org") || "").trim();
  if (!org) { showToast("Name the organisation first"); return; }
  if (!Array.isArray(store.partners)) store.partners = [];
  store.partners.unshift({ id: uid(), org,
    contact: String(f.get("contact") || "").trim(),
    owner: String(f.get("owner") || "").trim(),
    event: String(f.get("event") || "").trim(),
    promised: String(f.get("promised") || "").trim(),
    status: String(f.get("status") || "To contact"),
    nextFollowUp: String(f.get("nextFollowUp") || ""),
    lastContact: "", thankYouOn: "", reportOn: "" });
  save("partners", store.partners);
  logActivity(`Sponsor tracked: ${org}`, "pr", false);
  e.target.reset(); renderAll();
  showToast(`${org} tracked — follow-ups will surface in Needs attention`);
});

/* Busy weeks */
function busyData() {
  const all = [...arrOf("busyPeriods")]
    .filter((b) => b.member && b.from && b.to)
    .sort((a, b) => String(a.from).localeCompare(String(b.from)));
  const today = todayISO();
  return { all,
    active: all.filter((b) => b.from <= today && today <= b.to),
    upcoming: all.filter((b) => b.from > today),
    past: all.filter((b) => b.to < today) };
}
function busyFor(name, dateISO) {
  const n = String(name || "").trim().toLowerCase();
  if (!n) return null;
  const day = dateISO || todayISO();
  return arrOf("busyPeriods").find((b) =>
    String(b.member || "").trim().toLowerCase() === n && b.from && b.to && b.from <= day && day <= b.to) || null;
}
function busyClashData() {
  return arrOf("tasks").filter((t) => !t.done && t.due && taskOwner(t))
    .map((task) => ({ task, period: busyFor(taskOwner(task), task.due) }))
    .filter((x) => x.period)
    .sort((a, b) => String(a.task.due).localeCompare(String(b.task.due)));
}
function renderBusy() {
  const box = $("#busyList"); if (!box) return;
  if (!Array.isArray(store.busyPeriods)) store.busyPeriods = [];
  const d = busyData();
  const sum = $("#busySummary");
  if (sum) sum.textContent = d.active.length ? `${d.active.length} busy now`
    : d.upcoming.length ? `${d.upcoming.length} coming` : "Nobody marked";
  const row = (b, badge, warn) => `<div class="follow-row quiet-row">
    <span><strong>${esc(b.member)}</strong>
    <small>${esc(b.kind)} · ${esc(b.from)} to ${esc(b.to)}${b.note ? ` · ${esc(b.note)}` : ""}</small></span>
    <span class="button-row"><span class="badge ${warn ? "warn" : ""}">${badge}</span>
    <button class="btn small-btn" type="button" data-del="busyPeriods:${b.id}">Remove</button></span></div>`;
  const rows = [
    ...d.active.map((b) => row(b, `Busy until ${b.to}`, true)),
    ...d.upcoming.map((b) => { const dd = daysUntil(b.from);
      return row(b, dd === 1 ? "Starts tomorrow" : `Starts in ${dd}d`, dd <= 7); })
  ];
  box.innerHTML = (rows.length ? `<div class="follow-list">${rows.join("")}</div>`
    : emptyState("No busy periods marked", " Exams coming? Mark them here before tasks land on the wrong person."))
    + (d.past.length ? `<p class="muted small">${d.past.length} past period${d.past.length === 1 ? "" : "s"} kept for the record. <button class="btn small-btn" type="button" data-busy-clear-past="1">Clear past</button></p>` : "");
}
$("#busyForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const member = String(f.get("member") || "").trim();
  const from = String(f.get("from") || ""), to = String(f.get("to") || "");
  if (!member || !from || !to) { showToast("Who, from when, until when?"); return; }
  if (to < from) { showToast("End date must be after the start date"); return; }
  if (!Array.isArray(store.busyPeriods)) store.busyPeriods = [];
  const overlap = store.busyPeriods.some((b) =>
    String(b.member || "").trim().toLowerCase() === member.toLowerCase() && b.from <= to && from <= b.to);
  store.busyPeriods.unshift({ id: uid(), member, kind: String(f.get("kind") || "Busy"),
    from, to, note: String(f.get("note") || "").trim() });
  save("busyPeriods", store.busyPeriods);
  logActivity(`Busy period: ${member} (${from} to ${to})`, "club", false);
  e.target.reset(); renderAll();
  showToast(overlap ? `${member} already had a busy period overlapping — both kept`
    : `${member} marked busy — Load check will route around them`);
});

/* Event photos + consent */
function mediaData(event) {
  const m = (event && event.media) || {};
  const holders = Array.isArray(m.holders) ? m.holders : [];
  const pending = holders.filter((h) => !h.collected).map((h) => h.name);
  const collected = holders.length - pending.length;
  const doNotPost = Array.isArray(m.doNotPost) ? m.doNotPost : [];
  const consentOn = m.consentOn || "";
  const ready = !!m.readyOn && holders.length > 0 && !pending.length && !!consentOn;
  return { holders, pending, collected, doNotPost, consentOn, ready, readyOn: m.readyOn || "" };
}
function mediaStarted(event) {
  const md = mediaData(event);
  return md.holders.length > 0 || md.doNotPost.length > 0 || !!md.consentOn;
}
function mediaDueData() {
  return arrOf("events")
    .map((event) => ({ event, d: daysUntil(event.date), ...mediaData(event) }))
    .filter((x) => x.d !== null && x.d <= 0 && x.d >= -14 && mediaStarted(x.event) && !x.ready)
    .sort((a, b) => b.d - a.d);
}
function mediaRequestText(event) {
  /* Names only the people still holding photos. The do-not-post
     list is deliberately never in this text. */
  const club = profile && profile.club ? profile.club : "our club";
  const md = mediaData(event);
  const lines = [`Hi ${namesLine(md.pending, 10)}, photo request from ${club}:`, "",
    `Please share your photos/videos from ${event.name}${event.date ? ` (${event.date})` : ""} in our shared folder, or send the best ones here.`,
    "", "Once everything is in and we have checked consent, we will post the recap. Thank you for capturing the day!"];
  return lines.join("\n");
}
function mediaBlock(x) {
  const md = mediaData(x);
  const d = daysUntil(x.date);
  const summary = md.ready ? "Photos & consent · ready to post ✓"
    : md.holders.length ? `Photos & consent · ${md.collected}/${md.holders.length} collected${md.pending.length ? ` · waiting on ${namesLine(md.pending, 3)}` : ""}${md.consentOn ? "" : " · consent check open"}`
    : "Photos & consent · who holds the photos?";
  const holderRows = md.holders.map((h) => `<div class="media-holder">
      <button type="button" class="chip step-chip ${h.collected ? "done" : ""}" data-media-collected="${x.id}:${h.id}" aria-pressed="${!!h.collected}">${h.collected ? "✓ Collected" : "Not collected"} · ${esc(h.name)}</button>
      <button class="delete" type="button" data-media-holder-del="${x.id}:${h.id}">Remove</button>
    </div>`).join("");
  const recapPost = arrOf("posts").find((p) => p.mediaEventId === x.id);
  return `<details class="attendance media" ${!md.ready && mediaStarted(x) && d !== null && d <= 0 && d >= -7 ? "open" : ""}>
    <summary>${esc(summary)}</summary>
    <p class="muted small">Photos scatter across phones after every event. List who holds them, tap when collected, and check the do-not-post list before anything goes public. Ready to post unlocks only when every set is in and consent is checked.</p>
    ${holderRows}
    <div class="buddy-row">
      <input id="media-holder-${esc(x.id)}" list="memberNames" placeholder="Who has photos? e.g. Sara (camera)" aria-label="Photo holder for ${esc(x.name)}">
      <button class="btn small-btn" type="button" data-media-holder-add="${x.id}">Add holder</button>
    </div>
    <div class="buddy-row">
      <input id="media-donotpost-${esc(x.id)}" placeholder="Asked not to be posted (names, comma separated)" value="${esc(md.doNotPost.join(", "))}" aria-label="Do not post list for ${esc(x.name)}">
      <button class="btn small-btn" type="button" data-media-donotpost-save="${x.id}">Save list</button>
    </div>
    ${md.doNotPost.length ? `<p class="muted small"><span class="badge warn">Do not post: ${esc(md.doNotPost.join(", "))}</span> Keep this inside the club — it never goes into copy-out texts.</p>` : ""}
    <div class="welcome-steps">
      <button type="button" class="chip step-chip ${md.consentOn ? "done" : ""}" data-media-consent="${x.id}" aria-pressed="${!!md.consentOn}">${md.consentOn ? "✓ " : ""}Consent checked${md.consentOn ? ` · ${esc(md.consentOn)}` : " — do-not-post list reviewed"}</button>
      <button type="button" class="chip step-chip ${md.ready ? "done" : ""}" data-media-ready="${x.id}" aria-pressed="${md.ready}">${md.ready ? "✓ Ready to post" : "Mark ready to post"}</button>
    </div>
    <div class="button-row">
      ${md.pending.length ? `<button class="btn small-btn" type="button" data-media-copy="${x.id}">Copy photo request</button>` : ""}
      ${md.ready && !recapPost ? `<button class="btn small-btn" type="button" data-media-post="${x.id}">Create recap post (PR pipeline)</button>` : ""}
      ${recapPost ? `<span class="badge good">Recap post in PR · ${esc(postStatus(recapPost))}</span>` : ""}
    </div>
  </details>`;
}
document.addEventListener("click", async (e) => {
  const pNext = e.target.closest("[data-partner-next]");
  if (pNext) {
    const p = arrOf("partners").find((x) => x.id === pNext.dataset.partnerNext); if (!p) return;
    const st = partnerStage(p);
    const i = PARTNER_STAGES.indexOf(st);
    p.status = st === "Closed" ? "To contact" : PARTNER_STAGES[Math.min(i + 1, PARTNER_STAGES.length - 1)];
    if (p.status === "Contacted" || p.status === "Promised") p.lastContact = todayISO();
    if (p.status === "Thanked" && !p.thankYouOn) p.thankYouOn = todayISO();
    if (p.status === "Report sent" && !p.reportOn) p.reportOn = todayISO();
    save("partners", store.partners);
    logActivity(`Sponsor ${p.org}: ${p.status}`, "pr", false);
    renderAll(); showToast(`${p.org} — ${p.status}`); return;
  }
  const pStep = e.target.closest("[data-partner-step]");
  if (pStep) {
    const [id, key] = pStep.dataset.partnerStep.split(":");
    const p = arrOf("partners").find((x) => x.id === id);
    if (!p || !["thankYouOn", "reportOn"].includes(key)) return;
    p[key] = p[key] ? "" : todayISO();
    save("partners", store.partners); renderAll();
    showToast(p[key] ? "Step done" : "Step reopened"); return;
  }
  const pSnooze = e.target.closest("[data-partner-snooze]");
  if (pSnooze) {
    const p = arrOf("partners").find((x) => x.id === pSnooze.dataset.partnerSnooze); if (!p) return;
    const base = new Date(); base.setDate(base.getDate() + 7);
    p.nextFollowUp = todayISO(base);
    save("partners", store.partners); renderAll();
    showToast(`Next follow-up with ${p.org}: ${p.nextFollowUp}`); return;
  }
  const pCopy = e.target.closest("[data-partner-copy]");
  if (pCopy) {
    const p = arrOf("partners").find((x) => x.id === pCopy.dataset.partnerCopy); if (!p) return;
    await shareOrCopy(partnerText(p), pCopy, "Message copied — send it to the contact directly");
    if (partnerStage(p) === "To contact") { p.status = "Contacted"; p.lastContact = todayISO(); save("partners", store.partners); renderAll(); }
    return;
  }
  if (e.target.closest("[data-busy-clear-past]")) {
    const today = todayISO();
    store.busyPeriods = arrOf("busyPeriods").filter((b) => b.to >= today);
    save("busyPeriods", store.busyPeriods); renderAll(); showToast("Past busy periods cleared"); return;
  }
  const evOf = (id) => arrOf("events").find((x) => x.id === id);
  const mediaOf = (ev) => { if (!ev.media || typeof ev.media !== "object") ev.media = {};
    if (!Array.isArray(ev.media.holders)) ev.media.holders = [];
    if (!Array.isArray(ev.media.doNotPost)) ev.media.doNotPost = []; return ev.media; };
  const holderAdd = e.target.closest("[data-media-holder-add]");
  if (holderAdd) {
    const ev = evOf(holderAdd.dataset.mediaHolderAdd); if (!ev) return;
    const input = document.getElementById(`media-holder-${ev.id}`);
    const name = input ? input.value.trim() : "";
    if (!name) { showToast("Who has the photos?"); input?.focus(); return; }
    const m = mediaOf(ev);
    if (m.holders.some((h) => h.name.toLowerCase() === name.toLowerCase())) { showToast(`${name} is already listed`); return; }
    m.holders.push({ id: uid(), name, collected: false });
    m.readyOn = "";
    save("events", store.events); renderAll();
    showToast(`${name} listed — tap when their photos are in`); return;
  }
  const holderToggle = e.target.closest("[data-media-collected]");
  if (holderToggle) {
    const [eid, hid] = holderToggle.dataset.mediaCollected.split(":");
    const ev = evOf(eid); if (!ev) return;
    const h = mediaOf(ev).holders.find((x) => x.id === hid); if (!h) return;
    h.collected = !h.collected;
    if (!h.collected) ev.media.readyOn = "";
    save("events", store.events); renderAll();
    const md = mediaData(ev);
    showToast(h.collected ? `Collected from ${h.name} (${md.collected}/${md.holders.length})` : `${h.name} back to not collected`); return;
  }
  const holderDel = e.target.closest("[data-media-holder-del]");
  if (holderDel) {
    const [eid, hid] = holderDel.dataset.mediaHolderDel.split(":");
    const ev = evOf(eid); if (!ev) return;
    const m = mediaOf(ev);
    m.holders = m.holders.filter((x) => x.id !== hid);
    m.readyOn = "";
    save("events", store.events); renderAll(); showToast("Holder removed"); return;
  }
  const dnpSave = e.target.closest("[data-media-donotpost-save]");
  if (dnpSave) {
    const ev = evOf(dnpSave.dataset.mediaDonotpostSave); if (!ev) return;
    const raw = document.getElementById(`media-donotpost-${ev.id}`)?.value || "";
    const m = mediaOf(ev);
    m.doNotPost = [...new Set(raw.split(",").map((s) => s.trim()).filter(Boolean))];
    /* A changed do-not-post list invalidates a previous consent check. */
    if (m.consentOn) { m.consentOn = ""; m.readyOn = ""; }
    save("events", store.events); renderAll();
    showToast(m.doNotPost.length ? `Do-not-post list saved (${m.doNotPost.length}) — check consent again before posting` : "Do-not-post list cleared"); return;
  }
  const consent = e.target.closest("[data-media-consent]");
  if (consent) {
    const ev = evOf(consent.dataset.mediaConsent); if (!ev) return;
    const m = mediaOf(ev);
    m.consentOn = m.consentOn ? "" : todayISO();
    if (!m.consentOn) m.readyOn = "";
    save("events", store.events); renderAll();
    showToast(m.consentOn ? "Consent checked against the do-not-post list" : "Consent check reopened"); return;
  }
  const readyBtn = e.target.closest("[data-media-ready]");
  if (readyBtn) {
    const ev = evOf(readyBtn.dataset.mediaReady); if (!ev) return;
    const m = mediaOf(ev), md = mediaData(ev);
    if (md.ready) { m.readyOn = ""; save("events", store.events); renderAll(); showToast("No longer marked ready"); return; }
    if (!md.holders.length) { showToast("Add who holds the photos first"); return; }
    if (md.pending.length) { showToast(`Still waiting on photos from ${namesLine(md.pending, 3)}`); return; }
    if (!md.consentOn) { showToast("Check consent against the do-not-post list first"); return; }
    m.readyOn = todayISO();
    save("events", store.events);
    logActivity(`Photos ready to post: ${ev.name}`, "events", false);
    renderAll(); showToast("Ready to post — create the recap in the PR pipeline"); return;
  }
  const mediaCopy = e.target.closest("[data-media-copy]");
  if (mediaCopy) {
    const ev = evOf(mediaCopy.dataset.mediaCopy); if (!ev) return;
    await shareOrCopy(mediaRequestText(ev), mediaCopy, "Photo request copied. Paste in WhatsApp or Messenger"); return;
  }
  const mediaPost = e.target.closest("[data-media-post]");
  if (mediaPost) {
    const ev = evOf(mediaPost.dataset.mediaPost); if (!ev) return;
    if (!mediaData(ev).ready) { showToast("Collect photos and check consent first"); return; }
    if (arrOf("posts").some((p) => p.mediaEventId === ev.id)) { showToast("Recap post already in the PR pipeline"); go("pr"); return; }
    if (!Array.isArray(store.posts)) store.posts = [];
    const due = new Date(); due.setDate(due.getDate() + 1);
    const review = new Date(); review.setDate(review.getDate() + 2);
    store.posts.unshift({ id: uid(), title: `${ev.name} recap`, platform: "Facebook",
      date: todayISO(due), status: "Draft", owner: "", approver: "",
      reviewBy: todayISO(review), mediaEventId: ev.id });
    save("posts", store.posts);
    logActivity(`Recap post created: ${ev.name}`, "pr", false);
    renderAll(); go("pr");
    showToast("Recap post added as Draft — name an owner and approver"); return;
  }
});

/* ---------- v3.10 equipment, recruitment, reimbursement ----------
   Research: equipment lending fails on visibility, not theft --
   paper sign-out sheets get ignored, spreadsheets drift, late
   returns are noticed only when the next person needs the item,
   and an asset with no due date is never chased (shelf.nu
   equipment check-in guide; guardable.dev asset lending). Fix:
   one register, lend to a named person with a due-back date,
   overdue items surface in Needs attention with a copy-ready
   reminder. Recruitment: applicants who hear nothing for a week
   assume they were rejected and join another club; a visible
   pipeline with one named owner per applicant stops the silence.
   Reimbursement: universities require an itemised receipt,
   president/treasurer approval, and submission within about 30
   days, and still take weeks to pay (Tufts club funding policy;
   LSESU student expenses; Curtin Guild club finances) -- in a
   chat-first club the claim itself is what gets lost, so members
   quietly absorb club costs. Fix: claim with receipt status,
   approve, pay, and paying writes the Budget expense once.
   All three are normal synced/exported collections (empty in
   the seed, like dues). No phone numbers are stored in any of
   them, and applicants are never named in the group nudge. */
const fmtMoney = (n) => Number(n || 0).toLocaleString(undefined, { maximumFractionDigits: 2 });

/* Equipment lending */
function equipmentData() {
  const all = [...arrOf("equipment")].sort((a, b) => {
    const rank = (x) => !x.holder ? 2 : (daysUntil(x.dueBack) !== null && daysUntil(x.dueBack) < 0 ? 0 : 1);
    return (rank(a) - rank(b)) ||
      String(a.dueBack || "9999").localeCompare(String(b.dueBack || "9999")) ||
      String(a.name || "").localeCompare(String(b.name || ""));
  });
  const out = all.filter((x) => x.holder);
  const overdue = out.filter((x) => daysUntil(x.dueBack) !== null && daysUntil(x.dueBack) < 0);
  return { all, out, overdue, available: all.length - out.length };
}
function equipmentReminderText(x) {
  const club = profile && profile.club ? profile.club : "our club";
  const d = daysUntil(x.dueBack);
  return [`Hi ${x.holder}, friendly reminder from ${club}:`, "",
    `You have our ${x.name}${x.lentOn ? ` since ${x.lentOn}` : ""}${x.dueBack ? `, due back ${x.dueBack}${d !== null && d < 0 ? ` (${-d} day${d === -1 ? "" : "s"} ago)` : ""}` : ""}.`,
    x.home ? `Please return it to ${x.home} when you can, or tell us if you need it longer.` : "Please bring it back when you can, or tell us if you need it longer.",
    "", "Thank you!"].join("\n");
}
function renderEquipment() {
  const box = $("#equipmentList"); if (!box) return;
  if (!Array.isArray(store.equipment)) store.equipment = [];
  const d = equipmentData();
  const sum = $("#equipmentSummary");
  if (sum) sum.textContent = d.overdue.length ? `${d.overdue.length} overdue`
    : d.out.length ? `${d.out.length} out · ${d.available} available`
    : d.all.length ? `${d.all.length} available` : "None yet";
  box.innerHTML = d.all.length ? d.all.map((x) => {
    const dd = daysUntil(x.dueBack);
    const status = !x.holder ? '<span class="badge good">Available</span>'
      : dd !== null && dd < 0 ? `<span class="badge warn">Overdue ${-dd}d · with ${esc(x.holder)}</span>`
      : dd === 0 ? `<span class="badge warn">Due back today · with ${esc(x.holder)}</span>`
      : `<span class="badge">With ${esc(x.holder)}${x.dueBack ? ` · due ${esc(x.dueBack)}` : ""}</span>`;
    return `<article class="item">
     <div class="row"><h3>${esc(x.name)}</h3>
     <button class="delete" type="button" data-del="equipment:${x.id}">Delete</button></div>
     <p>${status}${x.category ? `<span class="badge">${esc(x.category)}</span>` : ""}${x.condition && x.condition !== "Good" ? `<span class="badge warn">${esc(x.condition)}</span>` : ""}</p>
     <p class="muted">${x.home ? `Kept at ${esc(x.home)}` : "No home location set"}${x.holder && x.lentOn ? ` · lent ${esc(x.lentOn)}` : ""}${!x.holder && x.lastReturned ? ` · last returned ${esc(x.lastReturned)}` : ""}${x.note ? `<br>${esc(x.note)}` : ""}</p>
     ${x.holder ? `<div class="button-row">
       <button class="btn small-btn" type="button" data-equip-return="${x.id}">Returned</button>
       <button class="btn small-btn" type="button" data-equip-remind="${x.id}">Copy reminder</button>
       <button class="btn small-btn" type="button" data-equip-extend="${x.id}">Extend 7 days</button>
     </div>` : `<div class="lend-row">
       <input id="equip-holder-${esc(x.id)}" list="memberNames" placeholder="Lend to (one person)" aria-label="Lend ${esc(x.name)} to">
       <input id="equip-due-${esc(x.id)}" type="date" aria-label="Due back date for ${esc(x.name)}">
       <button class="btn small-btn" type="button" data-equip-lend="${x.id}">Lend</button>
     </div>`}
    </article>`;
  }).join("") : emptyState("No equipment tracked yet", " Add the camera, banner and projector above — then every loan has a name and a due date.");
}
$("#equipmentForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = String(f.get("name") || "").trim();
  if (!name) { showToast("Name the item first"); return; }
  if (!Array.isArray(store.equipment)) store.equipment = [];
  store.equipment.unshift({ id: uid(), name,
    category: String(f.get("category") || "").trim(),
    home: String(f.get("home") || "").trim(),
    condition: String(f.get("condition") || "Good"),
    note: String(f.get("note") || "").trim(),
    holder: "", lentOn: "", dueBack: "", lastReturned: "" });
  save("equipment", store.equipment);
  logActivity(`Equipment added: ${name}`, "club", false);
  e.target.reset(); renderAll();
  showToast(`${name} added — lend it with a name and due date`);
});

/* Recruitment funnel */
const APPLICANT_STAGES = ["Applied", "Shortlisted", "Interview", "Selected", "Joined", "Not this time"];
const applicantStage = (a) => APPLICANT_STAGES.includes(a && a.stage) ? a.stage : "Applied";
function applicantData() {
  const all = [...arrOf("applicants")].sort((a, b) =>
    (APPLICANT_STAGES.indexOf(applicantStage(a)) - APPLICANT_STAGES.indexOf(applicantStage(b))) ||
    String(a.appliedOn || "9999").localeCompare(String(b.appliedOn || "9999")));
  const counts = {};
  APPLICANT_STAGES.forEach((s) => { counts[s] = all.filter((a) => applicantStage(a) === s).length; });
  const stale = all.filter((a) => ["Applied", "Shortlisted"].includes(applicantStage(a)) &&
    daysSince(a.appliedOn) !== null && daysSince(a.appliedOn) >= 7);
  const active = all.filter((a) => !["Joined", "Not this time"].includes(applicantStage(a)));
  return { all, counts, stale, active };
}
function applicantText(a) {
  const club = profile && profile.club ? profile.club : "our club";
  const first = String(a.name || "").trim().split(/\s+/)[0];
  const stage = applicantStage(a);
  const lines = [`Hello ${first},`, ""];
  if (stage === "Interview" || stage === "Shortlisted") {
    lines.push(`Thank you for applying to ${club}${a.wing ? ` (${a.wing})` : ""}. We liked your application and would love to meet you.`);
    lines.push("", a.interviewOn ? `Your interview is on ${a.interviewOn}. Please reply to confirm, and tell us if that time does not work.` : "Could we meet for a short interview this week? Please share a time that suits you.");
  } else if (stage === "Selected" || stage === "Joined") {
    lines.push(`Great news — welcome to ${club}${a.wing ? `, ${a.wing} team` : ""}! We are happy to have you with us.`);
    lines.push("", "Your buddy will say hello soon, and your first small task is coming this week. Please ask us anything — no question is too small.");
  } else if (stage === "Not this time") {
    lines.push(`Thank you for applying to ${club}. We had many strong applications this round and could not take everyone.`);
    lines.push("", "Please come to our open events, and do apply again next recruitment — we would love to see you there.");
  } else {
    lines.push(`Thank you for applying to ${club}${a.wing ? ` (${a.wing})` : ""}. We have your application and will reply within this week.`);
  }
  lines.push("", `Warm regards,${a.owner ? `\n${a.owner}` : ""}\n${club}`);
  return lines.join("\n");
}
function renderApplicants() {
  const box = $("#applicantList"); if (!box) return;
  if (!Array.isArray(store.applicants)) store.applicants = [];
  const d = applicantData();
  const sum = $("#applicantSummary");
  if (sum) sum.textContent = d.stale.length ? `${d.stale.length} waiting 7d+`
    : d.active.length ? `${d.active.length} in pipeline` : d.all.length ? `${d.all.length} tracked` : "None yet";
  const funnel = $("#applicantFunnel");
  if (funnel) funnel.innerHTML = d.all.length ? APPLICANT_STAGES
    .map((s) => `<span class="chip ${d.counts[s] ? "active" : ""}">${esc(s)} · ${d.counts[s] || 0}</span>`).join("") : "";
  const nextLabel = { "Applied": "Shortlist", "Shortlisted": "Invite to interview", "Interview": "Select", "Selected": "Mark joined", "Joined": "", "Not this time": "Reopen" };
  box.innerHTML = d.all.length ? d.all.map((a) => {
    const st = applicantStage(a);
    const age = daysSince(a.appliedOn);
    const staleBadge = d.stale.includes(a) ? `<span class="badge warn">Waiting ${age}d — reply soon</span>` : "";
    return `<article class="item">
     <div class="row"><h3>${esc(a.name)}</h3>
     <button class="delete" type="button" data-del="applicants:${a.id}">Delete</button></div>
     <p><span class="badge ${st === "Joined" || st === "Selected" ? "good" : ""}">${esc(st)}</span>${staleBadge}${a.wing ? `<span class="badge">${esc(a.wing)}</span>` : ""}</p>
     <p class="muted">Applied ${esc(a.appliedOn || "—")}${a.owner ? ` · ${esc(a.owner)} follows up` : " · nobody owns follow-up yet"}${a.interviewOn ? ` · interview ${esc(a.interviewOn)}` : ""}${a.note ? `<br>${esc(a.note)}` : ""}</p>
     ${["Shortlisted", "Interview"].includes(st) ? `<div class="lend-row">
       <input id="applicant-interview-${esc(a.id)}" type="date" value="${esc(a.interviewOn || "")}" aria-label="Interview date for ${esc(a.name)}">
       <button class="btn small-btn" type="button" data-applicant-interview="${a.id}">Set interview date</button>
     </div>` : ""}
     <div class="button-row">
       ${nextLabel[st] ? `<button class="btn small-btn" type="button" data-applicant-next="${a.id}">${nextLabel[st]}</button>` : ""}
       ${["Selected", "Joined"].includes(st) && !a.memberId ? `<button class="btn small-btn" type="button" data-applicant-member="${a.id}">Add as member</button>` : ""}
       ${a.memberId ? '<span class="badge good">Member added ✓</span>' : ""}
       <button class="btn small-btn" type="button" data-applicant-copy="${a.id}">Copy message</button>
       ${!["Joined", "Not this time"].includes(st) ? `<button class="btn small-btn" type="button" data-applicant-reject="${a.id}">Not this time</button>` : ""}
     </div></article>`;
  }).join("") : emptyState("No applicants yet", " Recruitment open? Add each applicant here so nobody is forgotten.");
}
$("#applicantForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = String(f.get("name") || "").trim();
  if (!name) { showToast("Name the applicant first"); return; }
  if (!Array.isArray(store.applicants)) store.applicants = [];
  store.applicants.unshift({ id: uid(), name,
    wing: String(f.get("wing") || "").trim(),
    owner: String(f.get("owner") || "").trim(),
    appliedOn: String(f.get("appliedOn") || "") || todayISO(),
    note: String(f.get("note") || "").trim(),
    stage: "Applied", interviewOn: "", memberId: "" });
  save("applicants", store.applicants);
  logActivity(`Applicant added: ${name}`, "members", false);
  e.target.reset(); renderAll();
  showToast(`${name} in the pipeline — reply within the week`);
});

/* Reimbursement claims */
const CLAIM_STATUSES = ["Submitted", "Approved", "Paid", "Rejected"];
const claimStatus = (c) => CLAIM_STATUSES.includes(c && c.status) ? c.status : "Submitted";
function claimData() {
  const rank = (c) => ({ "Submitted": 0, "Approved": 1, "Paid": 2, "Rejected": 3 })[claimStatus(c)];
  const all = [...arrOf("claims")].sort((a, b) =>
    (rank(a) - rank(b)) || String(a.submittedOn || "9999").localeCompare(String(b.submittedOn || "9999")));
  const open = all.filter((c) => ["Submitted", "Approved"].includes(claimStatus(c)));
  const waiting = all.filter((c) => claimStatus(c) === "Submitted");
  const approved = all.filter((c) => claimStatus(c) === "Approved");
  const stale = open.filter((c) => daysSince(c.submittedOn) !== null && daysSince(c.submittedOn) >= 7);
  const sumOf = (rows) => rows.reduce((a, c) => a + Number(c.amount || 0), 0);
  return { all, open, waiting, approved, stale,
    waitingAmount: sumOf(waiting), approvedAmount: sumOf(approved),
    paidAmount: sumOf(all.filter((c) => claimStatus(c) === "Paid")) };
}
function claimText(c) {
  const club = profile && profile.club ? profile.club : "our club";
  return [`Reimbursement claim — ${club}`, "",
    `${c.who} spent ${fmtMoney(c.amount)} on: ${c.what}`,
    c.spentOn ? `Spent on: ${c.spentOn}` : "",
    `Receipt: ${c.receipt || "not stated"}${c.receiptNote ? ` (${c.receiptNote})` : ""}`,
    `Status: ${claimStatus(c)}${c.submittedOn ? ` · submitted ${c.submittedOn}` : ""}`,
    "", "Please approve or pay when you can. Thank you!"].filter(Boolean).join("\n");
}
function claimsSummaryText() {
  const d = claimData();
  const club = profile && profile.club ? profile.club : "our club";
  const lines = [`Open reimbursement claims — ${club}`, ""];
  if (!d.open.length) lines.push("No open claims. Everyone is paid back.");
  d.open.forEach((c) => lines.push(`- [${claimStatus(c)}] ${c.what} — ${c.who}, ${fmtMoney(c.amount)}${c.spentOn ? `, spent ${c.spentOn}` : ""} · ${c.receipt || "receipt?"}`));
  if (d.open.length) lines.push("", `Still to approve: ${fmtMoney(d.waitingAmount)} · approved, still to pay: ${fmtMoney(d.approvedAmount)}`);
  lines.push("", "Full list is in Campus Klub → Club → Reimbursement claims.");
  return lines.join("\n");
}
function renderClaims() {
  const box = $("#claimList"); if (!box) return;
  if (!Array.isArray(store.claims)) store.claims = [];
  const d = claimData();
  const sum = $("#claimSummary");
  if (sum) sum.textContent = d.stale.length ? `${d.stale.length} waiting 7d+`
    : d.open.length ? `${d.open.length} open` : d.all.length ? "All settled" : "None yet";
  const totals = $("#claimTotals");
  if (totals) totals.innerHTML = d.all.length
    ? `<div class="mini-stat"><strong>${fmtMoney(d.waitingAmount)}</strong><span>To approve</span></div><div class="mini-stat"><strong>${fmtMoney(d.approvedAmount)}</strong><span>To pay</span></div><div class="mini-stat"><strong>${fmtMoney(d.paidAmount)}</strong><span>Paid back</span></div>` : "";
  box.innerHTML = d.all.length ? d.all.map((c) => {
    const st = claimStatus(c);
    const age = daysSince(c.submittedOn);
    return `<article class="item">
     <div class="row"><h3>${esc(c.what)}</h3>
     <button class="delete" type="button" data-del="claims:${c.id}">Delete</button></div>
     <p><span class="badge ${st === "Paid" ? "good" : st === "Rejected" ? "warn" : ""}">${esc(st)}</span><span class="badge">${fmtMoney(c.amount)}</span>${c.receipt === "No receipt" ? '<span class="badge warn">No receipt</span>' : `<span class="badge">${esc(c.receipt || "Receipt?")}</span>`}${d.stale.includes(c) ? `<span class="badge warn">Waiting ${age}d</span>` : ""}</p>
     <p class="muted">${esc(c.who)}${c.spentOn ? ` · spent ${esc(c.spentOn)}` : ""}${c.submittedOn ? ` · submitted ${esc(c.submittedOn)}` : ""}${c.paidOn ? ` · paid ${esc(c.paidOn)}` : ""}${c.receiptNote ? `<br>${esc(c.receiptNote)}` : ""}</p>
     <div class="button-row">
       ${st === "Submitted" ? `<button class="btn small-btn" type="button" data-claim-approve="${c.id}">Approve</button>
       <button class="btn small-btn" type="button" data-claim-reject="${c.id}">Reject</button>` : ""}
       ${st === "Approved" ? `<button class="btn small-btn" type="button" data-claim-pay="${c.id}">Mark paid + add to Budget</button>` : ""}
       ${st === "Rejected" ? `<button class="btn small-btn" type="button" data-claim-reopen="${c.id}">Reopen</button>` : ""}
       ${st !== "Paid" ? `<button class="btn small-btn" type="button" data-claim-copy="${c.id}">Copy claim</button>` : ""}
     </div></article>`;
  }).join("") : emptyState("No claims yet", " Spent your own money for the club? Log it here before the receipt is lost.");
}
$("#claimForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const who = String(f.get("who") || "").trim();
  const what = String(f.get("what") || "").trim();
  const amount = Number(f.get("amount") || 0);
  if (!who || !what || !(amount > 0)) { showToast("Who, what for, and how much?"); return; }
  if (!Array.isArray(store.claims)) store.claims = [];
  const receipt = String(f.get("receipt") || "Receipt photo saved");
  store.claims.unshift({ id: uid(), who, what, amount,
    spentOn: String(f.get("spentOn") || "") || todayISO(),
    receipt, receiptNote: String(f.get("receiptNote") || "").trim(),
    status: "Submitted", submittedOn: todayISO(), paidOn: "", budgetId: "" });
  save("claims", store.claims);
  logActivity(`Claim submitted: ${what} (${fmtMoney(amount)})`, "club", false);
  e.target.reset(); renderAll();
  showToast(receipt === "No receipt"
    ? "Claim logged — find the receipt, most clubs cannot pay without one"
    : "Claim submitted — treasurer can approve it here");
});
$("#copyClaimsBtn")?.addEventListener("click", async (e) => {
  await shareOrCopy(claimsSummaryText(), e.currentTarget, "Open claims copied. Paste for the treasurer");
});

document.addEventListener("click", async (e) => {
  const equipOf = (id) => arrOf("equipment").find((x) => x.id === id);
  const lend = e.target.closest("[data-equip-lend]");
  if (lend) {
    const x = equipOf(lend.dataset.equipLend); if (!x) return;
    const holder = String($(`#equip-holder-${CSS.escape(x.id)}`)?.value || "").trim();
    const due = String($(`#equip-due-${CSS.escape(x.id)}`)?.value || "");
    if (!holder) { showToast("Who is taking it? A name, always"); return; }
    if (!due) { showToast("Set a due-back date — no date, no chase, no return"); return; }
    x.holder = holder; x.lentOn = todayISO(); x.dueBack = due;
    save("equipment", store.equipment);
    logActivity(`Equipment lent: ${x.name} to ${holder}`, "club", false);
    renderAll(); showToast(`${x.name} with ${holder}, due back ${due}`); return;
  }
  const ret = e.target.closest("[data-equip-return]");
  if (ret) {
    const x = equipOf(ret.dataset.equipReturn); if (!x) return;
    const holder = x.holder;
    x.holder = ""; x.lentOn = ""; x.dueBack = ""; x.lastReturned = todayISO();
    save("equipment", store.equipment);
    logActivity(`Equipment returned: ${x.name} (${holder})`, "club", false);
    renderAll(); showToast(`${x.name} is back. Thank you, ${holder}`); return;
  }
  const extend = e.target.closest("[data-equip-extend]");
  if (extend) {
    const x = equipOf(extend.dataset.equipExtend); if (!x) return;
    const base = x.dueBack && x.dueBack > todayISO() ? new Date(x.dueBack + "T00:00:00") : new Date();
    base.setDate(base.getDate() + 7);
    x.dueBack = todayISO(base);
    save("equipment", store.equipment);
    renderAll(); showToast(`${x.name} extended — due back ${x.dueBack}`); return;
  }
  const equipRemind = e.target.closest("[data-equip-remind]");
  if (equipRemind) {
    const x = equipOf(equipRemind.dataset.equipRemind); if (!x) return;
    await shareOrCopy(equipmentReminderText(x), equipRemind, "Reminder copied. Paste in WhatsApp or Messenger"); return;
  }
  const appOf = (id) => arrOf("applicants").find((a) => a.id === id);
  const appNext = e.target.closest("[data-applicant-next]");
  if (appNext) {
    const a = appOf(appNext.dataset.applicantNext); if (!a) return;
    const st = applicantStage(a);
    a.stage = st === "Not this time" ? "Applied"
      : APPLICANT_STAGES[Math.min(APPLICANT_STAGES.indexOf(st) + 1, APPLICANT_STAGES.indexOf("Joined"))];
    save("applicants", store.applicants);
    logActivity(`Applicant ${a.name}: ${a.stage}`, "members", false);
    renderAll(); showToast(`${a.name} → ${a.stage}`); return;
  }
  const appReject = e.target.closest("[data-applicant-reject]");
  if (appReject) {
    const a = appOf(appReject.dataset.applicantReject); if (!a) return;
    a.stage = "Not this time";
    save("applicants", store.applicants);
    renderAll(); showToast(`${a.name} marked Not this time — copy the kind message`); return;
  }
  const appInterview = e.target.closest("[data-applicant-interview]");
  if (appInterview) {
    const a = appOf(appInterview.dataset.applicantInterview); if (!a) return;
    const date = String($(`#applicant-interview-${CSS.escape(a.id)}`)?.value || "");
    if (!date) { showToast("Pick the interview date first"); return; }
    a.interviewOn = date; if (applicantStage(a) === "Shortlisted") a.stage = "Interview";
    save("applicants", store.applicants);
    renderAll(); showToast(`Interview with ${a.name} on ${date}`); return;
  }
  const appMember = e.target.closest("[data-applicant-member]");
  if (appMember) {
    const a = appOf(appMember.dataset.applicantMember); if (!a || a.memberId) return;
    if (!Array.isArray(store.members)) store.members = [];
    const member = { id: uid(), name: a.name, gender: "other", wing: a.wing || "General",
      role: "Member", email: "", phone: "", gbPhone: false,
      joined: todayISO(), welcomeSent: "", buddy: "", firstTask: "", quietCheckedOn: "" };
    store.members.unshift(member);
    a.memberId = member.id; a.stage = "Joined";
    save("members", store.members); save("applicants", store.applicants);
    logActivity(`Member added from recruitment: ${a.name}`, "members", false);
    renderAll(); showToast(`${a.name} added as member — welcome tracker started`); return;
  }
  const appCopy = e.target.closest("[data-applicant-copy]");
  if (appCopy) {
    const a = appOf(appCopy.dataset.applicantCopy); if (!a) return;
    await shareOrCopy(applicantText(a), appCopy, "Message copied. Paste in WhatsApp or Messenger"); return;
  }
  const claimOf = (id) => arrOf("claims").find((c) => c.id === id);
  const setClaim = (c, status, toast) => {
    c.status = status;
    save("claims", store.claims);
    logActivity(`Claim ${status.toLowerCase()}: ${c.what}`, "club", false);
    renderAll(); showToast(toast);
  };
  const approve = e.target.closest("[data-claim-approve]");
  if (approve) { const c = claimOf(approve.dataset.claimApprove); if (c) setClaim(c, "Approved", "Approved — mark paid when the money moves"); return; }
  const reject = e.target.closest("[data-claim-reject]");
  if (reject) { const c = claimOf(reject.dataset.claimReject); if (c) setClaim(c, "Rejected", "Rejected — tell them why, kindly"); return; }
  const reopen = e.target.closest("[data-claim-reopen]");
  if (reopen) { const c = claimOf(reopen.dataset.claimReopen); if (c) { c.submittedOn = todayISO(); setClaim(c, "Submitted", "Claim reopened"); } return; }
  const pay = e.target.closest("[data-claim-pay]");
  if (pay) {
    const c = claimOf(pay.dataset.claimPay); if (!c || claimStatus(c) === "Paid") return;
    c.status = "Paid"; c.paidOn = todayISO();
    if (!c.budgetId) {
      if (!Array.isArray(store.budget)) store.budget = [];
      const entry = { id: uid(), title: `Reimbursement: ${c.what} (${c.who})`,
        kind: "Expense", category: "Reimbursement", amount: Number(c.amount || 0), date: c.paidOn };
      store.budget.unshift(entry); c.budgetId = entry.id;
      save("budget", store.budget);
    }
    save("claims", store.claims);
    logActivity(`Claim paid: ${c.what} (${fmtMoney(c.amount)})`, "club", false);
    renderAll(); showToast(`Paid ${fmtMoney(c.amount)} to ${c.who} — added to Budget`); return;
  }
  const claimCopy = e.target.closest("[data-claim-copy]");
  if (claimCopy) {
    const c = claimOf(claimCopy.dataset.claimCopy); if (!c) return;
    await shareOrCopy(claimText(c), claimCopy, "Claim copied. Paste for the treasurer"); return;
  }
});

/* ---------- v3.12 feedback, alumni, certificates ----------
   Research: clubs skip post-event feedback or ask too late --
   response rates collapse after 24-48 hours, and without it
   they cannot justify budgets or know what to fix (myunivent
   campus-events feedback guide; clubsurvey.net post-event
   survey guide). Fix: log each response fast, average +
   response rate vs checked-in attendance, copy-ready ask
   while fresh, recent events with zero/few responses surface
   in Needs attention. Alumni drift out of reach after
   graduation (spreadsheets, personal contacts); passive
   directories sit idle and cold messages go unanswered, so
   the useful bits are what each alum is open to and a
   last-contacted nudge (plademy alumni use-case; gradnet
   alumni mentorship guide). Certificates: "issue
   certificates" as a checklist line loses who got theirs,
   and name-spelling errors force reprints -- so names exactly
   as printed, a spelling-checked flag, and Pending -> Printed
   -> Issued. All three are normal synced/exported collections
   (empty in the seed, like dues). No phone numbers are stored
   in any of them; alumni are never named in the group nudge. */

const eventById = (id) => arrOf("events").find((e) => e.id === id);
function fillEventSelect(sel, emptyLabel) {
  if (!sel) return;
  const cur = sel.value;
  const events = [...arrOf("events")].sort((a, b) =>
    String(b.date || "").localeCompare(String(a.date || "")));
  sel.innerHTML = (emptyLabel ? `<option value="">${esc(emptyLabel)}</option>` : "") +
    events.map((e) => `<option value="${esc(e.id)}">${esc(e.name)}${e.date ? " · " + esc(e.date) : ""}</option>`).join("");
  if (cur && events.some((e) => e.id === cur)) sel.value = cur;
}

/* Post-event feedback */
function feedbackData() {
  const all = arrOf("feedback");
  const groups = new Map();
  all.forEach((r) => {
    const key = r.eventId || ("name:" + (r.eventName || "Event"));
    if (!groups.has(key)) {
      const ev = r.eventId ? eventById(r.eventId) : null;
      groups.set(key, { key, eventId: r.eventId || "", event: ev || null,
        eventName: (ev && ev.name) || r.eventName || "Event",
        eventDate: (ev && ev.date) || "", rows: [] });
    }
    groups.get(key).rows.push(r);
  });
  const list = [...groups.values()].map((g) => {
    const ratings = g.rows.map((r) => Number(r.rating)).filter((n) => n >= 1 && n <= 5);
    const came = g.event ? (g.event.attendance || []).length : 0;
    return { ...g, count: g.rows.length,
      avg: ratings.length ? Math.round(ratings.reduce((a, b) => a + b, 0) / ratings.length * 10) / 10 : null,
      came, rate: came ? Math.min(100, Math.round(g.rows.length / came * 100)) : null,
      again: { Yes: g.rows.filter((r) => r.again === "Yes").length,
        Maybe: g.rows.filter((r) => r.again === "Maybe").length,
        No: g.rows.filter((r) => r.again === "No").length } };
  }).sort((a, b) => String(b.eventDate || "").localeCompare(String(a.eventDate || "")));
  /* Ask while fresh: held today or in the last 14 days, with no
     responses, or under 30% of a known checked-in crowd. */
  const needsAsk = arrOf("events")
    .filter((e) => { const d = daysUntil(e.date); return d !== null && d <= 0 && d >= -14; })
    .map((e) => {
      const g = list.find((x) => x.eventId === e.id);
      const came = (e.attendance || []).length;
      const count = g ? g.count : 0;
      return { event: e, count, came, rate: came ? Math.min(100, Math.round(count / came * 100)) : null };
    })
    .filter((x) => x.count === 0 || (x.came >= 5 && x.rate < 30))
    .sort((a, b) => String(b.event.date).localeCompare(String(a.event.date)));
  return { all, groups: list, needsAsk };
}
function feedbackAskText(eventName, eventDate) {
  const club = profile && profile.club ? profile.club : "our club";
  return [`Hi everyone, thank you for coming to ${eventName}${eventDate ? ` (${eventDate})` : ""}!`, "",
    `Two minutes of feedback helps ${club} do better next time:`,
    "1. Overall, how was it? (1-5)",
    "2. What was the best part?",
    "3. One thing we should improve?",
    "4. Would you attend again? (yes / maybe / no)",
    "", "Reply here or fill the form — honest answers help most. Thank you!"].join("\n");
}
function feedbackSummaryText(g) {
  const club = profile && profile.club ? profile.club : "our club";
  const lines = [`${g.eventName} — feedback summary (${club})`, "",
    `${g.count} response${g.count === 1 ? "" : "s"}${g.came ? ` from ${g.came} checked in (${g.rate}% response rate)` : ""}`,
    g.avg !== null ? `Average rating: ${g.avg} / 5` : "Average rating: —",
    `Would attend again: ${g.again.Yes} yes · ${g.again.Maybe} maybe · ${g.again.No} no`];
  const best = g.rows.map((r) => String(r.best || "").trim()).filter(Boolean);
  const improve = g.rows.map((r) => String(r.improve || "").trim()).filter(Boolean);
  if (best.length) lines.push("", "Best parts:", ...best.map((b) => `- ${b}`));
  if (improve.length) lines.push("", "Improve next time:", ...improve.map((b) => `- ${b}`));
  return lines.join("\n");
}
function renderFeedback() {
  const box = $("#feedbackList"); if (!box) return;
  if (!Array.isArray(store.feedback)) store.feedback = [];
  fillEventSelect($("#feedbackEventSelect"), arrOf("events").length ? "" : "Add an event first");
  const d = feedbackData();
  const sum = $("#feedbackSummary");
  if (sum) sum.textContent = d.needsAsk.length ? `${d.needsAsk.length} to ask`
    : d.all.length ? `${d.all.length} responses` : "None yet";
  const askCards = d.needsAsk.filter((x) => x.count === 0).map((x) => {
    const dd = -daysUntil(x.event.date);
    return `<article class="item">
     <div class="row"><h3>${esc(x.event.name)}</h3><span class="badge warn">${dd === 0 ? "Held today" : dd === 1 ? "Yesterday" : dd + "d ago"} · no feedback yet</span></div>
     <p class="muted">Ask now — replies collapse after 24–48 hours.${x.came ? ` ${x.came} checked in.` : ""}</p>
     <div class="button-row"><button class="btn small-btn" type="button" data-feedback-ask="${esc(x.event.id)}">Copy ask message</button></div>
    </article>`;
  }).join("");
  const groupCards = d.groups.map((g) => `<article class="item">
     <div class="row"><h3>${esc(g.eventName)}</h3><span class="badge ${g.avg !== null && g.avg >= 4 ? "good" : g.avg !== null && g.avg < 3 ? "warn" : ""}">${g.avg !== null ? g.avg + " / 5" : "No ratings"}</span></div>
     <p class="muted">${g.count} response${g.count === 1 ? "" : "s"}${g.came ? ` · ${g.rate}% of ${g.came} checked in` : " · tick attendance on the event to see the response rate"} · again: ${g.again.Yes} yes, ${g.again.Maybe} maybe, ${g.again.No} no</p>
     ${g.rows.map((r) => `<p class="muted small">${"★".repeat(Math.max(0, Math.min(5, Number(r.rating) || 0)))}${r.best ? ` Best: ${esc(r.best)}` : ""}${r.improve ? ` · Improve: ${esc(r.improve)}` : ""}${r.again ? ` · Again: ${esc(r.again)}` : ""}
       <button class="delete" type="button" data-del="feedback:${esc(r.id)}">Delete</button></p>`).join("")}
     <div class="button-row">
       <button class="btn small-btn" type="button" data-feedback-summary="${esc(g.key)}">Copy summary</button>
       <button class="btn small-btn" type="button" data-feedback-ask-group="${esc(g.key)}">Copy ask message</button>
     </div>
    </article>`).join("");
  box.innerHTML = (askCards + groupCards) ||
    emptyState("No feedback yet", " After an event, copy the ask message the same day and log responses here.");
}
$("#feedbackForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const ev = eventById(String(f.get("eventId") || ""));
  if (!ev) { showToast("Pick the event first — add it above if needed"); return; }
  if (!Array.isArray(store.feedback)) store.feedback = [];
  store.feedback.unshift({ id: uid(), eventId: ev.id, eventName: ev.name,
    rating: Math.max(1, Math.min(5, Number(f.get("rating") || 5))),
    best: String(f.get("best") || "").trim(),
    improve: String(f.get("improve") || "").trim(),
    again: ["Yes", "Maybe", "No"].includes(f.get("again")) ? f.get("again") : "Yes",
    date: todayISO() });
  save("feedback", store.feedback);
  logActivity(`Feedback logged: ${ev.name}`, "events", false);
  e.target.reset(); renderAll();
  const g = feedbackData().groups.find((x) => x.eventId === ev.id);
  showToast(g ? `${ev.name}: ${g.count} response${g.count === 1 ? "" : "s"}, average ${g.avg}/5` : "Response logged");
});

/* Alumni / mentor directory */
const ALUMNI_OPEN_TO = ["Mentor", "Speak", "Judge", "Sponsor", "Advise"];
let alumniFilter = "All";
function alumniData() {
  const all = [...arrOf("alumni")].sort((a, b) =>
    String(a.lastContacted || "0000").localeCompare(String(b.lastContacted || "0000")) ||
    String(a.name || "").localeCompare(String(b.name || "")));
  /* Quiet nudge only: never contacted and added a month ago,
     or not contacted in 6+ months. Fresh additions never nag. */
  const stale = all.filter((a) => {
    if (a.lastContacted) { const s = daysSince(a.lastContacted); return s !== null && s >= 180; }
    const added = daysSince(a.addedOn);
    return added !== null && added >= 30;
  });
  return { all, stale };
}
function alumniText(a) {
  const club = profile && profile.club ? profile.club : "our club";
  const first = String(a.name || "").trim().split(/\s+/)[0];
  const open = (a.openTo || []).map((x) => x.toLowerCase());
  const ask = open.includes("speak") ? "speak at one of our sessions"
    : open.includes("judge") ? "judge one of our competitions"
    : open.includes("mentor") ? "mentor a few of our members"
    : open.includes("sponsor") ? "support one of our events"
    : open.includes("advise") ? "advise us on a plan we are shaping"
    : "share your experience with our members";
  return [`Hello ${first},`, "",
    `Warm greetings from ${club}${a.batch ? ` — your juniors from ${a.batch} still talk about your time here` : ""}.`,
    a.nowDoing ? `We heard you are now ${a.nowDoing} — congratulations!` : "",
    `Would you be open to ${ask}${a.expertise ? `, especially around ${a.expertise}` : ""}? We will keep it short, plan around your time, and handle all the organising.`,
    "", "No pressure at all if this season is busy — a hello back would already make our day.",
    "", `With gratitude,\n${club}`].filter(Boolean).join("\n");
}
function renderAlumni() {
  const box = $("#alumniList"); if (!box) return;
  if (!Array.isArray(store.alumni)) store.alumni = [];
  const d = alumniData();
  const sum = $("#alumniSummary");
  if (sum) sum.textContent = d.stale.length ? `${Math.min(d.stale.length, 5)} to say hello to`
    : d.all.length ? `${d.all.length} in directory` : "None yet";
  const chips = $("#alumniChips");
  if (chips) chips.innerHTML = ["All", ...ALUMNI_OPEN_TO].map((s) =>
    `<button type="button" class="chip ${alumniFilter === s ? "active" : ""}" data-alumni-filter="${s}">${s === "All" ? "All" : "Open to " + s.toLowerCase()}</button>`).join("");
  const q = String($("#alumniSearch")?.value || "").trim().toLowerCase();
  const rows = d.all.filter((a) =>
    (alumniFilter === "All" || (a.openTo || []).includes(alumniFilter)) &&
    (!q || [a.name, a.batch, a.nowDoing, a.expertise, (a.openTo || []).join(" ")]
      .join(" ").toLowerCase().includes(q)));
  box.innerHTML = rows.length ? rows.map((a) => {
    const since = a.lastContacted ? daysSince(a.lastContacted) : null;
    const stale = d.stale.includes(a);
    return `<article class="item">
     <div class="row"><h3>${esc(a.name)}</h3>
     <button class="delete" type="button" data-del="alumni:${esc(a.id)}">Delete</button></div>
     <p>${(a.openTo || []).map((s) => `<span class="badge good">Open to ${esc(s.toLowerCase())}</span>`).join("")}${a.batch ? `<span class="badge">${esc(a.batch)}</span>` : ""}${stale ? `<span class="badge warn">${a.lastContacted ? "Not contacted in 6+ months" : "Never contacted"}</span>` : ""}</p>
     <p class="muted">${a.nowDoing ? `Now: ${esc(a.nowDoing)}` : "Now doing not noted"}${a.expertise ? `<br>Expertise: ${esc(a.expertise)}` : ""}${a.contactNote ? `<br>Reach via: ${esc(a.contactNote)}` : ""}<br>${a.lastContacted ? `Last contacted ${esc(a.lastContacted)}${since !== null && since > 0 ? ` (${since}d ago)` : " (today)"}` : "Never contacted yet"}</p>
     <div class="button-row">
       <button class="btn small-btn" type="button" data-alumni-copy="${esc(a.id)}">Copy intro / ask</button>
       <button class="btn small-btn" type="button" data-alumni-contacted="${esc(a.id)}">Mark contacted today</button>
     </div></article>`;
  }).join("") : emptyState(d.all.length ? "No match" : "No alumni yet",
    d.all.length ? " Clear the search or filter." : " Add graduates above — what they do now, and what they are open to.");
}
$("#alumniForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = String(f.get("name") || "").trim();
  if (!name) { showToast("Name the alumnus first"); return; }
  if (!Array.isArray(store.alumni)) store.alumni = [];
  store.alumni.unshift({ id: uid(), name,
    batch: String(f.get("batch") || "").trim(),
    nowDoing: String(f.get("nowDoing") || "").trim(),
    expertise: String(f.get("expertise") || "").trim(),
    openTo: f.getAll("openTo").filter((s) => ALUMNI_OPEN_TO.includes(s)),
    contactNote: String(f.get("contactNote") || "").trim(),
    lastContacted: String(f.get("lastContacted") || ""),
    addedOn: todayISO() });
  save("alumni", store.alumni);
  logActivity(`Alumnus added: ${name}`, "members", false);
  e.target.reset(); renderAll();
  showToast(`${name} in the directory — a warm hello beats a cold ask later`);
});
$("#alumniSearch")?.addEventListener("input", renderAlumni);

/* Certificate tracker */
const CERT_STATUSES = ["Pending", "Printed", "Issued"];
const certStatus = (c) => CERT_STATUSES.includes(c && c.status) ? c.status : "Pending";
function certData() {
  const all = [...arrOf("certificates")].map((c) => {
    const ev = c.eventId ? eventById(c.eventId) : null;
    return { ...c, eventName: (ev && ev.name) || c.eventName || "",
      eventDate: (ev && ev.date) || c.eventDate || "" };
  }).sort((a, b) =>
    (CERT_STATUSES.indexOf(certStatus(a)) - CERT_STATUSES.indexOf(certStatus(b))) ||
    String(a.eventName).localeCompare(String(b.eventName)) ||
    String(a.name || "").localeCompare(String(b.name || "")));
  const counts = {};
  CERT_STATUSES.forEach((s) => { counts[s] = all.filter((c) => certStatus(c) === s).length; });
  const ready = all.filter((c) => certStatus(c) === "Printed");
  /* Actionable only: not issued a week after the event, or
     still pending with spelling unchecked after a few days --
     a fresh bulk add must not flood Needs attention. */
  const stale = all.filter((c) => {
    if (certStatus(c) === "Issued") return false;
    const sinceEvent = c.eventDate ? daysSince(c.eventDate) : null;
    if (sinceEvent !== null && sinceEvent >= 7) return true;
    const age = daysSince(c.createdOn);
    return certStatus(c) === "Pending" && !c.spellingChecked && age !== null && age >= 3;
  });
  return { all, counts, ready, stale };
}
function certsReadyText() {
  const d = certData();
  const club = profile && profile.club ? profile.club : "our club";
  if (!d.ready.length) return [`Certificates — ${club}`, "",
    d.all.length ? "None are printed and ready yet. We will share the list as soon as they are."
      : "No certificates tracked yet."].join("\n");
  const lines = [`Certificates ready to collect — ${club}`, ""];
  [...new Set(d.ready.map((c) => c.eventName || "Event"))].forEach((evName) => {
    lines.push(evName + ":");
    d.ready.filter((c) => (c.eventName || "Event") === evName)
      .forEach((c) => lines.push(`- ${c.name} (${c.type})`));
    lines.push("");
  });
  lines.push("Please collect yours from the club, and tell us at once if your name is spelled wrong — we will reprint it.");
  return lines.join("\n");
}
function renderCertificates() {
  const box = $("#certList"); if (!box) return;
  if (!Array.isArray(store.certificates)) store.certificates = [];
  fillEventSelect($("#certEventSelect"), "Pick an event (or type below)");
  const d = certData();
  const sum = $("#certSummary");
  if (sum) sum.textContent = d.stale.length ? `${d.stale.length} waiting`
    : d.ready.length ? `${d.ready.length} ready to collect`
    : d.all.length ? `${d.counts.Issued} of ${d.all.length} issued` : "None yet";
  const totals = $("#certTotals");
  if (totals) totals.innerHTML = d.all.length
    ? CERT_STATUSES.map((s) => `<div class="mini-stat"><strong>${d.counts[s]}</strong><span>${s}</span></div>`).join("") : "";
  box.innerHTML = d.all.length ? d.all.map((c) => {
    const st = certStatus(c);
    return `<article class="item">
     <div class="row"><h3>${esc(c.name)}</h3>
     <button class="delete" type="button" data-del="certificates:${esc(c.id)}">Delete</button></div>
     <p><span class="badge ${st === "Issued" ? "good" : st === "Printed" ? "" : "warn"}">${esc(st)}</span><span class="badge">${esc(c.type)}</span>${c.eventName ? `<span class="badge">${esc(c.eventName)}</span>` : ""}${c.spellingChecked ? '<span class="badge good">Spelling checked ✓</span>' : '<span class="badge warn">Spelling not checked</span>'}</p>
     <p class="muted">${c.eventDate ? `Event ${esc(c.eventDate)} · ` : ""}added ${esc(c.createdOn || "—")}${c.issuedOn ? ` · issued ${esc(c.issuedOn)}` : ""}</p>
     <div class="button-row">
       ${!c.spellingChecked && st !== "Issued" ? `<button class="btn small-btn" type="button" data-cert-spelling="${esc(c.id)}">Spelling checked ✓</button>` : ""}
       ${st === "Pending" ? `<button class="btn small-btn" type="button" data-cert-next="${esc(c.id)}" ${c.spellingChecked ? "" : 'title="Check the spelling first"'}>Mark printed</button>` : ""}
       ${st === "Printed" ? `<button class="btn small-btn" type="button" data-cert-next="${esc(c.id)}">Mark issued</button>` : ""}
       ${st === "Issued" ? `<button class="btn small-btn" type="button" data-cert-reopen="${esc(c.id)}">Reopen</button>` : ""}
     </div></article>`;
  }).join("") : emptyState("No certificates tracked yet", " Add names above, one per line, exactly as they should print.");
}
$("#certForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const ev = eventById(String(f.get("eventId") || ""));
  const eventName = ev ? ev.name : String(f.get("eventName") || "").trim();
  const names = [...new Set(String(f.get("names") || "").split(/\n+/)
    .map((s) => s.trim()).filter(Boolean))];
  if (!names.length) { showToast("Add at least one name, exactly as printed"); return; }
  if (!eventName) { showToast("Pick the event, or type its name"); return; }
  if (!Array.isArray(store.certificates)) store.certificates = [];
  const type = ["Participation", "Winner", "Organiser", "Speaker", "Volunteer"]
    .includes(f.get("type")) ? f.get("type") : "Participation";
  const spellingChecked = !!f.get("spellingChecked");
  const fresh = names
    .filter((name) => !store.certificates.some((c) =>
      c.name.toLowerCase() === name.toLowerCase() && c.type === type &&
      ((ev && c.eventId === ev.id) || (!ev && (c.eventName || "").toLowerCase() === eventName.toLowerCase()))))
    .map((name) => ({ id: uid(), name, eventId: ev ? ev.id : "", eventName,
      eventDate: ev ? (ev.date || "") : "", type, spellingChecked,
      status: "Pending", createdOn: todayISO(), issuedOn: "" }));
  store.certificates = [...fresh, ...store.certificates];
  save("certificates", store.certificates);
  logActivity(`Certificates added: ${fresh.length} for ${eventName}`, "club", false);
  e.target.reset(); renderAll();
  showToast(fresh.length === names.length
    ? `${fresh.length} certificate${fresh.length === 1 ? "" : "s"} pending${spellingChecked ? "" : " — check spellings before printing"}`
    : `${fresh.length} added, ${names.length - fresh.length} already tracked`);
});
$("#copyCertsBtn")?.addEventListener("click", async (e) => {
  await shareOrCopy(certsReadyText(), e.currentTarget, "Ready list copied. Paste in WhatsApp or Messenger");
});

document.addEventListener("click", async (e) => {
  const fbAsk = e.target.closest("[data-feedback-ask]");
  if (fbAsk) {
    const ev = eventById(fbAsk.dataset.feedbackAsk); if (!ev) return;
    await shareOrCopy(feedbackAskText(ev.name, ev.date), fbAsk, "Ask copied — send it today, while it is fresh"); return;
  }
  const fbAskGroup = e.target.closest("[data-feedback-ask-group]");
  if (fbAskGroup) {
    const g = feedbackData().groups.find((x) => x.key === fbAskGroup.dataset.feedbackAskGroup); if (!g) return;
    await shareOrCopy(feedbackAskText(g.eventName, g.eventDate), fbAskGroup, "Ask copied. Paste in WhatsApp or Messenger"); return;
  }
  const fbSummary = e.target.closest("[data-feedback-summary]");
  if (fbSummary) {
    const g = feedbackData().groups.find((x) => x.key === fbSummary.dataset.feedbackSummary); if (!g) return;
    await shareOrCopy(feedbackSummaryText(g), fbSummary, "Feedback summary copied"); return;
  }
  const alumFilterBtn = e.target.closest("[data-alumni-filter]");
  if (alumFilterBtn) { alumniFilter = alumFilterBtn.dataset.alumniFilter; renderAlumni(); return; }
  const alumOf = (id) => arrOf("alumni").find((a) => a.id === id);
  const alumCopy = e.target.closest("[data-alumni-copy]");
  if (alumCopy) {
    const a = alumOf(alumCopy.dataset.alumniCopy); if (!a) return;
    await shareOrCopy(alumniText(a), alumCopy, "Intro copied — send it personally, not to a group"); return;
  }
  const alumContacted = e.target.closest("[data-alumni-contacted]");
  if (alumContacted) {
    const a = alumOf(alumContacted.dataset.alumniContacted); if (!a) return;
    a.lastContacted = todayISO();
    save("alumni", store.alumni);
    logActivity(`Alumnus contacted: ${a.name}`, "members", false);
    renderAll(); showToast(`${a.name} marked contacted today`); return;
  }
  const certOf = (id) => arrOf("certificates").find((c) => c.id === id);
  const certSpelling = e.target.closest("[data-cert-spelling]");
  if (certSpelling) {
    const c = certOf(certSpelling.dataset.certSpelling); if (!c) return;
    c.spellingChecked = true;
    save("certificates", store.certificates); renderAll();
    showToast(`"${c.name}" spelling checked — safe to print`); return;
  }
  const certNext = e.target.closest("[data-cert-next]");
  if (certNext) {
    const c = certOf(certNext.dataset.certNext); if (!c) return;
    if (certStatus(c) === "Pending" && !c.spellingChecked) {
      showToast("Check the spelling first — a wrong name means a reprint"); return;
    }
    c.status = certStatus(c) === "Pending" ? "Printed" : "Issued";
    if (c.status === "Issued") c.issuedOn = todayISO();
    save("certificates", store.certificates);
    logActivity(`Certificate ${c.status.toLowerCase()}: ${c.name}`, "club", false);
    renderAll(); showToast(`${c.name}: ${c.status.toLowerCase()}`); return;
  }
  const certReopen = e.target.closest("[data-cert-reopen]");
  if (certReopen) {
    const c = certOf(certReopen.dataset.certReopen); if (!c) return;
    c.status = "Printed"; c.issuedOn = "";
    save("certificates", store.certificates); renderAll();
    showToast(`${c.name} back to printed, ready to collect`); return;
  }
});

/* ---------- v3.13 venue bookings, training sessions ----------
   Clubs lose rooms because the request to admin / the department
   was verbal or buried in a chat thread and nobody followed up:
   so venue, date/time, purpose, who asked, who to ask, a status
   (To request -> Requested -> Approved / Rejected) and a follow-up
   date, with overdue follow-ups and unapproved bookings for this
   week surfacing in Needs attention, plus a polite copy-ready
   request (and follow-up) message. Members teaching members is
   the cheapest training a club has, but sessions die when no
   trainer is named or sign-ups stay invisible: topic, trainer,
   date, level, seats and sign-ups, materials, Planned -> Done,
   with trainer-less or thin sessions surfacing before the day.
   Both are normal synced/exported collections (empty in the
   seed, like dues). No phone numbers are stored in either. */

const BOOKING_STATUSES = ["To request", "Requested", "Approved", "Rejected"];
const bookingStatus = (b) => BOOKING_STATUSES.includes(b && b.status) ? b.status : "To request";
function bookingUrgentReason(b) {
  const st = bookingStatus(b);
  if (st === "Approved") return "";
  const d = daysUntil(b.date);
  if (d !== null && d >= 0 && d <= 7)
    return st === "Rejected" ? "Rejected — event this week, find another venue"
      : d === 0 ? "Not approved — needed today" : `Not approved — needed in ${d}d`;
  const f = daysUntil(b.followUp);
  if (st !== "Rejected" && f !== null && f < 0 && (d === null || d >= 0))
    return `Follow-up ${-f}d overdue`;
  return "";
}
function bookingData() {
  const mapped = [...arrOf("venueBookings")].map((b) => {
    const ev = b.eventId ? eventById(b.eventId) : null;
    return { ...b, eventName: (ev && ev.name) || b.eventName || "",
      urgentReason: bookingUrgentReason(b) };
  });
  const norm = (s) => String(s || "").trim().toLowerCase();
  mapped.forEach((b) => {
    b.clash = bookingStatus(b) !== "Rejected" && !!b.date && mapped.some((o) =>
      o.id !== b.id && bookingStatus(o) !== "Rejected" && o.date === b.date &&
      norm(o.venue) === norm(b.venue));
  });
  const all = mapped.sort((a, b) =>
    ((b.urgentReason ? 1 : 0) - (a.urgentReason ? 1 : 0)) ||
    (BOOKING_STATUSES.indexOf(bookingStatus(a)) - BOOKING_STATUSES.indexOf(bookingStatus(b))) ||
    String(a.date || "9999").localeCompare(String(b.date || "9999")));
  const counts = {};
  BOOKING_STATUSES.forEach((s) => { counts[s] = all.filter((b) => bookingStatus(b) === s).length; });
  return { all, counts, urgent: all.filter((b) => b.urgentReason) };
}
function bookingText(b) {
  const club = profile && profile.club ? profile.club : "our club";
  const when = [b.date ? `on ${b.date}` : "", b.time ? `at ${b.time}` : ""].filter(Boolean).join(" ");
  const what = b.purpose || b.eventName || "";
  const sign = [b.requestedBy || "", club].filter(Boolean).join("\n");
  if (bookingStatus(b) === "Requested") {
    return [`Hello${b.askTo ? " " + b.askTo : ""},`, "",
      `I hope you are well. I am following up on our request from ${club} to use ${b.venue}${when ? " " + when : ""}${what ? ` for ${what}` : ""}.`,
      "Could you please let us know if the booking is approved, or if another time would work better? We need to confirm the plan with our members soon.",
      "", "Thank you for your time and support.", sign].join("\n");
  }
  return [`Hello${b.askTo ? " " + b.askTo : ""},`, "",
    `I am writing from ${club} to request permission to use ${b.venue}${when ? " " + when : ""}${what ? ` for ${what}` : ""}.`,
    "We will keep the space clean and leave it exactly as we found it.",
    "Could you please let us know if the booking is approved, or if another time would work better?",
    "", "Thank you for your support.", sign].join("\n");
}
function renderVenueBookings() {
  const box = $("#venueBookingList"); if (!box) return;
  if (!Array.isArray(store.venueBookings)) store.venueBookings = [];
  fillEventSelect($("#bookingEventSelect"), "Link an event (optional)");
  const d = bookingData();
  const sum = $("#venueBookingSummary");
  if (sum) sum.textContent = d.urgent.length ? `${d.urgent.length} need${d.urgent.length === 1 ? "s" : ""} action`
    : d.all.length ? `${d.counts.Approved} of ${d.all.length} approved` : "None yet";
  const totals = $("#venueBookingTotals");
  if (totals) totals.innerHTML = d.all.length
    ? BOOKING_STATUSES.map((s) => `<div class="mini-stat"><strong>${d.counts[s]}</strong><span>${s}</span></div>`).join("") : "";
  box.innerHTML = d.all.length ? d.all.map((b) => {
    const st = bookingStatus(b);
    const f = daysUntil(b.followUp);
    return `<article class="item">
     <div class="row"><h3>${esc(b.venue)}</h3>
     <button class="delete" type="button" data-del="venueBookings:${esc(b.id)}">Delete</button></div>
     <p><span class="badge ${st === "Approved" ? "good" : st === "Rejected" || st === "To request" ? "warn" : ""}">${esc(st)}</span>${b.date ? `<span class="badge">${esc(b.date)}${b.time ? " · " + esc(b.time) : ""}</span>` : '<span class="badge warn">No date set</span>'}${b.urgentReason ? `<span class="badge warn">${esc(b.urgentReason)}</span>` : ""}${b.clash ? '<span class="badge warn">Same venue + date as another request</span>' : ""}</p>
     <p class="muted">${b.purpose || b.eventName ? `For: ${esc(b.purpose || b.eventName)}${b.purpose && b.eventName ? ` (${esc(b.eventName)})` : ""}<br>` : ""}${b.requestedBy ? `${st === "To request" ? "Will ask" : "Asked by"}: ${esc(b.requestedBy)}` : "Nobody named to ask yet"}${b.askTo ? ` · ask: ${esc(b.askTo)}` : ""}${b.requestedOn ? `<br>Requested ${esc(b.requestedOn)}` : ""}${st !== "Approved" && st !== "Rejected" && b.followUp ? `<br>Follow up by ${esc(b.followUp)}${f !== null && f < 0 ? ` (${-f}d overdue)` : f === 0 ? " (today)" : ""}` : ""}${b.notes ? `<br>${esc(b.notes)}` : ""}</p>
     <div class="button-row">
       <button class="btn small-btn" type="button" data-booking-copy="${esc(b.id)}">${st === "Requested" ? "Copy follow-up message" : "Copy request message"}</button>
       ${st === "To request" ? `<button class="btn small-btn" type="button" data-booking-next="${esc(b.id)}">Mark requested</button>` : ""}
       ${st === "Requested" ? `<button class="btn small-btn" type="button" data-booking-decide="${esc(b.id)}:Approved">Mark approved</button><button class="btn small-btn" type="button" data-booking-decide="${esc(b.id)}:Rejected">Mark rejected</button>` : ""}
       ${st === "Approved" || st === "Rejected" ? `<button class="btn small-btn" type="button" data-booking-reopen="${esc(b.id)}">Reopen</button>` : ""}
     </div></article>`;
  }).join("") : emptyState("No venue bookings tracked yet",
    " Add the room above before you ask — verbal requests are the ones that get forgotten.");
}
$("#venueBookingForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const venue = String(f.get("venue") || "").trim();
  if (!venue) { showToast("Name the venue or room first"); return; }
  const ev = eventById(String(f.get("eventId") || ""));
  const date = String(f.get("date") || "") || (ev ? (ev.date || "") : "");
  const time = String(f.get("time") || "").trim() || (ev ? (ev.time || "") : "");
  if (!Array.isArray(store.venueBookings)) store.venueBookings = [];
  const dup = store.venueBookings.some((b) => bookingStatus(b) !== "Rejected" &&
    String(b.venue || "").trim().toLowerCase() === venue.toLowerCase() &&
    (b.date || "") === date && String(b.time || "").trim().toLowerCase() === time.toLowerCase());
  if (dup) { showToast("That venue, date and time is already tracked"); return; }
  store.venueBookings.unshift({ id: uid(), venue, date, time,
    eventId: ev ? ev.id : "", eventName: ev ? ev.name : "",
    purpose: String(f.get("purpose") || "").trim(),
    requestedBy: String(f.get("requestedBy") || "").trim(),
    askTo: String(f.get("askTo") || "").trim(),
    followUp: String(f.get("followUp") || ""),
    notes: String(f.get("notes") || "").trim(),
    status: "To request", requestedOn: "", createdOn: todayISO() });
  save("venueBookings", store.venueBookings);
  logActivity(`Venue booking tracked: ${venue}`, "events", false);
  e.target.reset(); renderAll();
  showToast(date ? `${venue} tracked — copy the request message and send it`
    : `${venue} tracked — add a date so reminders can work`);
});

/* Training / skill-sharing sessions */
const TRAINING_LEVELS = ["All levels", "Beginner", "Intermediate", "Advanced"];
const trainingStatus = (t) => t && t.status === "Done" ? "Done" : "Planned";
const trainingAttendees = (t) => Array.isArray(t && t.attendees) ? t.attendees : [];
function trainingNeedsReason(t) {
  if (trainingStatus(t) !== "Planned") return "";
  const d = daysUntil(t.date);
  if (d !== null && d < 0) return "Date passed — mark done or move it";
  if (d === null || d > 14) return "";
  const bits = [];
  if (!String(t.trainer || "").trim()) bits.push("no trainer yet");
  if (trainingAttendees(t).length < 3) bits.push(`only ${trainingAttendees(t).length} signed up`);
  return bits.length ? `${d === 0 ? "Today" : d === 1 ? "Tomorrow" : `In ${d}d`} · ${bits.join(" · ")}` : "";
}
function trainingData() {
  const all = [...arrOf("training")].map((t) => ({ ...t, needsReason: trainingNeedsReason(t) }))
    .sort((a, b) =>
      ((trainingStatus(a) === "Done") - (trainingStatus(b) === "Done")) ||
      ((b.needsReason ? 1 : 0) - (a.needsReason ? 1 : 0)) ||
      String(a.date || "9999").localeCompare(String(b.date || "9999")));
  return { all, planned: all.filter((t) => trainingStatus(t) === "Planned"),
    done: all.filter((t) => trainingStatus(t) === "Done"),
    needs: all.filter((t) => t.needsReason) };
}
function trainingText(t) {
  const club = profile && profile.club ? profile.club : "our club";
  const seats = Number(t.seats) || 0;
  const left = seats ? Math.max(0, seats - trainingAttendees(t).length) : null;
  const lines = [`Skill-sharing session — ${club}`, "",
    `${t.topic}${t.trainer ? `, with ${t.trainer}` : ""}`,
    ...([t.date, t.time, t.place].filter(Boolean).length
      ? [[t.date, t.time, t.place].filter(Boolean).join(" · ")] : []),
    `Level: ${t.level || "All levels"}${seats ? ` · ${left} of ${seats} seats left` : " · open to everyone"}`];
  if (t.materials) lines.push(`Materials: ${t.materials}`);
  lines.push("", left === 0 ? "All seats are taken — reply here to join the waiting list."
    : "Reply here to sign up. Bring a friend from the club!");
  return lines.filter((x) => x !== undefined && x !== null).join("\n");
}
function renderTraining() {
  const box = $("#trainingList"); if (!box) return;
  if (!Array.isArray(store.training)) store.training = [];
  const d = trainingData();
  const sum = $("#trainingSummary");
  if (sum) sum.textContent = d.needs.length ? `${d.needs.length} need${d.needs.length === 1 ? "s" : ""} help`
    : d.planned.length ? `${d.planned.length} planned` : d.all.length ? `${d.done.length} done` : "None yet";
  box.innerHTML = d.all.length ? d.all.map((t) => {
    const st = trainingStatus(t);
    const att = trainingAttendees(t);
    const seats = Number(t.seats) || 0;
    const full = seats > 0 && att.length >= seats;
    return `<article class="item">
     <div class="row"><h3>${esc(t.topic)}</h3>
     <button class="delete" type="button" data-del="training:${esc(t.id)}">Delete</button></div>
     <p><span class="badge ${st === "Done" ? "good" : ""}">${esc(st)}</span><span class="badge">${esc(t.level || "All levels")}</span>${t.date ? `<span class="badge">${esc(t.date)}${t.time ? " · " + esc(t.time) : ""}</span>` : '<span class="badge warn">No date set</span>'}${t.trainer ? `<span class="badge">Trainer: ${esc(t.trainer)}</span>` : '<span class="badge warn">No trainer yet</span>'}${t.needsReason ? `<span class="badge warn">${esc(t.needsReason)}</span>` : ""}${full && st === "Planned" ? '<span class="badge good">Full</span>' : ""}</p>
     <p class="muted">${t.place ? `Where: ${esc(t.place)}<br>` : ""}${att.length} signed up${seats ? ` of ${seats} seats` : ""}${t.materials ? `<br>Materials: ${/^https?:\/\//i.test(t.materials) ? `<a href="${esc(t.materials)}" target="_blank" rel="noopener">${esc(t.materials)}</a>` : esc(t.materials)}` : ""}</p>
     ${att.length ? `<p>${att.map((name, i) => `<span class="badge">${esc(name)}${st === "Planned" ? ` <button class="delete" type="button" data-training-remove="${esc(t.id)}:${i}" aria-label="Remove ${esc(name)}">×</button>` : ""}</span>`).join("")}</p>` : ""}
     ${st === "Planned" ? `<div class="button-row" style="align-items:center"><input style="flex:1;min-width:150px;width:auto" data-training-name="${esc(t.id)}" list="memberNames" placeholder="Add a sign-up" aria-label="Add a sign-up for ${esc(t.topic)}"><button class="btn small-btn" type="button" data-training-add="${esc(t.id)}">Add sign-up</button></div>` : ""}
     <div class="button-row">
       ${st === "Planned" ? `<button class="btn small-btn" type="button" data-training-copy="${esc(t.id)}">Copy announcement</button><button class="btn small-btn" type="button" data-training-done="${esc(t.id)}">Mark done</button>` : `<button class="btn small-btn" type="button" data-training-reopen="${esc(t.id)}">Reopen</button>`}
     </div></article>`;
  }).join("") : emptyState("No training sessions yet",
    " Members teaching members is the cheapest training there is — add the first session above.");
}
$("#trainingForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const topic = String(f.get("topic") || "").trim();
  if (!topic) { showToast("Name the topic first"); return; }
  if (!Array.isArray(store.training)) store.training = [];
  const attendees = [...new Set(String(f.get("attendees") || "").split(/\n+/)
    .map((s) => s.trim()).filter(Boolean))];
  const seats = Math.max(0, Math.floor(Number(f.get("seats")) || 0));
  store.training.unshift({ id: uid(), topic,
    trainer: String(f.get("trainer") || "").trim(),
    date: String(f.get("date") || ""), time: String(f.get("time") || "").trim(),
    place: String(f.get("place") || "").trim(),
    level: TRAINING_LEVELS.includes(f.get("level")) ? f.get("level") : "All levels",
    seats, attendees: seats ? attendees.slice(0, seats) : attendees,
    materials: String(f.get("materials") || "").trim(),
    status: "Planned", createdOn: todayISO(), doneOn: "" });
  save("training", store.training);
  logActivity(`Training session planned: ${topic}`, "members", false);
  e.target.reset(); renderAll();
  showToast(`${topic} planned — copy the announcement and share it`);
});
function addTrainingSignup(id) {
  const t = arrOf("training").find((x) => x.id === id); if (!t) return;
  const input = document.querySelector(`[data-training-name="${CSS.escape(id)}"]`);
  const name = String(input ? input.value : "").trim();
  if (!name) { showToast("Type a name to add the sign-up"); return; }
  if (!Array.isArray(t.attendees)) t.attendees = [];
  if (t.attendees.some((n) => n.toLowerCase() === name.toLowerCase())) {
    showToast(`${name} is already signed up`); return;
  }
  const seats = Number(t.seats) || 0;
  if (seats && t.attendees.length >= seats) {
    showToast(`All ${seats} seats are taken — add seats or keep a waiting list in Talk`); return;
  }
  t.attendees.push(name);
  save("training", store.training);
  renderAll();
  showToast(`${name} signed up for ${t.topic} (${t.attendees.length}${seats ? " of " + seats : ""})`);
}
document.addEventListener("keydown", (e) => {
  const input = e.target.closest ? e.target.closest("[data-training-name]") : null;
  if (input && e.key === "Enter") { e.preventDefault(); addTrainingSignup(input.dataset.trainingName); }
});
document.addEventListener("click", async (e) => {
  const bookingOf = (id) => arrOf("venueBookings").find((b) => b.id === id);
  const bookingCopy = e.target.closest("[data-booking-copy]");
  if (bookingCopy) {
    const b = bookingOf(bookingCopy.dataset.bookingCopy); if (!b) return;
    await shareOrCopy(bookingText(b), bookingCopy,
      bookingStatus(b) === "Requested" ? "Follow-up copied — send it to admin today"
        : "Request copied — send it to admin, then Mark requested");
    return;
  }
  const bookingNext = e.target.closest("[data-booking-next]");
  if (bookingNext) {
    const b = bookingOf(bookingNext.dataset.bookingNext); if (!b) return;
    b.status = "Requested"; b.requestedOn = todayISO();
    if (!b.followUp) {
      const d = new Date(); d.setDate(d.getDate() + 3);
      b.followUp = todayISO(d);
    }
    save("venueBookings", store.venueBookings);
    logActivity(`Venue requested: ${b.venue}`, "events", false);
    renderAll(); showToast(`${b.venue} requested — follow up by ${b.followUp}`); return;
  }
  const bookingDecide = e.target.closest("[data-booking-decide]");
  if (bookingDecide) {
    const [id, decision] = bookingDecide.dataset.bookingDecide.split(":");
    const b = bookingOf(id); if (!b || !["Approved", "Rejected"].includes(decision)) return;
    b.status = decision; b.decidedOn = todayISO();
    save("venueBookings", store.venueBookings);
    logActivity(`Venue ${decision.toLowerCase()}: ${b.venue}`, "events", false);
    renderAll();
    showToast(decision === "Approved" ? `${b.venue} approved — tell the team`
      : `${b.venue} rejected — track another venue above`);
    return;
  }
  const bookingReopen = e.target.closest("[data-booking-reopen]");
  if (bookingReopen) {
    const b = bookingOf(bookingReopen.dataset.bookingReopen); if (!b) return;
    b.status = bookingStatus(b) === "Approved" ? "Requested" : "To request";
    b.decidedOn = "";
    save("venueBookings", store.venueBookings); renderAll();
    showToast(`${b.venue} back to ${b.status.toLowerCase()}`); return;
  }
  const trainingOf = (id) => arrOf("training").find((t) => t.id === id);
  const trainingCopy = e.target.closest("[data-training-copy]");
  if (trainingCopy) {
    const t = trainingOf(trainingCopy.dataset.trainingCopy); if (!t) return;
    await shareOrCopy(trainingText(t), trainingCopy, "Announcement copied. Paste in WhatsApp or Messenger");
    return;
  }
  const trainingAdd = e.target.closest("[data-training-add]");
  if (trainingAdd) { addTrainingSignup(trainingAdd.dataset.trainingAdd); return; }
  const trainingRemove = e.target.closest("[data-training-remove]");
  if (trainingRemove) {
    const [id, idx] = trainingRemove.dataset.trainingRemove.split(":");
    const t = trainingOf(id); if (!t || !Array.isArray(t.attendees)) return;
    const removed = t.attendees.splice(Number(idx), 1)[0];
    save("training", store.training); renderAll();
    showToast(removed ? `${removed} removed from ${t.topic}` : "Sign-up removed"); return;
  }
  const trainingDone = e.target.closest("[data-training-done]");
  if (trainingDone) {
    const t = trainingOf(trainingDone.dataset.trainingDone); if (!t) return;
    t.status = "Done"; t.doneOn = todayISO();
    save("training", store.training);
    logActivity(`Training done: ${t.topic}`, "members", false);
    renderAll();
    showToast(trainingAttendees(t).length
      ? `${t.topic} done — ${trainingAttendees(t).length} attended. Thank ${t.trainer || "the trainer"} in Shout-outs`
      : `${t.topic} done`);
    return;
  }
  const trainingReopen = e.target.closest("[data-training-reopen]");
  if (trainingReopen) {
    const t = trainingOf(trainingReopen.dataset.trainingReopen); if (!t) return;
    t.status = "Planned"; t.doneOn = "";
    save("training", store.training); renderAll();
    showToast(`${t.topic} back to planned`); return;
  }
});

/* ---------- v3.14 guest speakers, event-day checklist, skill directory ----------
   Guest speakers are lost in chat threads: who invited them, did they
   reply, are they confirmed, was a thank-you sent. One pipeline —
   To invite -> Invited -> Replied -> Confirmed -> Thanked (or
   Declined) — with a named owner, a follow-up date, and copy-ready
   invite / follow-up / thank-you messages. Event day fails on small
   things (no HDMI adapter, dead mic, slides on one laptop), so each
   event can carry a room/AV/tech checklist with an owner, ticked off
   on the day and copyable for the team chat. Clubs also keep asking
   "who can design / host / do spreadsheets?" in the group chat: the
   skill directory answers from the member list, searchable by skill.
   Speakers and day checklists are normal synced/exported collections
   (empty in the seed); skills live on the member record. No phone
   numbers are stored or shown in any of the three. */

const SPEAKER_STATUSES = ["To invite", "Invited", "Replied", "Confirmed", "Thanked", "Declined"];
function speakerStatus(s) {
  return SPEAKER_STATUSES.includes(s && s.status) ? s.status : "To invite";
}
function speakerUrgentReason(s) {
  const st = speakerStatus(s);
  if (st === "Thanked" || st === "Declined") return "";
  const d = daysUntil(s.date);
  const missing = speakerMaterials(s).missing;
  if (st === "Confirmed" && missing.length && d !== null && d >= 0 && d <= 14)
    return `Materials missing: ${missing.map((x) => x.label.toLowerCase()).join(", ")} — event ${d === 0 ? "today" : "in " + d + "d"}`;
  const md = daysUntil(s.materialsDue);
  if ((st === "Confirmed" || st === "Replied") && missing.length && md !== null && md < 0 && (d === null || d >= 0))
    return `Materials ${-md}d overdue: ${missing.map((x) => x.label.toLowerCase()).join(", ")}`;
  if (st === "Confirmed" && d !== null && d < 0) return "Event passed — send the thank-you";
  if (st !== "Confirmed" && d !== null && d >= 0 && d <= 14)
    return d === 0 ? "Not confirmed — event today" : `Not confirmed — event in ${d}d`;
  const f = daysUntil(s.followUp);
  if (f !== null && f < 0 && (d === null || d >= 0)) return `Follow-up ${-f}d overdue`;
  return "";
}
function speakerData() {
  const all = [...arrOf("speakers")].map((s) => {
    const ev = s.eventId ? eventById(s.eventId) : null;
    return { ...s, eventName: (ev && ev.name) || s.eventName || "",
      urgentReason: speakerUrgentReason(s) };
  }).sort((a, b) =>
    ((b.urgentReason ? 1 : 0) - (a.urgentReason ? 1 : 0)) ||
    (SPEAKER_STATUSES.indexOf(speakerStatus(a)) - SPEAKER_STATUSES.indexOf(speakerStatus(b))) ||
    String(a.date || "9999").localeCompare(String(b.date || "9999")));
  const counts = {};
  SPEAKER_STATUSES.forEach((s) => { counts[s] = all.filter((x) => speakerStatus(x) === s).length; });
  return { all, counts, urgent: all.filter((s) => s.urgentReason),
    open: all.filter((s) => !["Thanked", "Declined"].includes(speakerStatus(s))) };
}
function speakerText(s, kind) {
  const club = profile && profile.club ? profile.club : "our club";
  const when = [s.date ? `on ${s.date}` : "", s.time ? `at ${s.time}` : "",
    s.venue ? `at ${s.venue}` : ""].filter(Boolean).join(" ");
  const what = [s.topic ? `speak on ${s.topic}` : "speak to our members",
    s.eventName ? `at ${s.eventName}` : ""].filter(Boolean).join(" ");
  const sign = [s.owner || "", club].filter(Boolean).join("\n");
  if (kind === "thanks") {
    return [`Dear ${s.name},`, "",
      `Thank you for ${s.topic ? `speaking on ${s.topic}` : "speaking"}${s.eventName ? ` at ${s.eventName}` : ""} with ${club}. Our members learned a lot from you, and we are grateful for your time.`,
      "We would love to welcome you again at a future programme.",
      "", "With thanks,", sign].join("\n");
  }
  if (speakerStatus(s) === "Invited" || speakerStatus(s) === "Replied") {
    return [`Hello ${s.name},`, "",
      `I hope you are well. I am following up on our invitation from ${club} to ${what}${when ? " " + when : ""}.`,
      "Could you please let us know if you can join us, or if another time would work better? We are finalising the programme soon and would love to include you.",
      "", "Thank you for considering it.", sign].join("\n");
  }
  return [`Hello ${s.name},`, "",
    `I am writing from ${club} to invite you to ${what}${when ? " " + when : ""}.`,
    "Our members would really value hearing from you. We will handle the room, slides setup and audience — you just bring your experience.",
    "Could you please let us know if you are available, or if another time would work better?",
    "", "Thank you for considering it.", sign].join("\n");
}
function renderSpeakers() {
  const box = $("#speakerList"); if (!box) return;
  if (!Array.isArray(store.speakers)) store.speakers = [];
  fillEventSelect($("#speakerEventSelect"), "Link an event (optional)");
  const d = speakerData();
  const sum = $("#speakerSummary");
  if (sum) sum.textContent = d.urgent.length ? `${d.urgent.length} need${d.urgent.length === 1 ? "s" : ""} action`
    : d.open.length ? `${d.counts.Confirmed} confirmed · ${d.open.length} open`
    : d.all.length ? "All thanked" : "None yet";
  const totals = $("#speakerTotals");
  if (totals) totals.innerHTML = d.all.length
    ? SPEAKER_STATUSES.map((s) => `<div class="mini-stat"><strong>${d.counts[s]}</strong><span>${s}</span></div>`).join("") : "";
  const nextLabel = { "To invite": "Mark invited", "Invited": "Mark replied",
    "Replied": "Mark confirmed", "Confirmed": "Mark thanked" };
  box.innerHTML = d.all.length ? d.all.map((s) => {
    const st = speakerStatus(s);
    const f = daysUntil(s.followUp);
    return `<article class="item">
     <div class="row"><h3>${esc(s.name)}</h3>
     <button class="delete" type="button" data-del="speakers:${esc(s.id)}">Delete</button></div>
     <p><span class="badge ${st === "Confirmed" || st === "Thanked" ? "good" : st === "Declined" || st === "To invite" ? "warn" : ""}">${esc(st)}</span>${s.date ? `<span class="badge">${esc(s.date)}${s.time ? " · " + esc(s.time) : ""}</span>` : '<span class="badge warn">No date set</span>'}${s.urgentReason ? `<span class="badge warn">${esc(s.urgentReason)}</span>` : ""}</p>
     <p class="muted">${s.org ? `${esc(s.org)}<br>` : ""}${s.topic ? `Topic: ${esc(s.topic)}<br>` : ""}${s.eventName ? `For: ${esc(s.eventName)}${s.venue ? " · " + esc(s.venue) : ""}<br>` : s.venue ? `Where: ${esc(s.venue)}<br>` : ""}${s.owner ? `${st === "To invite" ? "Will invite" : "Invited by"}: ${esc(s.owner)}` : "Nobody named to invite yet"}${s.contactNote ? ` · reach via ${esc(s.contactNote)}` : ""}${s.invitedOn ? `<br>Invited ${esc(s.invitedOn)}` : ""}${!["Confirmed", "Thanked", "Declined"].includes(st) && s.followUp ? `<br>Follow up by ${esc(s.followUp)}${f !== null && f < 0 ? ` (${-f}d overdue)` : f === 0 ? " (today)" : ""}` : ""}${s.thankedOn ? `<br>Thanked ${esc(s.thankedOn)}` : ""}${s.notes ? `<br>${esc(s.notes)}` : ""}</p>
     ${st !== "Declined" ? (() => { const mat = speakerMaterials(s); return `
     <p><span class="badge ${mat.missing.length ? "warn" : "good"}">Materials ${mat.done} of 4</span>${s.materialsDue ? `<span class="badge">Needed by ${esc(s.materialsDue)}</span>` : ""}</p>
     <div class="progress-line" role="img" aria-label="${mat.done} of 4 speaker materials received"><i style="width:${mat.done * 25}%"></i></div>
     <div>${SPEAKER_MATERIALS.map(([key, label]) => `<button type="button" class="check-task ${mat.got[key] ? "done" : ""}" data-speaker-material="${esc(s.id)}:${key}" aria-pressed="${!!mat.got[key]}"><span class="box">${mat.got[key] ? svgIcon("check") : ""}</span><span>${esc(label)}${mat.got[key] ? " — received" : ""}</span></button>`).join("")}</div>
     ${s.bioText ? `<p class="muted"><strong>Bio:</strong> ${esc(s.bioText)}</p>` : ""}`; })() : ""}
     <div class="button-row">
       ${st !== "Declined" && st !== "Thanked" && speakerMaterials(s).missing.length ? `<button class="btn small-btn" type="button" data-speaker-materials="${esc(s.id)}">Copy materials request</button>` : ""}
       ${st === "Confirmed" || st === "Thanked" ? `<button class="btn small-btn" type="button" data-speaker-thanks="${esc(s.id)}">Copy thank-you message</button>`
         : st !== "Declined" ? `<button class="btn small-btn" type="button" data-speaker-invite="${esc(s.id)}">${st === "To invite" ? "Copy invite message" : "Copy follow-up message"}</button>` : ""}
       ${nextLabel[st] ? `<button class="btn small-btn" type="button" data-speaker-next="${esc(s.id)}">${nextLabel[st]}</button>` : ""}
       ${st !== "Thanked" && st !== "Declined" ? `<button class="btn small-btn" type="button" data-speaker-decline="${esc(s.id)}">Mark declined</button>` : ""}
       ${st === "Declined" || st === "Thanked" ? `<button class="btn small-btn" type="button" data-speaker-reopen="${esc(s.id)}">Reopen</button>` : ""}
     </div></article>`;
  }).join("") : emptyState("No guest speakers tracked yet",
    " Add the speaker above before you invite them — invitations buried in chat are the ones nobody follows up.");
}
$("#speakerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const name = String(f.get("name") || "").trim();
  if (!name) { showToast("Name the speaker first"); return; }
  const ev = eventById(String(f.get("eventId") || ""));
  if (!Array.isArray(store.speakers)) store.speakers = [];
  const dup = store.speakers.some((s) => speakerStatus(s) !== "Declined" &&
    String(s.name || "").trim().toLowerCase() === name.toLowerCase() &&
    (s.eventId || "") === (ev ? ev.id : ""));
  if (dup) { showToast(`${name} is already tracked for that event`); return; }
  store.speakers.unshift({ id: uid(), name,
    org: String(f.get("org") || "").trim(),
    topic: String(f.get("topic") || "").trim(),
    eventId: ev ? ev.id : "", eventName: ev ? ev.name : "",
    date: String(f.get("date") || "") || (ev ? (ev.date || "") : ""),
    time: String(f.get("time") || "").trim() || (ev ? (ev.time || "") : ""),
    venue: String(f.get("venue") || "").trim() || (ev ? (ev.venue || "") : ""),
    owner: String(f.get("owner") || "").trim(),
    contactNote: String(f.get("contactNote") || "").trim(),
    followUp: String(f.get("followUp") || ""),
    materialsDue: String(f.get("materialsDue") || ""),
    bioText: String(f.get("bioText") || "").trim(),
    materials: { bio: !!String(f.get("bioText") || "").trim(), photo: false, consent: false, slides: false },
    notes: String(f.get("notes") || "").trim(),
    status: "To invite", invitedOn: "", thankedOn: "", createdOn: todayISO() });
  save("speakers", store.speakers);
  logActivity(`Guest speaker tracked: ${name}`, "events", false);
  e.target.reset(); renderAll();
  showToast(`${name} tracked — copy the invite message and send it`);
});

/* Event-day room / AV / tech checklist, one per event */
const DAY_ITEMS = ["Room unlocked, chairs and tables set", "Projector / screen tested",
  "Slides loaded, plus a backup copy", "Mic and sound checked",
  "Laptop charger and HDMI / adapter ready", "Water for guests and speakers",
  "Registration / attendance sheet ready", "Name cards or badges ready",
  "Photography assigned", "Recording / livestream tested (if planned)"];
function dayItems(c) { return Array.isArray(c && c.items) ? c.items : []; }
function dayChecklistData() {
  const all = [...arrOf("dayChecklists")].map((c) => {
    const ev = c.eventId ? eventById(c.eventId) : null;
    const items = dayItems(c);
    const done = items.filter((i) => i && i.done).length;
    const date = (ev && ev.date) || c.eventDate || "";
    const d = daysUntil(date);
    const urgentReason = items.length && done < items.length && d !== null && d >= 0 && d <= 1
      ? `${items.length - done} of ${items.length} still unchecked — event ${d === 0 ? "today" : "tomorrow"}` : "";
    return { ...c, items, done, date, eventName: (ev && ev.name) || c.eventName || "Event",
      venue: (ev && ev.venue) || c.venue || "", urgentReason };
  }).sort((a, b) =>
    ((b.urgentReason ? 1 : 0) - (a.urgentReason ? 1 : 0)) ||
    String(a.date || "9999").localeCompare(String(b.date || "9999")));
  return { all, urgent: all.filter((c) => c.urgentReason) };
}
function dayChecklistText(c) {
  const lines = [`Event-day checklist — ${c.eventName}${c.date ? " · " + c.date : ""}${c.venue ? " · " + c.venue : ""}`,
    c.owner ? `Owner: ${c.owner}` : "", ""];
  dayItems(c).forEach((i) => lines.push(`${i.done ? "[x]" : "[ ]"} ${i.label}`));
  lines.push("", `${c.done} of ${dayItems(c).length} done. Tick them off in Campus Klub → Events → Event-day checklist.`);
  return lines.filter((x) => x !== undefined && x !== null).join("\n");
}
function renderDayChecklists() {
  const box = $("#dayChecklistList"); if (!box) return;
  if (!Array.isArray(store.dayChecklists)) store.dayChecklists = [];
  fillEventSelect($("#dayEventSelect"), arrOf("events").length ? "" : "Add an event first");
  const d = dayChecklistData();
  const sum = $("#dayChecklistSummary");
  if (sum) sum.textContent = d.urgent.length ? `${d.urgent.length} need${d.urgent.length === 1 ? "s" : ""} action`
    : d.all.length ? `${d.all.length} checklist${d.all.length === 1 ? "" : "s"}` : "None yet";
  box.innerHTML = d.all.length ? d.all.map((c) => {
    const pct = c.items.length ? Math.round(c.done / c.items.length * 100) : 0;
    return `<article class="item">
     <div class="row"><h3>${esc(c.eventName)}</h3>
     <button class="delete" type="button" data-del="dayChecklists:${esc(c.id)}">Delete</button></div>
     <p><span class="badge ${pct === 100 ? "good" : ""}">${c.done} of ${c.items.length} done</span>${c.date ? `<span class="badge">${esc(c.date)}</span>` : ""}${c.venue ? `<span class="badge">${esc(c.venue)}</span>` : ""}${c.urgentReason ? `<span class="badge warn">${esc(c.urgentReason)}</span>` : ""}</p>
     <div class="progress-line" role="img" aria-label="${pct}% of event-day checklist done"><i style="width:${pct}%"></i></div>
     <p class="muted">${c.owner ? `Owner: ${esc(c.owner)} — one person checks the room before doors open.` : "No owner named yet — one person should own the room check."}</p>
     <div>${c.items.map((i, idx) => `<button type="button" class="check-task ${i.done ? "done" : ""}" data-day-toggle="${esc(c.id)}:${idx}" aria-pressed="${!!i.done}"><span class="box">${i.done ? svgIcon("check") : ""}</span><span>${esc(i.label)}</span></button>`).join("")}</div>
     <div class="button-row" style="align-items:center"><input style="flex:1;min-width:150px;width:auto" data-day-new="${esc(c.id)}" placeholder="Add an item, e.g. Extension cable" aria-label="Add an item for ${esc(c.eventName)}"><button class="btn small-btn" type="button" data-day-add="${esc(c.id)}">Add item</button></div>
     <div class="button-row">
       <button class="btn small-btn" type="button" data-day-copy="${esc(c.id)}">Copy checklist for the team</button>
       ${c.done ? `<button class="btn small-btn" type="button" data-day-reset="${esc(c.id)}">Untick all</button>` : ""}
     </div></article>`;
  }).join("") : emptyState("No event-day checklists yet",
    " Pick an event above — the room, projector and mic checks that save the day.");
}
$("#dayChecklistForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const ev = eventById(String(f.get("eventId") || ""));
  if (!ev) { showToast("Add an event first, then start its checklist"); return; }
  if (!Array.isArray(store.dayChecklists)) store.dayChecklists = [];
  if (store.dayChecklists.some((c) => c.eventId === ev.id)) {
    showToast(`${ev.name} already has a checklist below`); return;
  }
  const extra = [...new Set(String(f.get("extra") || "").split(/\n+/)
    .map((s) => s.trim()).filter(Boolean))]
    .filter((x) => !DAY_ITEMS.some((y) => y.toLowerCase() === x.toLowerCase()));
  store.dayChecklists.unshift({ id: uid(), eventId: ev.id, eventName: ev.name,
    eventDate: ev.date || "", venue: ev.venue || "",
    owner: String(f.get("owner") || "").trim(),
    items: [...DAY_ITEMS, ...extra].map((label) => ({ label, done: false })),
    createdOn: todayISO() });
  save("dayChecklists", store.dayChecklists);
  logActivity(`Event-day checklist started: ${ev.name}`, "events", false);
  e.target.reset(); renderAll();
  showToast(`Checklist ready for ${ev.name} — copy it to the team`);
});
function addDayItem(id) {
  const c = arrOf("dayChecklists").find((x) => x.id === id); if (!c) return;
  const input = document.querySelector(`[data-day-new="${CSS.escape(id)}"]`);
  const label = String(input ? input.value : "").trim();
  if (!label) { showToast("Type the item first"); return; }
  if (!Array.isArray(c.items)) c.items = [];
  if (c.items.some((i) => String(i.label || "").toLowerCase() === label.toLowerCase())) {
    showToast("That item is already on the list"); return;
  }
  c.items.push({ label, done: false });
  save("dayChecklists", store.dayChecklists); renderAll();
  showToast(`Added: ${label}`);
}
document.addEventListener("keydown", (e) => {
  const input = e.target.closest ? e.target.closest("[data-day-new]") : null;
  if (input && e.key === "Enter") { e.preventDefault(); addDayItem(input.dataset.dayNew); }
});

/* Member skill directory — who can help with what */
function skillList(m) {
  const raw = Array.isArray(m && m.skills) ? m.skills.join(",") : String((m && m.skills) || "");
  return [...new Set(raw.split(",").map((s) => s.trim()).filter(Boolean))];
}
function skillData() {
  const rows = arrOf("members").map((m) => ({ m, skills: skillList(m) }));
  const counts = new Map();
  rows.forEach((r) => r.skills.forEach((s) => {
    const key = s.toLowerCase();
    if (!counts.has(key)) counts.set(key, { label: s, n: 0 });
    counts.get(key).n++;
  }));
  const allSkills = [...counts.values()].sort((a, b) => b.n - a.n || a.label.localeCompare(b.label));
  return { rows, withSkills: rows.filter((r) => r.skills.length),
    without: rows.filter((r) => !r.skills.length), allSkills };
}
let skillFilter = "All";
function skillDirectoryText() {
  const club = profile && profile.club ? profile.club : "our club";
  const d = skillData();
  const lines = [`Who can help — ${club}`, ""];
  if (!d.withSkills.length) lines.push("No skills listed yet. Add them in Campus Klub → Members → Skill directory.");
  d.allSkills.forEach((s) => {
    const names = d.withSkills.filter((r) =>
      r.skills.some((x) => x.toLowerCase() === s.label.toLowerCase())).map((r) => r.m.name);
    lines.push(`${s.label}: ${names.join(", ")}`);
  });
  lines.push("", "Ask them in Talk or message them directly. Phone numbers are not included.");
  return lines.join("\n");
}
function renderSkills() {
  const box = $("#skillList"); if (!box) return;
  const d = skillData();
  const sel = $("#skillMemberSelect");
  if (sel) {
    const cur = sel.value;
    sel.innerHTML = arrOf("members").length
      ? [...arrOf("members")].sort((a, b) => String(a.name).localeCompare(String(b.name)))
        .map((m) => `<option value="${esc(m.id)}">${esc(m.name)}${skillList(m).length ? " · " + esc(skillList(m).join(", ")) : ""}</option>`).join("")
      : '<option value="">Add a member first</option>';
    if (cur && arrOf("members").some((m) => m.id === cur)) sel.value = cur;
  }
  if (skillFilter !== "All" && !d.allSkills.some((s) => s.label === skillFilter)) skillFilter = "All";
  const chips = $("#skillChips");
  if (chips) chips.innerHTML = ["All", ...d.allSkills.slice(0, 12).map((s) => s.label)]
    .map((s) => `<button type="button" class="chip ${skillFilter === s ? "active" : ""}" data-skill-filter="${esc(s)}">${esc(s)}${s === "All" ? "" : ` · ${(d.allSkills.find((x) => x.label === s) || {}).n || 0}`}</button>`).join("");
  const sum = $("#skillSummary");
  if (sum) sum.textContent = d.withSkills.length
    ? `${d.withSkills.length} of ${d.rows.length} listed` : "None yet";
  const q = String(($("#skillSearch") || {}).value || "").trim().toLowerCase();
  const rows = d.withSkills.filter((r) =>
    (skillFilter === "All" || r.skills.some((s) => s.toLowerCase() === skillFilter.toLowerCase())) &&
    (!q || [r.m.name, r.m.wing, r.m.role, r.skills.join(" "), r.m.helpNote || ""]
      .join(" ").toLowerCase().includes(q)))
    .sort((a, b) => String(a.m.name).localeCompare(String(b.m.name)));
  box.innerHTML = rows.length ? rows.map((r) => `<article class="item">
     <div class="row"><h3>${esc(r.m.name)}</h3></div>
     <p>${r.skills.map((s) => `<span class="badge good">${esc(s)}</span>`).join("")}</p>
     <p class="muted">${esc(r.m.role || "Member")}${r.m.wing ? " · " + esc(r.m.wing) : ""}${r.m.helpNote ? `<br>Happy to help with: ${esc(r.m.helpNote)}` : ""}<br>Ask in Talk or message them directly — phone numbers are not shown here.</p>
     </article>`).join("")
    : emptyState(d.withSkills.length ? "No one matches that skill yet" : "No skills listed yet",
      d.withSkills.length ? " Try another skill, or ask in Talk — someone may still help."
        : ` Add skills above${d.without.length ? ` — ${d.without.length} member${d.without.length === 1 ? "" : "s"} still unlisted` : ""}, so "who can design?" stops going to the whole group chat.`);
}
$("#skillForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const m = arrOf("members").find((x) => x.id === String(f.get("memberId") || ""));
  if (!m) { showToast("Add a member first"); return; }
  const added = [...new Set(String(f.get("skills") || "").split(",")
    .map((s) => s.trim()).filter(Boolean))];
  if (!added.length) { showToast("Type at least one skill, separated by commas"); return; }
  const merged = skillList(m);
  added.forEach((s) => {
    if (!merged.some((x) => x.toLowerCase() === s.toLowerCase())) merged.push(s);
  });
  m.skills = merged.join(", ");
  const note = String(f.get("helpNote") || "").trim();
  if (note) m.helpNote = note;
  save("members", store.members);
  logActivity(`Skills listed for ${m.name}`, "members", false);
  e.target.reset(); renderAll();
  showToast(`${m.name} can help with: ${merged.join(", ")}`);
});
$("#skillSearch")?.addEventListener("input", renderSkills);
$("#copySkillsBtn")?.addEventListener("click", async (e) => {
  await shareOrCopy(skillDirectoryText(), e.currentTarget,
    "Skill directory copied. Paste in WhatsApp or Messenger");
});
document.addEventListener("click", async (e) => {
  const speakerOf = (id) => arrOf("speakers").find((s) => s.id === id);
  const invite = e.target.closest("[data-speaker-invite]");
  if (invite) {
    const s = speakerOf(invite.dataset.speakerInvite); if (!s) return;
    await shareOrCopy(speakerText(s, "invite"), invite,
      speakerStatus(s) === "To invite" ? "Invite copied — send it, then Mark invited"
        : "Follow-up copied — send it today");
    return;
  }
  const thanks = e.target.closest("[data-speaker-thanks]");
  if (thanks) {
    const s = speakerOf(thanks.dataset.speakerThanks); if (!s) return;
    await shareOrCopy(speakerText(s, "thanks"), thanks,
      "Thank-you copied — send it while the day is fresh");
    return;
  }
  const next = e.target.closest("[data-speaker-next]");
  if (next) {
    const s = speakerOf(next.dataset.speakerNext); if (!s) return;
    const order = ["To invite", "Invited", "Replied", "Confirmed", "Thanked"];
    const i = order.indexOf(speakerStatus(s));
    if (i < 0 || i >= order.length - 1) return;
    s.status = order[i + 1];
    if (s.status === "Invited") {
      s.invitedOn = todayISO();
      if (!s.followUp) { const d = new Date(); d.setDate(d.getDate() + 5); s.followUp = todayISO(d); }
    }
    if (s.status === "Confirmed" && !s.materialsDue && s.date) {
      const d = new Date(s.date + "T00:00:00"); d.setDate(d.getDate() - 2);
      s.materialsDue = todayISO(d);
    }
    if (s.status === "Thanked") s.thankedOn = todayISO();
    save("speakers", store.speakers);
    logActivity(`Speaker ${s.status.toLowerCase()}: ${s.name}`, "events", false);
    renderAll();
    showToast(s.status === "Invited" ? `${s.name} invited — follow up by ${s.followUp}`
      : s.status === "Confirmed" ? `${s.name} confirmed — copy the materials request (bio, photo, consent, slides)`
      : s.status === "Thanked" ? `${s.name} thanked — pipeline complete`
      : `${s.name} replied — confirm the date and topic`);
    return;
  }
  const decline = e.target.closest("[data-speaker-decline]");
  if (decline) {
    const s = speakerOf(decline.dataset.speakerDecline); if (!s) return;
    s.status = "Declined"; s.declinedOn = todayISO();
    save("speakers", store.speakers); renderAll();
    showToast(`${s.name} declined — track a backup speaker above`); return;
  }
  const reopen = e.target.closest("[data-speaker-reopen]");
  if (reopen) {
    const s = speakerOf(reopen.dataset.speakerReopen); if (!s) return;
    s.status = speakerStatus(s) === "Thanked" ? "Confirmed" : "To invite";
    if (s.status === "To invite") { s.invitedOn = ""; s.followUp = ""; }
    s.thankedOn = "";
    save("speakers", store.speakers); renderAll();
    showToast(`${s.name} back to ${s.status.toLowerCase()}`); return;
  }
  const dayOf = (id) => arrOf("dayChecklists").find((c) => c.id === id);
  const toggle = e.target.closest("[data-day-toggle]");
  if (toggle) {
    const [id, idx] = toggle.dataset.dayToggle.split(":");
    const c = dayOf(id); if (!c || !Array.isArray(c.items) || !c.items[Number(idx)]) return;
    c.items[Number(idx)].done = !c.items[Number(idx)].done;
    save("dayChecklists", store.dayChecklists); renderAll();
    const done = c.items.filter((i) => i.done).length;
    if (done === c.items.length) { showToast("Room ready — every check done"); celebrate(); }
    return;
  }
  const dayAdd = e.target.closest("[data-day-add]");
  if (dayAdd) { addDayItem(dayAdd.dataset.dayAdd); return; }
  const dayCopy = e.target.closest("[data-day-copy]");
  if (dayCopy) {
    const c = dayChecklistData().all.find((x) => x.id === dayCopy.dataset.dayCopy);
    if (!c) return;
    await shareOrCopy(dayChecklistText(c), dayCopy,
      "Checklist copied. Paste in WhatsApp or Messenger");
    return;
  }
  const dayReset = e.target.closest("[data-day-reset]");
  if (dayReset) {
    const c = dayOf(dayReset.dataset.dayReset); if (!c) return;
    (c.items || []).forEach((i) => { i.done = false; });
    save("dayChecklists", store.dayChecklists); renderAll();
    showToast("Checklist unticked — ready for the next run"); return;
  }
  const skillChip = e.target.closest("[data-skill-filter]");
  if (skillChip) { skillFilter = skillChip.dataset.skillFilter; renderSkills(); return; }
});


/* ---------- v3.15 term planner, speaker materials, help requests ----------
   Research: a club year runs on fixed dates (affiliation, club fair,
   recruitment, flagship event, exams, AGM, handover) and committees
   that cope write them down once and work backwards; speaker bio and
   photo are needed weeks out for promotion, consent before recording,
   slides last — asked for in one message, reminded only about what is
   missing; and "who can help with X?" works when the request names the
   skill, the brief and a deadline, and a volunteer can claim it.
   Term milestones and help requests are normal synced/exported
   collections (empty in the seed); speaker materials live on the
   speaker record. No phone numbers are stored or shown in any of the
   three, and no copy-out includes one. */

const SPEAKER_MATERIALS = [["bio", "Short bio"], ["photo", "Photo / headshot"],
  ["consent", "Photo & recording consent"], ["slides", "Slides"]];
function speakerMaterials(s) {
  const got = {};
  SPEAKER_MATERIALS.forEach(([key]) => { got[key] = !!(s && s.materials && s.materials[key]); });
  if (s && s.bioText) got.bio = true;
  const missing = SPEAKER_MATERIALS.filter(([key]) => !got[key])
    .map(([key, label]) => ({ key, label }));
  return { got, missing, done: SPEAKER_MATERIALS.length - missing.length };
}
function speakerMaterialsText(s) {
  const club = profile && profile.club ? profile.club : "our club";
  const missing = speakerMaterials(s).missing;
  const ask = {
    bio: "a short bio (2–3 lines, third person) for the poster and programme",
    photo: "a clear photo / headshot for the poster",
    consent: "your okay to take photos and record the session for our members",
    slides: "your slides, so we can load and test them before the session"
  };
  const lines = [`Hello ${s.name},`, "",
    `Thank you for agreeing to speak${s.topic ? ` on ${s.topic}` : ""}${s.eventName ? ` at ${s.eventName}` : ""} with ${club}${s.date ? ` on ${s.date}` : ""}.`,
    "", "To prepare the poster, programme and room, could you please send:"];
  missing.forEach((m) => lines.push(`- ${ask[m.key]}`));
  lines.push("", s.materialsDue
    ? `If possible, by ${s.materialsDue} — that gives us time to design the poster and test the slides.`
    : "The bio and photo help us most first, for the poster. Slides can come closer to the day.",
    "", "Thank you again. We are looking forward to it.",
    [s.owner || "", club].filter(Boolean).join("\n"));
  return lines.join("\n");
}

/* Term / semester planner */
const TERM_PRESETS = ["Recruitment opens", "Orientation programme",
  "First general meeting", "Flagship event", "Mid-term review",
  "Budget / grant deadline", "AGM and elections", "Handover to next team"];
const TERM_STATUSES = ["Planned", "In progress", "Done", "Skipped"];
function termStatus(m) { return TERM_STATUSES.includes(m && m.status) ? m.status : "Planned"; }
function termData() {
  const all = [...arrOf("termMilestones")].map((m) => {
    const status = termStatus(m);
    const d = daysUntil(m.date);
    const open = status !== "Done" && status !== "Skipped";
    const urgentReason = !open || d === null ? ""
      : d < 0 ? `${-d}d overdue` : d === 0 ? "Target today" : d <= 7 ? `Due in ${d}d` : "";
    return { ...m, status, d, open, urgentReason };
  }).sort((a, b) =>
    ((a.open ? 0 : 1) - (b.open ? 0 : 1)) ||
    String(a.date || "9999").localeCompare(String(b.date || "9999")) ||
    String(a.title).localeCompare(String(b.title)));
  return { all, open: all.filter((m) => m.open),
    done: all.filter((m) => m.status === "Done"),
    overdue: all.filter((m) => m.open && m.d !== null && m.d < 0),
    urgent: all.filter((m) => m.urgentReason),
    next: all.find((m) => m.open && m.d !== null && m.d >= 0) || null };
}
function termCountdown(m) {
  if (m.status === "Done") return "Done";
  if (m.status === "Skipped") return "Skipped";
  if (m.d === null) return "No date set";
  if (m.d < 0) return `${-m.d}d overdue`;
  if (m.d === 0) return "Today";
  if (m.d === 1) return "Tomorrow";
  return `In ${m.d}d`;
}
function termPlanText() {
  const club = profile && profile.club ? profile.club : "Our club";
  const d = termData();
  const lines = [`Term plan — ${club}`, ""];
  if (!d.all.length) lines.push("No milestones yet. Add them in Campus Klub → Club → Term planner.");
  d.all.forEach((m) => lines.push(
    `${m.status === "Done" ? "[x]" : "[ ]"} ${m.title}${m.term ? ` (${m.term})` : ""}${m.date ? ` · ${m.date} (${termCountdown(m).toLowerCase()})` : " · date to set"}${m.owner ? ` · ${m.owner}` : " · owner to name"}${m.status === "In progress" ? " · in progress" : ""}`));
  lines.push("", "Full details in Campus Klub → Club → Term planner.");
  return lines.join("\n");
}
let termEditingId = "";
function renderTermPlanner() {
  const box = $("#termList"); if (!box) return;
  if (!Array.isArray(store.termMilestones)) store.termMilestones = [];
  const d = termData();
  const sum = $("#termSummary");
  if (sum) sum.textContent = d.overdue.length ? `${d.overdue.length} overdue`
    : d.next ? `Next: ${d.next.title} ${termCountdown(d.next).toLowerCase()}`
    : d.all.length ? `${d.done.length} of ${d.all.length} done` : "None yet";
  const totals = $("#termTotals");
  if (totals) totals.innerHTML = d.all.length
    ? [[d.all.length, "Milestones"], [d.done.length, "Done"],
       [d.open.length, "Still open"], [d.overdue.length, "Overdue"]]
      .map(([n, label]) => `<div class="mini-stat"><strong>${n}</strong><span>${label}</span></div>`).join("") : "";
  box.innerHTML = d.all.length ? d.all.map((m) => `<article class="item">
     <div class="row"><h3>${esc(m.title)}</h3>
     <button class="delete" type="button" data-del="termMilestones:${esc(m.id)}">Delete</button></div>
     <p><span class="badge ${m.status === "Done" ? "good" : m.urgentReason ? "warn" : ""}">${esc(termCountdown(m))}</span><span class="badge">${esc(m.status)}</span>${m.term ? `<span class="badge">${esc(m.term)}</span>` : ""}${m.date ? `<span class="badge">${esc(m.date)}</span>` : ""}</p>
     <p class="muted">${m.owner ? `Owner: ${esc(m.owner)}` : "No owner named yet — one person should own this."}${m.notes ? `<br>${esc(m.notes)}` : ""}</p>
     <div class="button-row">
       ${m.open ? `<button class="btn small-btn" type="button" data-term-done="${esc(m.id)}">Mark done</button>`
         : `<button class="btn small-btn" type="button" data-term-reopen="${esc(m.id)}">Reopen</button>`}
       <button class="btn small-btn" type="button" data-term-edit="${esc(m.id)}">Edit</button>
     </div></article>`).join("")
    : emptyState("No term plan yet",
      " Add the standard plan above, then set each date and owner — recruitment to handover, in one place.");
}
$("#termForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const title = String(f.get("title") || "").trim() || String(f.get("preset") || "").trim();
  if (!title) { showToast("Name the milestone first"); return; }
  if (!Array.isArray(store.termMilestones)) store.termMilestones = [];
  const fields = { title, term: String(f.get("term") || "").trim(),
    date: String(f.get("date") || ""), owner: String(f.get("owner") || "").trim(),
    status: TERM_STATUSES.includes(String(f.get("status"))) ? String(f.get("status")) : "Planned",
    notes: String(f.get("notes") || "").trim() };
  if (termEditingId) {
    const m = store.termMilestones.find((x) => x.id === termEditingId);
    if (m) Object.assign(m, fields);
    termEditingId = "";
    $("#termSubmit").textContent = "Add milestone";
    $("#termCancel").hidden = true;
    save("termMilestones", store.termMilestones);
    e.target.reset(); renderAll(); showToast(`Updated: ${title}`); return;
  }
  const dup = store.termMilestones.some((m) =>
    String(m.title || "").toLowerCase() === title.toLowerCase() &&
    String(m.term || "").toLowerCase() === fields.term.toLowerCase() &&
    termStatus(m) !== "Skipped");
  if (dup) { showToast(`${title} is already in the plan${fields.term ? " for " + fields.term : ""}`); return; }
  store.termMilestones.push({ id: uid(), ...fields, createdOn: todayISO() });
  save("termMilestones", store.termMilestones);
  logActivity(`Term milestone added: ${title}`, "club", false);
  e.target.reset(); renderAll();
  showToast(fields.date ? `${title} planned for ${fields.date}` : `${title} added — set its date when you know it`);
});
$("#termPresetBtn")?.addEventListener("click", () => {
  if (!Array.isArray(store.termMilestones)) store.termMilestones = [];
  const form = $("#termForm");
  const term = String(new FormData(form).get("term") || "").trim();
  let added = 0;
  TERM_PRESETS.forEach((title) => {
    const exists = store.termMilestones.some((m) =>
      String(m.title || "").toLowerCase() === title.toLowerCase() &&
      String(m.term || "").toLowerCase() === term.toLowerCase());
    if (!exists) {
      store.termMilestones.push({ id: uid(), title, term, date: "", owner: "",
        status: "Planned", notes: "", createdOn: todayISO() });
      added++;
    }
  });
  if (!added) { showToast("The standard plan is already there — set dates and owners below"); return; }
  save("termMilestones", store.termMilestones);
  logActivity(`Standard term plan added (${added} milestones)`, "club", false);
  renderAll();
  showToast(`${added} milestones added — now set each date and owner`);
});
$("#termCancel")?.addEventListener("click", () => {
  termEditingId = "";
  $("#termForm")?.reset();
  $("#termSubmit").textContent = "Add milestone";
  $("#termCancel").hidden = true;
});
$("#copyTermBtn")?.addEventListener("click", async (e) => {
  await shareOrCopy(termPlanText(), e.currentTarget,
    "Term plan copied. Paste in WhatsApp or Messenger");
});

/* Skill help-requests */
function helpStatus(h) {
  if (h && h.status === "Done") return "Done";
  return helpVolunteers(h).length ? "Claimed" : "Open";
}
function helpVolunteers(h) {
  return [...new Set((Array.isArray(h && h.volunteers) ? h.volunteers : [])
    .map((n) => String(n || "").trim()).filter(Boolean))];
}
function helpMatches(h) {
  const skill = String(h.skill || "").trim().toLowerCase();
  if (!skill) return [];
  return skillData().withSkills
    .filter((r) => r.skills.some((s) => {
      const x = s.toLowerCase();
      return x === skill || x.includes(skill) || skill.includes(x);
    }))
    .map((r) => r.m.name)
    .filter((n) => n !== h.requester && !helpVolunteers(h).includes(n));
}
function helpData() {
  const all = [...arrOf("helpRequests")].map((h) => {
    const volunteers = helpVolunteers(h);
    const status = helpStatus(h);
    const d = daysUntil(h.deadline);
    const urgentReason = status === "Done" || d === null ? ""
      : d < 0 ? `${-d}d past needed-by`
      : !volunteers.length && d <= 3 ? (d === 0 ? "Needed today — no volunteer yet" : `Needed in ${d}d — no volunteer yet`)
      : "";
    return { ...h, volunteers, status, d, urgentReason, matches: helpMatches(h) };
  }).sort((a, b) =>
    ((a.status === "Done" ? 1 : 0) - (b.status === "Done" ? 1 : 0)) ||
    ((b.urgentReason ? 1 : 0) - (a.urgentReason ? 1 : 0)) ||
    String(a.deadline || "9999").localeCompare(String(b.deadline || "9999")));
  return { all, open: all.filter((h) => h.status !== "Done"),
    done: all.filter((h) => h.status === "Done"),
    unclaimed: all.filter((h) => h.status === "Open"),
    urgent: all.filter((h) => h.urgentReason) };
}
function helpRequestText(h) {
  const club = profile && profile.club ? profile.club : "our club";
  return [`Help needed — ${club}`, "",
    h.title,
    h.skill ? `Skill: ${h.skill}` : "",
    h.details ? `Details: ${h.details}` : "",
    h.deadline ? `Needed by: ${h.deadline}` : "",
    h.requester ? `Asked by: ${h.requester}` : "",
    h.volunteers && h.volunteers.length ? `Helping: ${h.volunteers.join(", ")}` : "",
    "", "Can you help? Volunteer in Campus Klub → Members → Help requests, or reply here."]
    .filter((x) => x !== "").join("\n");
}
let helpFilter = "All";
let helpEditingId = "";
function renderHelpRequests() {
  const box = $("#helpList"); if (!box) return;
  if (!Array.isArray(store.helpRequests)) store.helpRequests = [];
  const d = helpData();
  const sum = $("#helpSummary");
  if (sum) sum.textContent = d.urgent.length ? `${d.urgent.length} need${d.urgent.length === 1 ? "s" : ""} a volunteer`
    : d.open.length ? `${d.open.length} open · ${d.unclaimed.length} unclaimed`
    : d.all.length ? "All done" : "None yet";
  const chips = $("#helpChips");
  if (chips) chips.innerHTML = ["All", "Open", "Claimed", "Done"]
    .map((s) => `<button type="button" class="chip ${helpFilter === s ? "active" : ""}" data-help-filter="${s}">${s}${s === "All" ? "" : ` · ${d.all.filter((h) => h.status === s).length}`}</button>`).join("");
  const rows = d.all.filter((h) => helpFilter === "All" || h.status === helpFilter);
  box.innerHTML = rows.length ? rows.map((h) => `<article class="item">
     <div class="row"><h3>${esc(h.title)}</h3>
     <button class="delete" type="button" data-del="helpRequests:${esc(h.id)}">Delete</button></div>
     <p><span class="badge ${h.status === "Done" ? "good" : h.urgentReason ? "warn" : ""}">${esc(h.status)}</span>${h.skill ? `<span class="badge good">${esc(h.skill)}</span>` : ""}${h.deadline ? `<span class="badge ${h.d !== null && h.d < 0 && h.status !== "Done" ? "warn" : ""}">Needed by ${esc(h.deadline)}</span>` : ""}${h.urgentReason ? `<span class="badge warn">${esc(h.urgentReason)}</span>` : ""}</p>
     <p class="muted">Asked by ${esc(h.requester || "a member")}${h.details ? `<br>${esc(h.details)}` : ""}${h.volunteers.length ? `<br>Helping: ${esc(h.volunteers.join(", "))}` : "<br>Nobody volunteered yet."}${h.matches.length && h.status !== "Done" ? `<br>Could help (skill directory): ${esc(h.matches.join(", "))}` : ""}${h.doneOn ? `<br>Done ${esc(h.doneOn)}` : ""}</p>
     ${h.status !== "Done" ? `<div class="button-row" style="align-items:center"><input style="flex:1;min-width:150px;width:auto" data-help-name="${esc(h.id)}" list="memberNames" placeholder="Your name" aria-label="Your name to volunteer for ${esc(h.title)}"><button class="btn small-btn" type="button" data-help-volunteer="${esc(h.id)}">I can help</button></div>` : ""}
     <div class="button-row">
       <button class="btn small-btn" type="button" data-help-copy="${esc(h.id)}">Copy request</button>
       ${h.status !== "Done" ? `<button class="btn small-btn" type="button" data-help-done="${esc(h.id)}">Mark done</button>`
         : `<button class="btn small-btn" type="button" data-help-reopen="${esc(h.id)}">Reopen</button>`}
       <button class="btn small-btn" type="button" data-help-edit="${esc(h.id)}">Edit</button>
     </div></article>`).join("")
    : emptyState(d.all.length ? "Nothing in this list" : "No help requests yet",
      d.all.length ? " Try another filter above."
        : " Post the first one above — skill, brief and deadline, so the right person can claim it.");
}
$("#helpForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const title = String(f.get("title") || "").trim();
  if (!title) { showToast("Say what you need first"); return; }
  if (!Array.isArray(store.helpRequests)) store.helpRequests = [];
  const fields = { title, skill: String(f.get("skill") || "").trim(),
    requester: String(f.get("requester") || "").trim() || (profile && profile.name) || "",
    deadline: String(f.get("deadline") || ""),
    details: String(f.get("details") || "").trim() };
  if (helpEditingId) {
    const h = store.helpRequests.find((x) => x.id === helpEditingId);
    if (h) Object.assign(h, fields);
    helpEditingId = "";
    $("#helpSubmit").textContent = "Post help request";
    $("#helpCancel").hidden = true;
    save("helpRequests", store.helpRequests);
    e.target.reset(); renderAll(); showToast(`Updated: ${title}`); return;
  }
  const dup = store.helpRequests.some((h) => helpStatus(h) !== "Done" &&
    String(h.title || "").toLowerCase() === title.toLowerCase() &&
    String(h.requester || "").toLowerCase() === fields.requester.toLowerCase());
  if (dup) { showToast("That request is already open below"); return; }
  store.helpRequests.unshift({ id: uid(), ...fields, volunteers: [],
    status: "Open", createdOn: todayISO(), doneOn: "" });
  save("helpRequests", store.helpRequests);
  logActivity(`Help requested: ${title}`, "members", false);
  e.target.reset(); renderAll();
  showToast("Posted — copy the request to the group chat so people see it");
});
$("#helpCancel")?.addEventListener("click", () => {
  helpEditingId = "";
  $("#helpForm")?.reset();
  $("#helpSubmit").textContent = "Post help request";
  $("#helpCancel").hidden = true;
});
function volunteerForHelp(id) {
  const h = arrOf("helpRequests").find((x) => x.id === id); if (!h) return;
  const input = document.querySelector(`[data-help-name="${CSS.escape(id)}"]`);
  const name = String(input ? input.value : "").trim() ||
    ((profile && profile.name) || "");
  if (!name) { showToast("Type your name first, then tap I can help"); return; }
  if (!Array.isArray(h.volunteers)) h.volunteers = [];
  if (h.volunteers.some((n) => n.toLowerCase() === name.toLowerCase())) {
    showToast(`${name} is already helping with this`); return;
  }
  h.volunteers.push(name);
  h.status = "Claimed";
  save("helpRequests", store.helpRequests);
  logActivity(`${name} volunteered: ${h.title}`, "members", false);
  renderAll();
  showToast(`Thank you, ${name} — ${h.requester || "the requester"} can see you are helping`);
}
document.addEventListener("keydown", (e) => {
  const input = e.target.closest ? e.target.closest("[data-help-name]") : null;
  if (input && e.key === "Enter") { e.preventDefault(); volunteerForHelp(input.dataset.helpName); }
});
document.addEventListener("click", async (e) => {
  const material = e.target.closest("[data-speaker-material]");
  if (material) {
    const [id, key] = material.dataset.speakerMaterial.split(":");
    const s = arrOf("speakers").find((x) => x.id === id); if (!s) return;
    if (!s.materials || typeof s.materials !== "object") s.materials = {};
    s.materials[key] = !s.materials[key];
    if (key === "bio" && !s.materials.bio) s.bioText = "";
    save("speakers", store.speakers); renderAll();
    const mat = speakerMaterials(s);
    showToast(mat.missing.length
      ? `${s.name}: materials ${mat.done} of 4 — still missing ${mat.missing.map((x) => x.label.toLowerCase()).join(", ")}`
      : `${s.name}: all materials in — poster and programme can go ahead`);
    return;
  }
  const matCopy = e.target.closest("[data-speaker-materials]");
  if (matCopy) {
    const s = speakerData().all.find((x) => x.id === matCopy.dataset.speakerMaterials);
    if (!s) return;
    await shareOrCopy(speakerMaterialsText(s), matCopy,
      "Materials request copied — it asks only for what is missing");
    return;
  }
  const termOf = (id) => arrOf("termMilestones").find((m) => m.id === id);
  const termDone = e.target.closest("[data-term-done]");
  if (termDone) {
    const m = termOf(termDone.dataset.termDone); if (!m) return;
    m.status = "Done"; m.doneOn = todayISO();
    save("termMilestones", store.termMilestones);
    logActivity(`Term milestone done: ${m.title}`, "club", false);
    renderAll(); showToast(`Done: ${m.title}`); celebrate(); return;
  }
  const termReopen = e.target.closest("[data-term-reopen]");
  if (termReopen) {
    const m = termOf(termReopen.dataset.termReopen); if (!m) return;
    m.status = "Planned"; m.doneOn = "";
    save("termMilestones", store.termMilestones); renderAll();
    showToast(`Reopened: ${m.title}`); return;
  }
  const termEdit = e.target.closest("[data-term-edit]");
  if (termEdit) {
    const m = termOf(termEdit.dataset.termEdit); if (!m) return;
    const form = $("#termForm"); if (!form) return;
    termEditingId = m.id;
    form.elements.preset.value = TERM_PRESETS.includes(m.title) ? m.title : "";
    form.elements.title.value = TERM_PRESETS.includes(m.title) ? "" : (m.title || "");
    form.elements.term.value = m.term || "";
    form.elements.date.value = m.date || "";
    form.elements.owner.value = m.owner || "";
    form.elements.status.value = termStatus(m);
    form.elements.notes.value = m.notes || "";
    $("#termSubmit").textContent = "Save milestone";
    $("#termCancel").hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
  const helpChip = e.target.closest("[data-help-filter]");
  if (helpChip) { helpFilter = helpChip.dataset.helpFilter; renderHelpRequests(); return; }
  const helpOf = (id) => arrOf("helpRequests").find((h) => h.id === id);
  const vol = e.target.closest("[data-help-volunteer]");
  if (vol) { volunteerForHelp(vol.dataset.helpVolunteer); return; }
  const helpCopy = e.target.closest("[data-help-copy]");
  if (helpCopy) {
    const h = helpData().all.find((x) => x.id === helpCopy.dataset.helpCopy);
    if (!h) return;
    await shareOrCopy(helpRequestText(h), helpCopy,
      "Request copied. Paste in WhatsApp or Messenger");
    return;
  }
  const helpDone = e.target.closest("[data-help-done]");
  if (helpDone) {
    const h = helpOf(helpDone.dataset.helpDone); if (!h) return;
    h.status = "Done"; h.doneOn = todayISO();
    save("helpRequests", store.helpRequests);
    logActivity(`Help request done: ${h.title}`, "members", false);
    renderAll();
    showToast(h.volunteers && h.volunteers.length
      ? `Done — thank ${h.volunteers.join(", ")} with a shout-out`
      : "Done — request closed");
    celebrate(); return;
  }
  const helpReopen = e.target.closest("[data-help-reopen]");
  if (helpReopen) {
    const h = helpOf(helpReopen.dataset.helpReopen); if (!h) return;
    h.status = helpVolunteers(h).length ? "Claimed" : "Open"; h.doneOn = "";
    save("helpRequests", store.helpRequests); renderAll();
    showToast(`Reopened: ${h.title}`); return;
  }
  const helpEdit = e.target.closest("[data-help-edit]");
  if (helpEdit) {
    const h = helpOf(helpEdit.dataset.helpEdit); if (!h) return;
    const form = $("#helpForm"); if (!form) return;
    helpEditingId = h.id;
    form.elements.title.value = h.title || "";
    form.elements.skill.value = h.skill || "";
    form.elements.requester.value = h.requester || "";
    form.elements.deadline.value = h.deadline || "";
    form.elements.details.value = h.details || "";
    $("#helpSubmit").textContent = "Save request";
    $("#helpCancel").hidden = false;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    return;
  }
});


/* ---------- v3.16 exam-week quiet mode, sponsor proof pack,
   per-event-type run-of-show ----------
   Research: exam weeks kill clubs quietly -- non-urgent work keeps
   landing, replies slow down with no explanation, and nobody knows
   who covers. The fix that works is planned: quiet weeks set from
   term start, one named cover lead, a slow-reply notice with a
   resume date, and one short check-in only. Sponsors renew on
   proof, not promises: one row per promise with owner, due date,
   delivered / partial / replaced / missed, and evidence, then an
   honest recap that names misses and make-goods. Event day runs
   on a run-of-show, not memory: time, action, one named owner,
   cue, materials, fallback -- and the rows differ by event type
   (workshop materials and breakouts, seminar speaker and AV,
   competition judges and scoring). All three are normal synced /
   exported collections (empty in the seed). No phone numbers are
   stored in any of them, and no copy-out includes one. */

function addDaysISO(dateStr, n) {
  if (!dateStr) return "";
  const d = new Date(dateStr + "T00:00:00");
  if (Number.isNaN(d)) return "";
  d.setDate(d.getDate() + n);
  return todayISO(d);
}

/* Club-wide quiet periods (exam weeks) */
function quietPeriodData() {
  const today = todayISO();
  const all = [...arrOf("quietPeriods")]
    .filter((q) => q.from && q.to)
    .map((q) => {
      const state = q.to < today ? "Past" : q.from <= today ? "Active now" : "Coming";
      const resume = q.resume || addDaysISO(q.to, 1);
      const tasksIn = arrOf("tasks").filter((t) =>
        !t.done && t.due && t.due >= q.from && t.due <= q.to);
      const eventsIn = arrOf("events").filter((e) =>
        e.date && e.date >= q.from && e.date <= q.to);
      const d = daysUntil(q.from);
      const urgentReason = state === "Past" ? ""
        : state === "Active now" && !q.noticeSentOn
          ? "Quiet now — slow-reply notice not sent yet"
        : state === "Coming" && d !== null && d <= 7 && !String(q.cover || "").trim()
          ? `Starts in ${d}d — no cover lead named`
        : state === "Coming" && d !== null && d <= 7 && !q.noticeSentOn
          ? `Starts in ${d}d — send the slow-reply notice`
        : "";
      return { ...q, state, resume, tasksIn, eventsIn, d, urgentReason };
    })
    .sort((a, b) => String(a.from).localeCompare(String(b.from)));
  return { all,
    active: all.filter((q) => q.state === "Active now"),
    upcoming: all.filter((q) => q.state === "Coming"),
    urgent: all.filter((q) => q.urgentReason) };
}
function quietNoticeText(q) {
  const club = profile && profile.club ? profile.club : "our club";
  const lines = [`${club} — quiet period notice`, "",
    `We are in ${q.title || "a quiet period"} from ${q.from} to ${q.to}.` +
    (q.note ? ` ${q.note}` : ""),
    "Replies will be slower than usual, and non-urgent club work is paused. " +
    "Please do not worry if a message waits a day or two.",
    q.cover ? `For anything truly urgent, please reach ${q.cover}, who is covering for the team.`
      : "For anything truly urgent, please message the club page and we will pick it up as soon as we can.",
    "",
    `We are back in full swing from ${q.resume}. Thank you for understanding — ` +
    "exams first, then we return with fresh energy."];
  return lines.join("\n");
}
function renderQuietPeriods() {
  const box = $("#quietPeriodList"); if (!box) return;
  if (!Array.isArray(store.quietPeriods)) store.quietPeriods = [];
  const d = quietPeriodData();
  const sum = $("#quietPeriodSummary");
  if (sum) sum.textContent = d.active.length ? `Quiet now until ${d.active[0].to}`
    : d.urgent.length ? `${d.urgent.length} need${d.urgent.length === 1 ? "s" : ""} setup`
    : d.upcoming.length ? `Next starts ${d.upcoming[0].from}` : "None planned";
  box.innerHTML = d.all.length ? d.all.map((q) => `<article class="item">
     <div class="row"><h3>${esc(q.title || "Quiet period")}</h3>
     <button class="delete" type="button" data-del="quietPeriods:${esc(q.id)}">Delete</button></div>
     <p><span class="badge ${q.state === "Active now" ? "warn" : q.state === "Past" ? "" : "good"}">${esc(q.state)}</span><span class="badge">${esc(q.from)} to ${esc(q.to)}</span><span class="badge">Back ${esc(q.resume)}</span>${q.urgentReason ? `<span class="badge warn">${esc(q.urgentReason)}</span>` : ""}</p>
     <p class="muted">${q.cover ? `Cover lead: ${esc(q.cover)} — urgent things go to them.` : "No cover lead named yet — one person should hold urgent things."}${q.note ? `<br>${esc(q.note)}` : ""}<br>${q.tasksIn.length} open task${q.tasksIn.length === 1 ? "" : "s"} and ${q.eventsIn.length} event${q.eventsIn.length === 1 ? "" : "s"} fall inside${q.tasksIn.length || q.eventsIn.length ? " — move them, cover them, or accept the pause" : " — the pause is clean"}.<br>Slow-reply notice: ${q.noticeSentOn ? `sent ${esc(q.noticeSentOn)}` : "not sent yet"}.</p>
     <div class="button-row">
       <button class="btn small-btn" type="button" data-quiet-copy="${esc(q.id)}">Copy slow-reply notice</button>
       <button class="btn small-btn" type="button" data-quiet-notice="${esc(q.id)}">${q.noticeSentOn ? "Notice sent — undo" : "Mark notice sent"}</button>
     </div></article>`).join("")
    : emptyState("No quiet periods planned",
      " Exams coming? Plan the pause now — dates, one cover lead, and a slow-reply notice with a resume date.");
}
$("#quietForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const from = String(f.get("from") || ""), to = String(f.get("to") || "");
  if (!from || !to) { showToast("From when, until when?"); return; }
  if (to < from) { showToast("End date must be after the start date"); return; }
  if (!Array.isArray(store.quietPeriods)) store.quietPeriods = [];
  const title = String(f.get("title") || "").trim() || "Exam week";
  const overlap = store.quietPeriods.some((q) => q.from <= to && from <= q.to);
  store.quietPeriods.unshift({ id: uid(), title, from, to,
    resume: String(f.get("resume") || "") || addDaysISO(to, 1),
    cover: String(f.get("cover") || "").trim(),
    note: String(f.get("note") || "").trim(),
    noticeSentOn: "", createdOn: todayISO() });
  save("quietPeriods", store.quietPeriods);
  logActivity(`Quiet period planned: ${title} (${from} to ${to})`, "club", false);
  e.target.reset(); renderAll();
  showToast(overlap ? "That overlaps another quiet period — both kept"
    : `${title} planned — copy the slow-reply notice before it starts`);
});

/* Sponsor deliverables proof pack */
const PROOF_STATUSES = ["Planned", "Delivered", "Partial", "Replaced", "Missed"];
function proofStatus(p) {
  return PROOF_STATUSES.includes(p && p.status) ? p.status : "Planned";
}
function proofOrg(p) {
  const partner = p && p.partnerId
    ? arrOf("partners").find((x) => x.id === p.partnerId) : null;
  return (partner && partner.org) || (p && p.org) || "Sponsor";
}
function proofData() {
  const all = [...arrOf("sponsorProof")].map((p) => {
    const status = proofStatus(p);
    const org = proofOrg(p);
    const d = daysUntil(p.due);
    const urgentReason = status === "Missed" && !String(p.makeGood || "").trim()
      ? "Missed — agree a make-good"
      : (status === "Planned" || status === "Partial") && d !== null && d < 0
        ? `${-d}d overdue`
      : (status === "Planned" || status === "Partial") && d !== null && d <= 3
        ? (d === 0 ? "Due today" : `Due in ${d}d`) : "";
    return { ...p, status, org, d, urgentReason };
  }).sort((a, b) =>
    ((b.urgentReason ? 1 : 0) - (a.urgentReason ? 1 : 0)) ||
    String(a.due || "9999").localeCompare(String(b.due || "9999")) ||
    String(a.org).localeCompare(String(b.org)));
  const orgs = [...new Set(all.map((p) => p.org))];
  const counts = {};
  PROOF_STATUSES.forEach((s) => { counts[s] = all.filter((p) => p.status === s).length; });
  return { all, orgs, counts, urgent: all.filter((p) => p.urgentReason),
    open: all.filter((p) => p.status === "Planned" || p.status === "Partial") };
}
function proofRecapText(org) {
  const club = profile && profile.club ? profile.club : "our club";
  const rows = proofData().all.filter((p) => p.org === org);
  const done = rows.filter((p) => p.status === "Delivered").length;
  const lines = [`Sponsor recap — ${org}`, `From ${club}`, "",
    `What we promised, and what happened (${done} of ${rows.length} fully delivered):`, ""];
  rows.forEach((p) => {
    lines.push(`- [${p.status}] ${p.promise}${p.event ? ` (${p.event})` : ""}` +
      `${p.evidence ? ` — proof: ${p.evidence}` : ""}` +
      `${p.status === "Missed" && p.makeGood ? ` — make-good agreed: ${p.makeGood}` : ""}` +
      `${p.status === "Replaced" && p.makeGood ? ` — replaced with: ${p.makeGood}` : ""}`);
  });
  const missed = rows.filter((p) => p.status === "Missed");
  if (missed.length) lines.push("", "We are sorry about the item" +
    (missed.length === 1 ? "" : "s") + " we missed. " +
    (missed.every((p) => String(p.makeGood || "").trim())
      ? "The make-good above is our commitment, with a named owner on our side."
      : "We would like to agree a make-good with you this week."));
  lines.push("", "Thank you for supporting our members. We would love to work with you again,",
    club);
  return lines.join("\n");
}
function renderSponsorProof() {
  const box = $("#proofList"); if (!box) return;
  if (!Array.isArray(store.sponsorProof)) store.sponsorProof = [];
  const sel = $("#proofPartnerSelect");
  if (sel) {
    const cur = sel.value;
    const partners = [...arrOf("partners")]
      .sort((a, b) => String(a.org).localeCompare(String(b.org)));
    sel.innerHTML = partners.length
      ? partners.map((p) => `<option value="${esc(p.id)}">${esc(p.org)}${p.event ? " · " + esc(p.event) : ""}</option>`).join("")
      : '<option value="">Add a sponsor above first</option>';
    if (cur && partners.some((p) => p.id === cur)) sel.value = cur;
  }
  const d = proofData();
  const sum = $("#proofSummary");
  if (sum) sum.textContent = d.urgent.length ? `${d.urgent.length} need${d.urgent.length === 1 ? "s" : ""} action`
    : d.all.length ? `${d.counts.Delivered} of ${d.all.length} delivered` : "None yet";
  const totals = $("#proofTotals");
  if (totals) totals.innerHTML = d.all.length
    ? PROOF_STATUSES.map((s) => `<div class="mini-stat"><strong>${d.counts[s]}</strong><span>${s}</span></div>`).join("") : "";
  const recapBtns = d.orgs.length
    ? `<div class="button-row">${d.orgs.map((org) =>
        `<button class="btn small-btn" type="button" data-proof-recap="${esc(org)}">Copy recap for ${esc(org)}</button>`).join("")}</div>` : "";
  box.innerHTML = recapBtns + (d.all.length ? d.all.map((p) => `<article class="item">
     <div class="row"><h3>${esc(p.promise)}</h3>
     <button class="delete" type="button" data-del="sponsorProof:${esc(p.id)}">Delete</button></div>
     <p><span class="badge ${p.status === "Delivered" ? "good" : p.urgentReason ? "warn" : ""}">${esc(p.status)}</span><span class="badge">${esc(p.org)}</span>${p.event ? `<span class="badge">${esc(p.event)}</span>` : ""}${p.due ? `<span class="badge ${p.d !== null && p.d < 0 && (p.status === "Planned" || p.status === "Partial") ? "warn" : ""}">Due ${esc(p.due)}</span>` : ""}${p.urgentReason ? `<span class="badge warn">${esc(p.urgentReason)}</span>` : ""}</p>
     <p class="muted">${p.owner ? `Owner: ${esc(p.owner)}` : "No owner named yet — one person should own this promise."}${p.evidence ? `<br>Proof: ${esc(p.evidence)}` : "<br>No proof attached yet — photo, link or note."}${p.makeGood ? `<br>Make-good / replacement: ${esc(p.makeGood)}` : ""}</p>
     <label class="muted small">Status
       <select data-proof-status="${esc(p.id)}" aria-label="Status for ${esc(p.promise)}">
         ${PROOF_STATUSES.map((s) => `<option ${s === p.status ? "selected" : ""}>${s}</option>`).join("")}
       </select></label>
     </article>`).join("")
    : emptyState("No sponsor promises tracked yet",
      " Turn each promise into one row above — owner, due date, proof — before the event, not after."));
}
$("#proofForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const promise = String(f.get("promise") || "").trim();
  if (!promise) { showToast("Write the promise first"); return; }
  const partnerId = String(f.get("partnerId") || "");
  const partner = arrOf("partners").find((x) => x.id === partnerId);
  const org = (partner && partner.org) || String(f.get("org") || "").trim();
  if (!org) { showToast("Add the sponsor above first, then track the promise"); return; }
  if (!Array.isArray(store.sponsorProof)) store.sponsorProof = [];
  const dup = store.sponsorProof.some((p) =>
    proofOrg(p).toLowerCase() === org.toLowerCase() &&
    String(p.promise || "").trim().toLowerCase() === promise.toLowerCase() &&
    proofStatus(p) !== "Missed");
  if (dup) { showToast("That promise is already tracked below"); return; }
  store.sponsorProof.unshift({ id: uid(), partnerId, org, promise,
    event: String(f.get("event") || "").trim() || (partner && partner.event) || "",
    owner: String(f.get("owner") || "").trim() || (partner && partner.owner) || "",
    due: String(f.get("due") || ""),
    status: PROOF_STATUSES.includes(String(f.get("status"))) ? String(f.get("status")) : "Planned",
    evidence: String(f.get("evidence") || "").trim(),
    makeGood: String(f.get("makeGood") || "").trim(),
    createdOn: todayISO() });
  save("sponsorProof", store.sponsorProof);
  logActivity(`Sponsor promise tracked: ${org} — ${promise}`, "pr", false);
  e.target.reset(); renderAll();
  showToast(`Promise tracked for ${org} — proof beats promises at renewal time`);
});
document.addEventListener("change", (e) => {
  const sel = e.target.closest ? e.target.closest("[data-proof-status]") : null;
  if (!sel) return;
  const p = arrOf("sponsorProof").find((x) => x.id === sel.dataset.proofStatus);
  if (!p || !PROOF_STATUSES.includes(sel.value)) return;
  p.status = sel.value;
  if (sel.value === "Delivered") p.deliveredOn = todayISO();
  save("sponsorProof", store.sponsorProof);
  logActivity(`Sponsor promise ${sel.value.toLowerCase()}: ${proofOrg(p)} — ${p.promise}`, "pr", false);
  renderAll();
  showToast(sel.value === "Missed"
    ? "Marked missed — agree a make-good and add it, honesty renews sponsors"
    : `Marked ${sel.value.toLowerCase()}: ${p.promise}`);
});

/* Per-event-type run-of-show */
const RUN_PRESETS = {
  Orientation: [
    ["09:30", "Room set, banners and registration desk ready", "", "Venue booked", "Attendance sheets, badges", "Move registration to the door"],
    ["10:00", "Doors open, welcome music, check-in starts", "", "Registration team in place", "QR check-in / attendance sheet", "Paper list if the network fails"],
    ["10:15", "Welcome and club introduction", "", "Host on stage", "Slides loaded + backup", "Host speaks without slides"],
    ["10:35", "Meet the teams / wings", "", "Each lead stands when named", "Name cards", "Skip to Q&A if running late"],
    ["11:00", "Ice-breaker / member introductions", "", "Host explains rules", "Timer on screen", "Shorten to pairs only"],
    ["11:25", "How to join, next steps, group photo", "", "Photographer ready", "Join form / QR code", "Photo at the door instead"],
    ["11:40", "Close, thank guests, room reset", "", "Host wraps up", "—", "Reset crew stays 15 minutes"]
  ],
  Workshop: [
    ["09:30", "Room set in pods, power strips and Wi-Fi tested", "", "Venue booked", "Extension cables, markers", "Pairs instead of pods"],
    ["10:00", "Registration and materials handed out", "", "Doors open", "Handouts, name badges", "Share materials link / QR"],
    ["10:10", "Welcome, goals and agenda", "", "Trainer on stage", "Slides + backup copy", "Trainer talks from handout"],
    ["10:25", "Teach block 1 with live demo", "", "Screen shared", "Demo files offline copy", "Screenshots walkthrough"],
    ["11:00", "Hands-on practice / breakout", "", "Timer visible", "Worksheets, spare laptops", "Pair up anyone stuck"],
    ["11:35", "Showcase and feedback", "", "Volunteers first", "Mic passed around", "Collect written feedback"],
    ["11:55", "Wrap-up, resources link, group photo", "", "Host closes", "Resources QR code", "Send link in the group chat"]
  ],
  Seminar: [
    ["15:30", "Room, projector, mic and recording tested", "", "Venue booked", "HDMI adapter, spare batteries", "Speaker voice only, front rows"],
    ["16:00", "Doors open, speaker welcomed, slides loaded", "", "Speaker arrives", "Speaker slides + backup", "Slides from speaker laptop"],
    ["16:10", "Host introduction and speaker bio", "", "Audience seated", "Bio printed / on screen", "Host reads short bio"],
    ["16:15", "Keynote / talk", "", "Host hands over", "Water for speaker, timer card", "5-minute warning card"],
    ["16:55", "Q&A with audience", "", "Host moderates", "Roving mic / question slips", "Questions repeated by host"],
    ["17:15", "Thank-you, crest / certificate, group photo", "", "Photographer ready", "Certificate spelling checked", "Photo after the hall clears"],
    ["17:30", "Close and room reset", "", "Host wraps up", "Feedback QR code", "Reset crew stays 15 minutes"]
  ],
  Competition: [
    ["09:00", "Judges welcomed, scoring sheets / rubric ready", "", "Judges arrive", "Rubric prints, pens, water", "Digital scoring sheet backup"],
    ["09:30", "Teams checked in, rules and order announced", "", "Registration done", "Team list, timer display", "Draw order live on stage"],
    ["10:00", "Round 1 presentations", "", "Host calls first team", "Slides collected in advance", "Team laptop + adapter"],
    ["11:30", "Break — judges deliberate, scores tallied", "", "Last team done", "Score sheet double-checked", "Second tally by another member"],
    ["12:00", "Results, prizes and certificates", "", "Host on stage", "Prizes, certificates checked", "Announce now, print later"],
    ["12:30", "Group photo, thank judges, room reset", "", "Photographer ready", "Thank-you notes for judges", "Photo at the door"]
  ],
  Social: [
    ["16:30", "Space set, music and snacks ready", "", "Venue booked", "Speaker, playlist offline", "Phone speaker, quieter corner"],
    ["17:00", "Doors open, welcome and name tags", "", "Hosts at door", "Name tags, markers", "Introductions in pairs"],
    ["17:15", "Ice-breaker game", "", "Host explains", "Game materials", "Simple two-truths round"],
    ["17:45", "Free mingle, food and photos", "", "Music up", "Photo corner / backdrop", "Candid photos only, consent noted"],
    ["18:30", "Shout-outs and next event teaser", "", "Host gathers group", "Next event poster / QR", "Announce in group chat after"],
    ["18:45", "Close, clean-up crew, lost-and-found check", "", "Hosts wrap up", "Trash bags", "Everyone takes one item out"]
  ],
  General: [
    ["30 min before", "Room unlocked, chairs, projector and mic tested", "", "Venue booked", "HDMI adapter, charger", "Move to backup room"],
    ["Doors", "Registration / attendance ready", "", "Team in place", "Attendance sheet / QR", "Paper list"],
    ["Start", "Welcome and agenda", "", "Host on stage", "Slides + backup", "Host speaks without slides"],
    ["Middle", "Main programme", "", "Host hands over", "Water for guests", "Shorten Q&A if late"],
    ["End", "Thank-you, group photo, feedback ask", "", "Photographer ready", "Feedback QR code", "Send ask in group chat"],
    ["After", "Room reset, lost-and-found, recap owner named", "", "Doors close", "Trash bags", "Reset crew stays 15 minutes"]
  ]
};
const RUN_STATUSES = ["Pending", "Confirmed", "Blocked", "Done"];
function runRows(sheet) { return Array.isArray(sheet && sheet.rows) ? sheet.rows : []; }
function runSheetData() {
  const all = [...arrOf("runSheets")].map((sheet) => {
    const ev = sheet.eventId ? eventById(sheet.eventId) : null;
    const rows = runRows(sheet);
    const date = (ev && ev.date) || sheet.eventDate || "";
    const d = daysUntil(date);
    const blocked = rows.filter((r) => r.status === "Blocked").length;
    const pending = rows.filter((r) => !r.status || r.status === "Pending").length;
    const noOwner = rows.filter((r) => !String(r.owner || "").trim()).length;
    const done = rows.filter((r) => r.status === "Done" || r.status === "Confirmed").length;
    const urgentReason = d !== null && d >= 0 && d <= 1 && rows.length &&
      (blocked || pending || noOwner)
      ? `${blocked ? blocked + " blocked · " : ""}${pending} unconfirmed · ${noOwner} without an owner — event ${d === 0 ? "today" : "tomorrow"}`
      : "";
    return { ...sheet, rows, date, d, blocked, pending, noOwner, done,
      eventName: (ev && ev.name) || sheet.eventName || "Event",
      venue: (ev && ev.venue) || sheet.venue || "", urgentReason };
  }).sort((a, b) =>
    ((b.urgentReason ? 1 : 0) - (a.urgentReason ? 1 : 0)) ||
    String(a.date || "9999").localeCompare(String(b.date || "9999")));
  return { all, urgent: all.filter((s) => s.urgentReason) };
}
function runSheetText(sheet) {
  const lines = [`Run of show — ${sheet.eventName}${sheet.type ? ` (${sheet.type})` : ""}` +
    `${sheet.date ? " · " + sheet.date : ""}${sheet.venue ? " · " + sheet.venue : ""}`,
    sheet.owner ? `Show caller: ${sheet.owner}` : "", ""];
  runRows(sheet).forEach((r) => lines.push(
    `${r.time || "--:--"}  ${r.action}` +
    `${r.owner ? ` — ${r.owner}` : " — OWNER TO NAME"}` +
    `${r.cue ? ` · cue: ${r.cue}` : ""}` +
    `${r.materials && r.materials !== "—" ? ` · needs: ${r.materials}` : ""}` +
    `${r.fallback ? ` · if it fails: ${r.fallback}` : ""}` +
    ` [${r.status || "Pending"}]`));
  lines.push("", "Tap each row in Campus Klub → Events → Run of show as it is confirmed.");
  return lines.filter((x) => x !== undefined && x !== null).join("\n");
}
function renderRunSheets() {
  const box = $("#runSheetList"); if (!box) return;
  if (!Array.isArray(store.runSheets)) store.runSheets = [];
  fillEventSelect($("#runEventSelect"), arrOf("events").length ? "" : "Add an event first");
  const d = runSheetData();
  const sum = $("#runSheetSummary");
  if (sum) sum.textContent = d.urgent.length ? `${d.urgent.length} need${d.urgent.length === 1 ? "s" : ""} action`
    : d.all.length ? `${d.all.length} run sheet${d.all.length === 1 ? "" : "s"}` : "None yet";
  box.innerHTML = d.all.length ? d.all.map((sheet) => {
    const pct = sheet.rows.length ? Math.round(sheet.done / sheet.rows.length * 100) : 0;
    return `<article class="item">
     <div class="row"><h3>${esc(sheet.eventName)}</h3>
     <button class="delete" type="button" data-del="runSheets:${esc(sheet.id)}">Delete</button></div>
     <p><span class="badge ${pct === 100 ? "good" : ""}">${sheet.done} of ${sheet.rows.length} confirmed</span>${sheet.type ? `<span class="badge">${esc(sheet.type)}</span>` : ""}${sheet.date ? `<span class="badge">${esc(sheet.date)}</span>` : ""}${sheet.venue ? `<span class="badge">${esc(sheet.venue)}</span>` : ""}${sheet.urgentReason ? `<span class="badge warn">${esc(sheet.urgentReason)}</span>` : ""}</p>
     <div class="progress-line" role="img" aria-label="${pct}% of run of show confirmed"><i style="width:${pct}%"></i></div>
     <p class="muted">${sheet.owner ? `Show caller: ${esc(sheet.owner)} — one voice runs the day.` : "No show caller named yet — one person should call the show."} Tap a row to cycle Pending → Confirmed → Blocked → Done.</p>
     <div>${sheet.rows.map((r, idx) => `<button type="button" class="check-task ${r.status === "Done" || r.status === "Confirmed" ? "done" : ""}" data-run-cycle="${esc(sheet.id)}:${idx}" aria-pressed="${r.status === "Done" || r.status === "Confirmed"}"><span class="box">${r.status === "Done" || r.status === "Confirmed" ? svgIcon("check") : ""}</span><span><strong>${esc(r.time || "--:--")}</strong> ${esc(r.action)}${r.owner ? ` — ${esc(r.owner)}` : " — owner to name"} <span class="badge ${r.status === "Blocked" ? "warn" : r.status === "Confirmed" || r.status === "Done" ? "good" : ""}">${esc(r.status || "Pending")}</span>${r.cue ? `<br><small>Cue: ${esc(r.cue)}</small>` : ""}${r.materials && r.materials !== "—" ? `<br><small>Needs: ${esc(r.materials)}</small>` : ""}${r.fallback ? `<br><small>If it fails: ${esc(r.fallback)}</small>` : ""}</span></button>`).join("")}</div>
     <div class="button-row" style="align-items:center">
       <input style="flex:0 1 90px;width:auto" data-run-new-time="${esc(sheet.id)}" placeholder="Time" aria-label="Time for new row">
       <input style="flex:1;min-width:140px;width:auto" data-run-new-action="${esc(sheet.id)}" placeholder="Add a row, e.g. Prize handover" aria-label="New run-of-show row for ${esc(sheet.eventName)}">
       <input style="flex:0 1 130px;width:auto" data-run-new-owner="${esc(sheet.id)}" list="memberNames" placeholder="Owner" aria-label="Owner for new row">
       <button class="btn small-btn" type="button" data-run-add="${esc(sheet.id)}">Add row</button>
     </div>
     <div class="button-row">
       <button class="btn small-btn" type="button" data-run-copy="${esc(sheet.id)}">Copy run of show for the team</button>
     </div></article>`;
  }).join("") : emptyState("No run sheets yet",
    " Pick an event above — the minute-by-minute plan, one owner per row, with a fallback for each.");
}
$("#runSheetForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const ev = eventById(String(f.get("eventId") || ""));
  if (!ev) { showToast("Add an event first, then start its run sheet"); return; }
  if (!Array.isArray(store.runSheets)) store.runSheets = [];
  if (store.runSheets.some((s) => s.eventId === ev.id)) {
    showToast(`${ev.name} already has a run sheet below`); return;
  }
  const picked = String(f.get("type") || "");
  const type = RUN_PRESETS[picked] ? picked
    : RUN_PRESETS[ev.type] ? ev.type : "General";
  const owner = String(f.get("owner") || "").trim();
  store.runSheets.unshift({ id: uid(), eventId: ev.id, eventName: ev.name,
    eventDate: ev.date || "", venue: ev.venue || "", type, owner,
    rows: RUN_PRESETS[type].map(([time, action, rowOwner, cue, materials, fallback]) =>
      ({ time, action, owner: rowOwner || owner, cue, materials, fallback, status: "Pending" })),
    createdOn: todayISO() });
  save("runSheets", store.runSheets);
  logActivity(`Run of show started: ${ev.name} (${type})`, "events", false);
  e.target.reset(); renderAll();
  showToast(`${type} run sheet ready for ${ev.name} — name an owner on every row`);
});
function addRunRow(id) {
  const sheet = arrOf("runSheets").find((x) => x.id === id); if (!sheet) return;
  const actionInput = document.querySelector(`[data-run-new-action="${CSS.escape(id)}"]`);
  const timeInput = document.querySelector(`[data-run-new-time="${CSS.escape(id)}"]`);
  const ownerInput = document.querySelector(`[data-run-new-owner="${CSS.escape(id)}"]`);
  const action = String(actionInput ? actionInput.value : "").trim();
  if (!action) { showToast("Type the row first"); return; }
  if (!Array.isArray(sheet.rows)) sheet.rows = [];
  if (sheet.rows.some((r) => String(r.action || "").toLowerCase() === action.toLowerCase())) {
    showToast("That row is already on the sheet"); return;
  }
  sheet.rows.push({ time: String(timeInput ? timeInput.value : "").trim(),
    action, owner: String(ownerInput ? ownerInput.value : "").trim(),
    cue: "", materials: "", fallback: "", status: "Pending" });
  save("runSheets", store.runSheets); renderAll();
  showToast(`Added: ${action}`);
}
document.addEventListener("keydown", (e) => {
  const input = e.target.closest ? e.target.closest("[data-run-new-action]") : null;
  if (input && e.key === "Enter") { e.preventDefault(); addRunRow(input.dataset.runNewAction); }
});
document.addEventListener("click", async (e) => {
  const quietCopy = e.target.closest("[data-quiet-copy]");
  if (quietCopy) {
    const q = quietPeriodData().all.find((x) => x.id === quietCopy.dataset.quietCopy);
    if (!q) return;
    await shareOrCopy(quietNoticeText(q), quietCopy,
      "Notice copied. Paste in WhatsApp or Messenger");
    return;
  }
  const quietNotice = e.target.closest("[data-quiet-notice]");
  if (quietNotice) {
    const q = arrOf("quietPeriods").find((x) => x.id === quietNotice.dataset.quietNotice);
    if (!q) return;
    q.noticeSentOn = q.noticeSentOn ? "" : todayISO();
    save("quietPeriods", store.quietPeriods); renderAll();
    showToast(q.noticeSentOn ? "Notice marked sent — members know replies will be slow"
      : "Notice marked not sent");
    return;
  }
  const recap = e.target.closest("[data-proof-recap]");
  if (recap) {
    await shareOrCopy(proofRecapText(recap.dataset.proofRecap), recap,
      "Recap copied — honest, with proof and make-goods");
    return;
  }
  const cycle = e.target.closest("[data-run-cycle]");
  if (cycle) {
    const [id, idxRaw] = cycle.dataset.runCycle.split(":");
    const sheet = arrOf("runSheets").find((x) => x.id === id); if (!sheet) return;
    const row = runRows(sheet)[Number(idxRaw)]; if (!row) return;
    const next = RUN_STATUSES[(RUN_STATUSES.indexOf(row.status || "Pending") + 1) % RUN_STATUSES.length];
    row.status = next;
    save("runSheets", store.runSheets); renderAll();
    showToast(next === "Blocked"
      ? `Blocked: ${row.action} — use the fallback or name who unblocks it`
      : `${row.action}: ${next.toLowerCase()}`);
    return;
  }
  const runAdd = e.target.closest("[data-run-add]");
  if (runAdd) { addRunRow(runAdd.dataset.runAdd); return; }
  const runCopy = e.target.closest("[data-run-copy]");
  if (runCopy) {
    const sheet = runSheetData().all.find((x) => x.id === runCopy.dataset.runCopy);
    if (!sheet) return;
    await shareOrCopy(runSheetText(sheet), runCopy,
      "Run of show copied. Paste in WhatsApp or Messenger");
    return;
  }
});


/* ---------- onboarding: any club, anywhere ---------- */
const TEAMS = ["Media & PR", "Events", "Research", "Finance", "Operations", "Other team"];
const ROLE_INFO = [
  ["President / Lead", "Runs the club. Sets up this workspace."],
  ["Vice President", "Helps the lead. Runs meetings."],
  ["Secretary", "Notes, documents, member list."],
  ["Treasurer", "Money and budgets."],
  ["Team Lead", "Runs one team, like Media or Events."],
  ["Member", "Joins events and does tasks."]
];
const ROLES = ROLE_INFO.map((r) => r[0]);
let obStep = 0;
const ob = { mode: "", club: "", code: "", wing: "", role: "", name: "", phone: "", email: "" };

function choiceStep(title, options, key, hint = "") {
  $("#onboardTitle").textContent = title;
  $("#onboardBody").innerHTML = (hint ? `<p class="muted">${hint}</p>` : "") +
    `<div class="choice-grid">${options.map((o) =>
    `<button type="button" class="choice ${ob[key] === o ? "selected" : ""}" data-choice="${esc(o)}">${esc(o)}</button>`).join("")}</div>`;
  $$("#onboardBody .choice").forEach((b) => b.addEventListener("click", () => {
    ob[key] = b.dataset.choice;
    $$("#onboardBody .choice").forEach((x) => x.classList.toggle("selected", x === b));
  }));
}
function renderOnboard() {
  $("#onboardStep").textContent = `Step ${obStep + 1} of 7`;
  $("#onboardProgress").innerHTML =
    Array.from({ length: 7 }, (_, i) => `<i class="${i <= obStep ? "on" : ""}"></i>`).join("");
  $("#onboardBack").style.visibility = obStep === 0 ? "hidden" : "visible";
  $("#onboardNext").textContent = obStep === 6 ? "Finish" : "Next";
  if (obStep === 0) {
    $("#onboardTitle").textContent = "How Campus Klub works";
    $("#onboardBody").innerHTML = `
      <div class="how-steps">
        <p><strong>1. One club, one workspace.</strong><br><span class="muted">Members, events, tasks, posts and documents live here.</span></p>
        <p><strong>2. Invite with a code.</strong><br><span class="muted">The club lead creates the club and shares a 6-letter code. Members join with it.</span></p>
        <p><strong>3. Everyone sees updates.</strong><br><span class="muted">Changes sync to all members in about 12 seconds. Offline edits upload later.</span></p>
        <p class="muted small">Sample data is only for exploring. Your real club starts empty and clean.</p>
      </div>`;
  } else if (obStep === 1) {
    $("#onboardTitle").textContent = "Start your club";
    const opts = [
      ["create", "Create a new club", "You lead it. You get the join code."],
      ["join", "Join my club", "Your lead gave you a 6-letter code."],
      ["demo", "Explore sample data", "Look around first. Nothing is shared."]
    ];
    $("#onboardBody").innerHTML = `<div class="choice-grid">${opts.map(([v, t, d]) =>
      `<button type="button" class="choice ${ob.mode === v ? "selected" : ""}" data-mode="${v}"><strong>${t}</strong><br><span class="muted small">${d}</span></button>`).join("")}</div>
      <p class="muted small" id="obMsg"></p>`;
    $$("#onboardBody .choice").forEach((b) => b.addEventListener("click", () => {
      ob.mode = b.dataset.mode;
      $$("#onboardBody .choice").forEach((x) => x.classList.toggle("selected", x === b));
    }));
  } else if (obStep === 2) {
    if (ob.mode === "join") {
      $("#onboardTitle").textContent = "Join code";
      $("#onboardBody").innerHTML = `<div class="form">
        <label>6-letter code <input id="obCode" value="${esc(ob.code)}" placeholder="e.g. K7P2QX" autocomplete="off" style="text-transform:uppercase"></label>
        <p class="muted small">Ask your club lead for the code. After setup, create your account and tap Join club.</p>
        <p class="muted small" id="obMsg"></p></div>`;
    } else if (ob.mode === "demo") {
      $("#onboardTitle").textContent = "Sample data";
      $("#onboardBody").innerHTML = `<p>This is a pretend club with sample members and events.</p>
        <p class="muted">Nothing is shared. When you are ready, open Settings, then Live sync, to create your real club. Reset in Settings clears sample data.</p>`;
    } else {
      $("#onboardTitle").textContent = "Your club";
      $("#onboardBody").innerHTML = `<div class="form">
        <label>Club name <input id="obClub" value="${esc(ob.club)}" placeholder="e.g. Robotics Club"></label>
        <p class="muted small">Any school, university or community club, anywhere in the world. After setup, create your account and tap Create club to get your join code.</p>
        <p class="muted small" id="obMsg"></p></div>`;
    }
  } else if (obStep === 3) choiceStep("Your team", TEAMS, "wing", "The group you work in. Pick the closest one.");
  else if (obStep === 4) {
    $("#onboardTitle").textContent = "Your role";
    $("#onboardBody").innerHTML = `<div class="choice-grid">${ROLE_INFO.map(([r, d]) =>
      `<button type="button" class="choice ${ob.role === r ? "selected" : ""}" data-choice="${esc(r)}"><strong>${esc(r)}</strong><br><span class="muted small">${esc(d)}</span></button>`).join("")}</div>`;
    $$("#onboardBody .choice").forEach((b) => b.addEventListener("click", () => {
      ob.role = b.dataset.choice;
      $$("#onboardBody .choice").forEach((x) => x.classList.toggle("selected", x === b));
    }));
  } else if (obStep === 5) {
    $("#onboardTitle").textContent = "Your details";
    $("#onboardBody").innerHTML = `<div class="form">
      <label>Name <input id="obName" value="${esc(ob.name)}" autocomplete="name" placeholder="Your name"></label>
      <label>Email <input id="obEmail" type="email" value="${esc(ob.email)}" autocomplete="email" placeholder="you@example.com"></label>
      <label>Phone (optional) <input id="obPhone" value="${esc(ob.phone)}" autocomplete="tel" placeholder="+1 555 000 1234"></label>
      <p class="muted small">Female members' phone numbers stay hidden and never leave their device.</p></div>`;
  } else {
    $("#onboardTitle").textContent = "Bottom bar";
    $("#onboardBody").innerHTML = `<p class="muted">Pick 3–6 tabs you use most. You can change this later in Settings.</p>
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
  const msg = (t) => { const m = $("#obMsg"); if (m) m.textContent = t; };
  if (obStep === 1 && !ob.mode) { msg("Pick one to continue."); return; }
  if (obStep === 2) {
    if (ob.mode === "create") {
      ob.club = $("#obClub").value.trim();
      if (!ob.club) { msg("Type your club name."); return; }
    }
    if (ob.mode === "join") {
      ob.code = $("#obCode").value.trim().toUpperCase();
      if (ob.code.length < 4) { msg("Type the join code from your club lead."); return; }
    }
  }
  if (obStep === 5) {
    ob.name = $("#obName").value.trim();
    ob.phone = $("#obPhone").value.trim();
    ob.email = $("#obEmail").value.trim();
  }
  if (obStep === 6) {
    const picked = $$("#onboardBody input:checked").map((i) => i.value);
    if (picked.length < 3 || picked.length > 6) { msg("Pick 3–6 tabs."); return; }
    if (!picked.includes("dashboard")) picked.unshift("dashboard");
    navTabs = picked.slice(0, 6);
    save("navTabs", navTabs);
    profile = { club: ob.mode === "demo" ? "Sample club" : (ob.club || "My club"),
      wing: ob.wing || "Media & PR", role: ob.role || "Member",
      name: ob.name, phone: ob.phone, email: ob.email, mode: ob.mode };
    save("profile", profile);
    closeOnboard(); renderAll();
    if (ob.mode === "create" || ob.mode === "join") {
      // Prefill Live sync so the next step is one tap.
      if ($("#syncClubName")) $("#syncClubName").value = ob.club;
      if ($("#syncJoinCode")) $("#syncJoinCode").value = ob.code;
      if ($("#syncName")) $("#syncName").value = ob.name;
      if ($("#syncWing")) $("#syncWing").value = ob.wing;
      if ($("#syncEmail") && ob.email) $("#syncEmail").value = ob.email;
      go("settings", true);
      setTimeout(() => $("#syncCard")?.scrollIntoView({ behavior: "smooth", block: "start" }), 350);
      showToast(ob.mode === "create"
        ? "Next: create account, then Create club"
        : "Next: create account, then Join club");
    } else {
      go("dashboard", true);
      showToast("Sample data. Settings → Live sync for your real club");
    }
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
const toolById = (id) => id === "settings" ? { id: "settings", icon: "gear", name: "Settings", color: "#334155", color2: "#0b4f8a" }
  : id === "club" ? { id: "club", icon: "users", name: "Club", color: "#6d28d9", color2: "#be185d" }
  : (TOOLS.find((t) => t.id === id) || TOOLS[0]);
const fmtDate = (value) => value ? new Date(value + "T00:00:00").toLocaleDateString(undefined, { day: "numeric", month: "short" }) : "";
let toastTimer;
function showToast(message) {
  const toast = $("#toast"); if (!toast) return;
  toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}
function logActivity(text, kind = "dashboard", render = true) {
  if (!Array.isArray(store.activity)) store.activity = [];
  store.activity.unshift({ id: uid(), kind, text, at: todayISO() });
  store.activity = store.activity.slice(0, 30); save("activity", store.activity);
  if (render) renderPulse();
}
function upcomingItems() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const rows = [
    ...store.events.map((x) => ({ title: x.name, date: x.date, kind: "events", label: "Event" })),
    ...store.tasks.filter((x) => !x.done).map((x) => ({ title: x.title, date: x.due, kind: "events", label: "Task" })),
    ...store.posts.map((x) => ({ title: x.title, date: x.date, kind: "pr", label: `${x.platform} post` })),
    ...store.meetings.map((x) => ({ title: x.title, date: x.date, kind: "meetings", label: "Meeting" })),
    ...store.opportunities.map((x) => ({ title: x.title, date: x.deadline, kind: "opportunities", label: "Deadline" })),
    ...arrOf("training").filter((t) => trainingStatus(t) === "Planned").map((t) => ({ title: `Training: ${t.topic}`, date: t.date, kind: "members", label: "Training" })),
    ...arrOf("speakers").filter((s) => !["Thanked", "Declined"].includes(speakerStatus(s))).map((s) => ({ title: `Guest speaker: ${s.name}`, date: s.date, kind: "events", label: "Guest speaker" })),
    ...arrOf("termMilestones").filter((m) => !["Done", "Skipped"].includes(m.status)).map((m) => ({ title: m.title, date: m.date, kind: "club", label: "Term milestone" })),
    ...arrOf("helpRequests").filter((h) => helpStatus(h) !== "Done").map((h) => ({ title: `Help needed: ${h.title}`, date: h.deadline, kind: "members", label: "Help request" })),
    ...quietPeriodData().all.filter((q) => q.state !== "Past").flatMap((q) => [
      { title: `Quiet period starts: ${q.title || "Exam week"}`, date: q.from, kind: "club", label: "Quiet period" },
      { title: `Club back from quiet period`, date: q.resume, kind: "club", label: "Resume" }]),
    ...proofData().open.map((p) => ({ title: `Sponsor proof due: ${p.org} — ${p.promise}`, date: p.due, kind: "pr", label: "Sponsor proof" }))
  ].filter((x) => x.date && new Date(x.date + "T00:00:00") >= today)
   .sort((a, b) => a.date.localeCompare(b.date));
  return rows;
}
function renderPulse() {
  if (!$("#quickGrid")) return;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  $("#heroGreeting").textContent = profile?.name ? `${greeting}, ${profile.name.split(" ")[0]}` : "For your whole club";
  const upcoming = upcomingItems();
  $("#heroNext").innerHTML = upcoming.length
    ? `<button class="next-pill" type="button" data-go="${upcoming[0].kind}"><i></i><span>Next: ${esc(upcoming[0].title)} · ${fmtDate(upcoming[0].date)}</span></button>` : "";
  const todayD = new Date(); todayD.setHours(0,0,0,0);
  const overdueTasks = store.tasks.filter((x) => !x.done && x.due && new Date(x.due + "T00:00:00") < todayD);
  const closing = store.opportunities.filter((x) => { const d = (new Date(x.deadline + "T00:00:00") - todayD) / 86400000; return d >= 0 && d <= 7; });
  const pinned = (store.announcements || []).find((x) => x.pinned);
  const alerts = [];
  if (pinned) alerts.push(`<button class="alert-card" type="button" data-go="club"><strong>📌 ${esc(pinned.title)}</strong><span>${esc(pinned.body || "Pinned notice")}</span></button>`);
  if (overdueTasks.length) alerts.push(`<button class="alert-card warn" type="button" data-go="events"><strong>${overdueTasks.length} overdue task${overdueTasks.length > 1 ? "s" : ""}</strong><span>${esc(overdueTasks[0].title)}</span></button>`);
  if (closing.length) alerts.push(`<button class="alert-card" type="button" data-go="opportunities"><strong>${closing.length} deadline${closing.length > 1 ? "s" : ""} this week</strong><span>${esc(closing[0].title)} · ${fmtDate(closing[0].deadline)}</span></button>`);
  if ($("#homeAlerts")) $("#homeAlerts").innerHTML = alerts.join("");
  const quick = [
    ["caption", "Caption", "captionForm"], ["events", "Task", "taskForm"],
    ["events", "Event", "eventForm"], ["pr", "Post", "postForm"],
    ["members", "Member", "memberForm"], ["meetings", "Meeting", "meetingForm"]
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
    <div class="donut-center"><strong>${pct}%</strong><span>done</span></div>`;
  $("#pulseText").textContent = totalTasks
    ? `${doneTasks} of ${totalTasks} done.`
    : "Add your first task.";
  const metrics = [
    ["members", store.members.length, "Members", "linear-gradient(135deg,#6d28d9,#be185d)"],
    ["events", store.events.length, "Events", "linear-gradient(135deg,#047857,#65a30d)"],
    ["opportunities", store.opportunities.filter((x) => new Date(x.deadline + "T00:00:00") >= new Date()).length, "Deadlines", "linear-gradient(135deg,#be185d,#7c3aed)"],
    ["pr", store.posts.filter((x) => x.status !== "Posted").length, "Posts", "linear-gradient(135deg,#075985,#0e7490)"]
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
    : `<p class="muted">No open work.</p>`;
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setHours(0,0,0,0); d.setDate(d.getDate() + i); return d; });
  $("#weekStrip").innerHTML = days.map((d, i) => {
    const iso = todayISO(d);
    const dots = upcoming.filter((x) => x.date === iso).slice(0, 3);
    return `<button class="day-cell ${i === 0 ? "today" : ""}" type="button" data-day="${iso}" aria-label="${d.toDateString()}">
      <small>${d.toLocaleDateString(undefined, { weekday: "short" })}</small><strong>${d.getDate()}</strong>
      <span class="dots">${dots.map((x) => `<i style="background:${toolById(x.kind).color}"></i>`).join("")}</span></button>`;
  }).join("");
  $("#upcomingList").innerHTML = upcoming.slice(0, 6).map((x) => {
    const t = toolById(x.kind);
    return `<button class="timeline-item" type="button" data-go="${x.kind}" style="--tool:${t.color};--tool2:${t.color2}">
      <span class="timeline-icon">${svgIcon(t.icon)}</span><span><strong>${esc(x.title)}</strong><small>${esc(x.label)}</small></span>
      <span class="timeline-date">${fmtDate(x.date)}</span></button>`;
  }).join("") || emptyState("Nothing coming up", " Add an event, task or deadline.");
  $("#announcementList").innerHTML = [...(store.announcements || [])].sort((a,b)=>(b.pinned||0)-(a.pinned||0)).slice(0, 6).map((x) =>
    `<article class="announcement"><div class="row"><strong>${x.pinned ? "📌 " : ""}${esc(x.title)}</strong><span class="badge">${esc(x.tag || "Notice")}</span></div>
     ${x.body ? `<p>${esc(x.body)}</p>` : ""}<p class="small muted">${fmtDate(x.date)} <button class="chip" type="button" data-pin-ann="${x.id}">${x.pinned ? "Unpin" : "Pin"}</button></p></article>`).join("")
    || emptyState("No notices", " Post a notice for your members.");
  const poll = (store.polls || [])[0];
  if (poll) {
    const votes = poll.options.reduce((sum, o) => sum + o.votes, 0);
    const pd = daysUntil(poll.deadline);
    const pollClosed = !!poll.closed || (pd !== null && pd < 0);
    const pollMeta = pollClosed ? "Closed" + (poll.deadline ? ` · was due ${poll.deadline}` : "")
      : pd === null ? "" : pd === 0 ? "Closes today" : `Closes in ${pd}d · ${poll.deadline}`;
    $("#pollBox").innerHTML = `<p><strong>${esc(poll.question)}</strong></p>` + poll.options.map((o, i) => {
      const pctVote = votes ? Math.round(o.votes / votes * 100) : 0;
      return `<button class="poll-option ${poll.voted === i ? "selected" : ""}" type="button" data-vote="${i}" style="--pct:${pctVote}%" ${pollClosed ? "disabled" : ""}>
        <span class="row"><span>${esc(o.label)}${poll.voted === i ? " ✓" : ""}</span><strong>${pctVote}%</strong></span></button>`;
    }).join("") + `<p class="muted small">${votes} vote${votes === 1 ? "" : "s"}${pollMeta ? " · " + esc(pollMeta) : ""}</p>
      <p><button class="btn small-btn" type="button" data-poll-close>${poll.closed ? "Reopen poll" : "Close poll"}</button></p>`
      + ((store.polls || []).length > 1 ? `<details><summary><strong>Past polls</strong></summary>` +
        store.polls.slice(1, 6).map((p) => {
          const pv = p.options.reduce((sum, o) => sum + o.votes, 0);
          const win = [...p.options].sort((a, b) => b.votes - a.votes)[0];
          return `<p class="muted small"><strong>${esc(p.question)}</strong> — ${pv} vote${pv === 1 ? "" : "s"}${win && pv ? ` · leading: ${esc(win.label)} (${win.votes})` : ""}</p>`;
        }).join("") + `</details>` : "");
  }
  const kinds = ["All", ...new Set((store.activity || []).map((x) => x.kind))];
  $("#activityChips").innerHTML = kinds.map((k) => `<button type="button" class="chip ${activityFilter === k ? "active" : ""}" data-activity-filter="${esc(k)}">${esc(k === "All" ? "All" : toolById(k).name)}</button>`).join("");
  $("#activityList").innerHTML = (store.activity || []).filter((x) => activityFilter === "All" || x.kind === activityFilter).slice(0, 10).map((x) => {
    const t = toolById(x.kind);
    return `<button class="timeline-item" type="button" data-go="${t.id}" style="--tool:${t.color};--tool2:${t.color2}">
      <span class="timeline-icon">${svgIcon(t.icon)}</span><span><strong>${esc(x.text)}</strong><small>${esc(t.name)}</small></span>
      <span class="timeline-date">${fmtDate(x.at)}</span></button>`;
  }).join("") || emptyState("Nothing yet", " Your club activity will show here.");
}
function renderSavedCaptions() {
  const box = $("#savedCaptionList"); if (!box) return;
  $("#savedCaptionCount").textContent = `${savedCaptions.length}`;
  box.innerHTML = savedCaptions.length ? savedCaptions.map((text, i) =>
    `<article class="item"><div class="output">${esc(text)}</div>
     <p class="caption-meta"><button class="btn primary" type="button" data-copy="${esc(text)}">Copy</button>
     <button class="btn" type="button" data-remove-caption="${i}">Remove</button></p></article>`).join("")
    : emptyState("No saved captions", " Make captions above, then tap Save.");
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
    { title: "Settings", sub: "Profile, appearance, bottom bar, your data", kind: "settings" },
    { title: "Club", sub: "Quick add, overview, notices, poll, budget, dues", kind: "club" },
    ...store.members.map((m) => ({ title: m.name, sub: `${m.role} · ${m.wing}`, kind: "members" })),
    ...store.events.map((x) => ({ title: x.name, sub: `Event · ${fmtDate(x.date)}`, kind: "events" })),
    ...store.tasks.map((x) => ({ title: x.title, sub: `Task · ${x.owner || "Unassigned"}`, kind: "events" })),
    ...(store.posts || []).map((x) => ({ title: x.title, sub: `${x.platform} · ${postStatus(x)}`, kind: "pr" })),
    ...store.docs.map((x) => ({ title: x.title, sub: x.category, kind: "docs" })),
    ...store.meetings.map((x) => ({ title: x.title, sub: `Meeting · ${fmtDate(x.date)}`, kind: "meetings" })),
    ...store.opportunities.map((x) => ({ title: x.title, sub: `Deadline · ${fmtDate(x.deadline)}`, kind: "opportunities" })),
    ...(store.announcements || []).map((x) => ({ title: x.title, sub: "Announcement", kind: "club" })),
    ...(store.messages || []).map((x) => ({ title: x.text.slice(0,60), sub: `Talk · ${x.kind}`, kind: "talk" })),
    ...(store.decisions || []).map((x) => ({ title: x.title, sub: "Decision", kind: "talk" })),
    ...(store.wiki || []).map((x) => ({ title: x.title, sub: "Club wiki", kind: "talk" })),
    ...(store.budget || []).map((x) => ({ title: x.title, sub: `Budget · ${x.kind} ${x.amount}`, kind: "club" })),
    ...(store.dues || []).map((x) => ({ title: x.title, sub: `Dues · ${x.amount} per member`, kind: "club" })),
    ...(store.roleCards || []).map((x) => ({ title: x.role, sub: `Role card · ${x.holder || "holder?"} · backup ${x.backup || "none yet"}`, kind: "members" })),
    { title: "Welcome tracker", sub: "New members: welcome, buddy, first task", kind: "members" },
    { title: "Quiet members", sub: "Missed events — personal check-in", kind: "club" },
    { title: "Shout-outs", sub: "Thank people specifically, spread the thanks", kind: "club" },
    ...(store.shoutouts || []).map((x) => ({ title: `Shout-out: ${x.member}`, sub: shortText(x.what, 60), kind: "club" })),
    ...store.events.filter((x) => hasDebrief(x)).map((x) => ({ title: `Debrief: ${x.name}`, sub: "Keep / Stop / Start", kind: "events" })),
    ...(store.messages || []).filter((x) => x.mustSee).map((x) => ({ title: x.text.slice(0, 60), sub: "Must-see update", kind: "talk" })),
    { title: "Sponsors & partners", sub: "Follow-ups, promises, thank-you and report", kind: "pr" },
    ...(store.partners || []).map((x) => ({ title: x.org, sub: `Sponsor · ${x.status}${x.nextFollowUp ? " · follow up " + x.nextFollowUp : ""}`, kind: "pr" })),
    { title: "Busy weeks", sub: "Exams and away periods — who not to load", kind: "club" },
    ...(store.busyPeriods || []).map((x) => ({ title: `${x.member} — ${x.kind}`, sub: `Busy ${x.from} to ${x.to}`, kind: "club" })),
    ...arrOf("events").filter((x) => mediaStarted(x)).map((x) => ({ title: `Photos: ${x.name}`, sub: mediaData(x).ready ? "Collected, consent checked, ready to post" : "Photo collection / consent open", kind: "events" })),
    { title: "Equipment", sub: "Who has what, due back when", kind: "club" },
    ...(store.equipment || []).map((x) => ({ title: x.name, sub: `Equipment · ${x.holder ? "with " + x.holder + (x.dueBack ? ", due " + x.dueBack : "") : "available"}`, kind: "club" })),
    { title: "Recruitment", sub: "Applicants: Applied to Joined, one owner each", kind: "members" },
    ...(store.applicants || []).map((a) => ({ title: a.name, sub: `Applicant · ${applicantStage(a)}${a.wing ? " · " + a.wing : ""}`, kind: "members" })),
    { title: "Reimbursement claims", sub: "Spent your own money? Claim it back with the receipt", kind: "club" },
    ...(store.claims || []).map((c) => ({ title: c.what, sub: `Claim · ${c.who} · ${fmtMoney(c.amount)} · ${claimStatus(c)}`, kind: "club" })),
    { title: "Event feedback", sub: "Ratings, best part, one improvement — ask within a day", kind: "events" },
    ...feedbackData().groups.map((g) => ({ title: `Feedback: ${g.eventName}`, sub: `${g.count} responses${g.avg !== null ? ` · average ${g.avg}/5` : ""}`, kind: "events" })),
    { title: "Alumni & mentors", sub: "Graduates open to mentoring, speaking, judging", kind: "members" },
    ...(store.alumni || []).map((a) => ({ title: a.name, sub: `Alumnus${a.batch ? " · " + a.batch : ""}${a.expertise ? " · " + a.expertise : ""}${a.openTo && a.openTo.length ? " · open to " + a.openTo.join(", ").toLowerCase() : ""}`, kind: "members" })),
    { title: "Certificates", sub: "Pending, printed, issued — spelling checked first", kind: "club" },
    ...(store.certificates || []).map((c) => ({ title: c.name, sub: `Certificate · ${c.type}${c.eventName ? " · " + c.eventName : ""} · ${certStatus(c)}`, kind: "club" })),
    { title: "Venue bookings", sub: "Room requests to admin, follow-ups, approvals", kind: "events" },
    ...(store.venueBookings || []).map((b) => ({ title: b.venue, sub: `Venue booking · ${bookingStatus(b)}${b.date ? " · " + b.date : ""}${b.purpose || b.eventName ? " · " + (b.purpose || b.eventName) : ""}`, kind: "events" })),
    { title: "Training sessions", sub: "Members teach members — sign-ups and materials", kind: "members" },
    ...(store.training || []).map((t) => ({ title: t.topic, sub: `Training · ${trainingStatus(t)}${t.trainer ? " · " + t.trainer : ""}${t.date ? " · " + t.date : ""}`, kind: "members" })),
    { title: "Guest speakers", sub: "Invite, reply, confirm, thank — one owner each", kind: "events" },
    ...(store.speakers || []).map((s) => ({ title: s.name, sub: `Guest speaker · ${speakerStatus(s)}${s.topic ? " · " + s.topic : ""}${s.date ? " · " + s.date : ""}`, kind: "events" })),
    { title: "Event-day checklist", sub: "Room, projector, mic and slides checks before doors open", kind: "events" },
    ...(store.dayChecklists || []).map((c) => ({ title: `Checklist: ${c.eventName || "Event"}`, sub: `Event-day · ${dayItems(c).filter((i) => i.done).length} of ${dayItems(c).length} done`, kind: "events" })),
    { title: "Skill directory", sub: "Who can help with design, hosting, spreadsheets and more", kind: "members" },
    ...skillData().allSkills.map((s) => ({ title: `Skill: ${s.label}`, sub: `${s.n} member${s.n === 1 ? "" : "s"} can help — see Skill directory`, kind: "members" })),
    { title: "Term planner", sub: "Recruitment, orientation, flagship event, AGM, handover — dates and owners", kind: "club" },
    ...(store.termMilestones || []).map((m) => ({ title: m.title, sub: `Term milestone · ${m.status || "Planned"}${m.term ? " · " + m.term : ""}${m.date ? " · " + m.date : ""}${m.owner ? " · " + m.owner : ""}`, kind: "club" })),
    { title: "Help requests", sub: "Post a skill you need, volunteer for one, close when done", kind: "members" },
    ...(store.helpRequests || []).map((h) => ({ title: h.title, sub: `Help request · ${helpStatus(h)}${h.skill ? " · " + h.skill : ""}${h.deadline ? " · by " + h.deadline : ""}`, kind: "members" })),
    { title: "Exam-week quiet mode", sub: "Plan exam pauses: cover lead, slow-reply notice, resume date", kind: "club" },
    ...(store.quietPeriods || []).map((q) => ({ title: q.title || "Quiet period", sub: `Quiet period · ${q.from} to ${q.to}${q.cover ? " · cover " + q.cover : ""}`, kind: "club" })),
    { title: "Sponsor proof pack", sub: "One row per promise: owner, due date, proof, honest recap", kind: "pr" },
    ...(store.sponsorProof || []).map((p) => ({ title: p.promise, sub: `Sponsor proof · ${proofOrg(p)} · ${proofStatus(p)}${p.due ? " · due " + p.due : ""}`, kind: "pr" })),
    { title: "Run of show", sub: "Per-event-type minute-by-minute plan with owners and fallbacks", kind: "events" },
    ...(store.runSheets || []).map((s) => ({ title: `Run of show: ${s.eventName || "Event"}`, sub: `${s.type || "Event"} · ${runRows(s).filter((r) => r.status === "Confirmed" || r.status === "Done").length} of ${runRows(s).length} confirmed`, kind: "events" })),
    ...(store.speakers || []).filter((s) => speakerMaterials(s).missing.length && !["Thanked", "Declined"].includes(speakerStatus(s)))
      .map((s) => ({ title: `Speaker materials: ${s.name}`, sub: `Missing ${speakerMaterials(s).missing.map((x) => x.label.toLowerCase()).join(", ")}`, kind: "events" }))
  ];
}
function renderSearch() {
  const q = $("#globalSearch").value.trim().toLowerCase();
  const results = searchIndex().filter((x) => !q || (x.title + " " + x.sub).toLowerCase().includes(q)).slice(0, 12);
  $("#searchResults").innerHTML = results.length ? results.map((x) => {
    const t = toolById(x.kind);
    return `<button class="search-result" type="button" data-search-go="${x.kind}" style="--tool:${t.color};--tool2:${t.color2}">
      <span class="tile">${svgIcon(t.icon)}</span><span><strong>${esc(x.title)}</strong><small>${esc(x.sub)}</small></span></button>`;
  }).join("") : emptyState("No results", " Try a shorter search.");
}
function openSearch() { $("#searchOverlay").hidden = false; renderSearch(); setTimeout(() => $("#globalSearch").focus(), 40); }
$("#searchBtn").innerHTML = svgIcon("search");
const _ci=$(".command-icon"); if(_ci) _ci.innerHTML = svgIcon("search");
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
  store.announcements.unshift({ id: uid(), title: f.get("title"), body: f.get("body"), tag: "Notice", date: todayISO() });
  save("announcements", store.announcements); e.target.reset();
  logActivity(`Notice: ${f.get("title")}`, "dashboard", false); renderAll(); showToast("Posted");
});
$("#pollForm")?.addEventListener("submit", (e) => {
  e.preventDefault(); const f = new FormData(e.target);
  const options = String(f.get("options")).split(",").map((x) => x.trim()).filter(Boolean).slice(0, 5);
  if (options.length < 2) { showToast("Add 2+ options"); return; }
  store.polls.unshift({ id: uid(), question: f.get("question"), voted: null, deadline: f.get("deadline") || "", closed: false, options: options.map((label) => ({ label, votes: 0 })) });
  save("polls", store.polls); e.target.reset();
  logActivity(`Started poll: ${f.get("question")}`, "dashboard", false); renderAll(); showToast("Poll started");
});
$("#docSearch")?.addEventListener("input", renderDocs);
$("#aiSearch")?.addEventListener("input", renderAI);
document.addEventListener("click", async (e) => {
  if (e.target.closest("[data-close-quick]")) $("#quickOverlay").hidden = true;
  if (e.target.closest("[data-close-search]")) $("#searchOverlay").hidden = true;
  const searchGo = e.target.closest("[data-search-go]");
  if (searchGo) { $("#searchOverlay").hidden = true; go(searchGo.dataset.searchGo); }
  const day = e.target.closest("[data-day]");
  if (day) {
    const items = upcomingItems().filter((x) => x.date === day.dataset.day);
    showToast(items.length ? items[0].title : "Nothing that day");
  }
  const pollClose = e.target.closest("[data-poll-close]");
  if (pollClose && store.polls?.[0]) {
    store.polls[0].closed = !store.polls[0].closed;
    save("polls", store.polls); renderPulse();
    showToast(store.polls[0].closed ? "Poll closed" : "Poll reopened");
  }
  const vote = e.target.closest("[data-vote]");
  if (vote && store.polls?.[0]) {
    const poll = store.polls[0], next = Number(vote.dataset.vote);
    const pd = daysUntil(poll.deadline);
    if (poll.closed || (pd !== null && pd < 0)) { showToast("Poll is closed"); return; }
    if (poll.voted !== null && poll.options[poll.voted]) poll.options[poll.voted].votes = Math.max(0, poll.options[poll.voted].votes - 1);
    if (poll.voted === next) poll.voted = null;
    else { poll.options[next].votes++; poll.voted = next; }
    save("polls", store.polls); renderPulse(); showToast(poll.voted === null ? "Vote removed" : "Vote counted");
  }
  const chip = e.target.closest("[data-post-filter],[data-wing-filter],[data-doc-filter],[data-opp-filter],[data-ai-filter],[data-task-filter],[data-role-filter],[data-activity-filter]");
  if (chip) {
    if (chip.dataset.postFilter) { postFilter = chip.dataset.postFilter; $$("[data-post-filter]").forEach((x) => x.classList.toggle("active", x === chip)); renderPosts(); }
    if (chip.dataset.wingFilter) { wingFilter = chip.dataset.wingFilter; renderMembers(); }
    if (chip.dataset.docFilter) { docFilter = chip.dataset.docFilter; renderDocs(); }
    if (chip.dataset.oppFilter) { oppFilter = chip.dataset.oppFilter; $$("[data-opp-filter]").forEach((x) => x.classList.toggle("active", x === chip)); renderOpps(); }
    if (chip.dataset.aiFilter) { aiFilter = chip.dataset.aiFilter; renderAI(); }
    if (chip.dataset.taskFilter) { taskFilter = chip.dataset.taskFilter; $$("[data-task-filter]").forEach((x) => x.classList.toggle("active", x === chip)); renderTasks(); }
    if (chip.dataset.roleFilter) { roleFilter = chip.dataset.roleFilter; renderMembers(); }
    if (chip.dataset.activityFilter) { activityFilter = chip.dataset.activityFilter; renderPulse(); }
  }
  const check = e.target.closest("[data-check-event]");
  if (check) {
    const [id, index] = check.dataset.checkEvent.split(":");
    const event = store.events.find((x) => x.id === id); if (!event) return;
    event.doneItems = event.doneItems || [];
    const i = Number(index);
    event.doneItems = event.doneItems.includes(i) ? event.doneItems.filter((x) => x !== i) : [...event.doneItems, i];
    save("events", store.events); renderEvents();
    if (event.doneItems.length === event.checklist.length) { logActivity(`Event ready: ${event.name}`, "events"); showToast("Checklist done"); celebrate(); }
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
    saveCaption.textContent = savedCaptions.includes(text) ? "Saved" : "Save";
    saveCaption.classList.toggle("saved", savedCaptions.includes(text));
    showToast(savedCaptions.includes(text) ? "Saved" : "Removed");
  }
  const removeCaption = e.target.closest("[data-remove-caption]");
  if (removeCaption) { savedCaptions.splice(Number(removeCaption.dataset.removeCaption), 1); save("savedCaptions", savedCaptions); renderSavedCaptions(); renderDashboard(); }
  const saveOpp = e.target.closest("[data-save-opp]");
  if (saveOpp) {
    const id = saveOpp.dataset.saveOpp;
    savedOpps = savedOpps.includes(id) ? savedOpps.filter((x) => x !== id) : [...savedOpps, id];
    save("savedOpps", savedOpps); renderOpps(); showToast(savedOpps.includes(id) ? "Saved" : "Removed");
  }
  const postNext = e.target.closest("[data-post-next]");
  if (postNext) {
    const post = store.posts.find((x) => x.id === postNext.dataset.postNext); if (!post) return;
    const st = postStatus(post);
    post.status = st === "Draft" ? "In review" : st === "In review" ? "Approved" : st === "Approved" ? "Posted" : "Draft";
    if (post.status === "In review") { post.sentForReviewOn = todayISO(); post.rounds = (Number(post.rounds) || 0) + 1; }
    if (post.status === "Approved") { post.approvedBy = myName(); post.approvedOn = todayISO(); }
    if (post.status === "Draft") { post.approvedBy = ""; post.approvedOn = ""; }
    save("posts", store.posts); logActivity(`Post ${post.status}: ${post.title}`, "pr", false); renderAll();
    showToast(post.status === "In review" ? `In review — waiting on ${post.approver || "approver"}` : post.status);
  }
  const pinDoc = e.target.closest("[data-pin-doc]");
  if (pinDoc) {
    const doc = store.docs.find((x) => x.id === pinDoc.dataset.pinDoc); if (!doc) return;
    doc.pinned = !doc.pinned; save("docs", store.docs); renderDocs(); showToast(doc.pinned ? "Pinned" : "Unpinned");
  }
  const attend = e.target.closest("[data-attend]");
  if (attend) {
    const [eid, mid] = attend.dataset.attend.split(":");
    const event = store.events.find((x) => x.id === eid); if (!event) return;
    event.attendance = event.attendance || [];
    event.attendance = event.attendance.includes(mid) ? event.attendance.filter((x) => x !== mid) : [...event.attendance, mid];
    save("events", store.events); renderEvents(); renderWelcome(); renderQuiet(); renderFollow();
    showToast(`${event.attendance.length} checked in`);
  }
  const shareEvent = e.target.closest("[data-share-event]");
  if (shareEvent) {
    const event = store.events.find((x) => x.id === shareEvent.dataset.shareEvent); if (!event) return;
    const names = (event.attendance || []).map((id) => store.members.find((m) => m.id === id)?.name).filter(Boolean);
    const text = `${event.name}${event.date ? " · " + event.date : ""}\nChecked in (${names.length}): ${names.join(", ") || "none yet"}\nOpen Campus Klub → Events → Attendance to check in.`;
    if (navigator.share) { try { await navigator.share({ title: event.name, text }); } catch {} }
    else await copyText(text, shareEvent);
  }
  const pinAnn = e.target.closest("[data-pin-ann]");
  if (pinAnn) {
    const ann = store.announcements.find((x) => x.id === pinAnn.dataset.pinAnn); if (!ann) return;
    ann.pinned = !ann.pinned; save("announcements", store.announcements); renderPulse();
    showToast(ann.pinned ? "Pinned" : "Unpinned");
  }
  const meetingText = (m) => `${m.title}${m.date ? " · " + m.date : ""}\nAttendees: ${m.attendees || "-"}\n\nAgenda\n${m.agenda || "-"}\n\nMinutes\n${m.minutes || "-"}\n\nAction items\n${m.actions || "-"}`;
  const shareMeeting = e.target.closest("[data-share-meeting]");
  if (shareMeeting) {
    const m = store.meetings.find((x) => x.id === shareMeeting.dataset.shareMeeting); if (!m) return;
    if (navigator.share) { try { await navigator.share({ title: m.title, text: meetingText(m) }); } catch {} }
    else await copyText(meetingText(m), shareMeeting);
  }
  const dlMeeting = e.target.closest("[data-download-meeting]");
  if (dlMeeting) {
    const m = store.meetings.find((x) => x.id === dlMeeting.dataset.downloadMeeting); if (!m) return;
    downloadText(meetingText(m), "meeting-minutes.txt");
  }
  const meetingTasks = e.target.closest("[data-meeting-tasks]");
  if (meetingTasks) {
    const meeting = store.meetings.find((x) => x.id === meetingTasks.dataset.meetingTasks); if (!meeting) return;
    const lines = String(meeting.actions || "").split("\n").map((x) => x.trim()).filter(Boolean);
    lines.forEach((line) => {
      const parts = line.split("—").map((x) => x.trim());
      const due = parts.find((p) => /^\d{4}-\d{2}-\d{2}$/.test(p)) || "";
      const owner = parts[1] && parts[1] !== due ? parts[1] : "Unassigned";
      store.tasks.unshift({ id: uid(), title: parts[0], owner, due, done: false, priority: "Normal" });
    });
    save("tasks", store.tasks);
    logActivity(`Created ${lines.length} tasks from ${meeting.title}`, "meetings", false);
    renderAll(); showToast(`${lines.length} tasks added`);
  }
});
function downloadText(text, name, type = "text/plain") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
$("#budgetForm")?.addEventListener("submit", (e) => {
  e.preventDefault(); const f = new FormData(e.target);
  if (!Array.isArray(store.budget)) store.budget = [];
  store.budget.unshift({ id: uid(), title: f.get("title"), kind: f.get("kind"), category: f.get("category"),
    amount: Number(f.get("amount") || 0), date: f.get("date") || todayISO(),
    eventId: String(f.get("eventId") || "") });
  save("budget", store.budget); e.target.reset();
  logActivity(`Budget: ${f.get("title")}`, "dashboard", false); renderAll(); showToast("Budget saved");
});
$("#duesForm")?.addEventListener("submit", (e) => {
  e.preventDefault(); const f = new FormData(e.target);
  if (!Array.isArray(store.dues)) store.dues = [];
  store.dues.unshift({ id: uid(), title: String(f.get("title") || "").trim(),
    amount: Number(f.get("amount") || 0), deadline: f.get("deadline") || "",
    howToPay: String(f.get("howToPay") || "").trim(), paid: [], budgetAdded: 0, closed: false });
  save("dues", store.dues); e.target.reset();
  logActivity(`Dues round: ${f.get("title")}`, "dashboard", false); renderAll(); showToast("Dues round started");
});
document.addEventListener("change", (e) => {
  const box = e.target.closest("[data-dues-paid]"); if (!box) return;
  const [roundId, memberId] = box.dataset.duesPaid.split(":");
  const round = (store.dues || []).find((x) => x.id === roundId); if (!round) return;
  round.paid = round.paid || [];
  round.paid = box.checked ? [...new Set([...round.paid, memberId])] : round.paid.filter((id) => id !== memberId);
  save("dues", store.dues); renderDues(); renderFollow();
  const s = duesStats(round);
  showToast(`${s.paid.length} of ${s.members.length} paid`);
});
document.addEventListener("click", async (e) => {
  const remind = e.target.closest("[data-dues-remind]");
  if (remind) {
    const round = (store.dues || []).find((x) => x.id === remind.dataset.duesRemind); if (!round) return;
    if (navigator.share) { try { await navigator.share({ text: duesReminderText(round) }); return; } catch (err) {} }
    await copyText(duesReminderText(round), remind);
    showToast("Reminder copied. Paste in WhatsApp or Messenger");
    return;
  }
  const bank = e.target.closest("[data-dues-bank]");
  if (bank) {
    const round = (store.dues || []).find((x) => x.id === bank.dataset.duesBank); if (!round) return;
    const s = duesStats(round);
    const delta = s.collected - Number(round.budgetAdded || 0);
    if (delta <= 0) { showToast("Nothing new to add"); return; }
    if (!Array.isArray(store.budget)) store.budget = [];
    store.budget.unshift({ id: uid(), title: `${round.title} (dues collected)`, kind: "Income",
      category: "Fees", amount: delta, date: todayISO() });
    round.budgetAdded = s.collected;
    save("budget", store.budget); save("dues", store.dues);
    logActivity(`Dues banked: ${round.title}`, "dashboard", false);
    renderAll(); showToast("Added to Budget");
    return;
  }
  const close = e.target.closest("[data-dues-close]");
  if (close) {
    const round = (store.dues || []).find((x) => x.id === close.dataset.duesClose); if (!round) return;
    round.closed = !round.closed;
    save("dues", store.dues); renderDues(); renderFollow();
    showToast(round.closed ? "Round closed" : "Round reopened");
  }
});
document.addEventListener("click", async (e) => {
  const rsvpBtn = e.target.closest("[data-meeting-rsvp]");
  if (rsvpBtn) {
    const [id, encName, value] = rsvpBtn.dataset.meetingRsvp.split("|");
    const meeting = (store.meetings || []).find((x) => x.id === id); if (!meeting) return;
    const name = decodeURIComponent(encName);
    meeting.rsvps = meeting.rsvps || {};
    if (meeting.rsvps[name] === value) delete meeting.rsvps[name]; else meeting.rsvps[name] = value;
    save("meetings", store.meetings); renderMeetings(); renderFollow();
    const s = meetingRsvp(meeting);
    showToast(s.quorum ? (s.met ? "Quorum met" : `Need ${s.need} more for quorum`) : `${s.going.length} going`);
    return;
  }
  const remindBtn = e.target.closest("[data-meeting-remind]");
  if (remindBtn) {
    const meeting = (store.meetings || []).find((x) => x.id === remindBtn.dataset.meetingRemind); if (!meeting) return;
    const s = meetingRsvp(meeting);
    const text = [`Hi everyone, quick RSVP check for ${meeting.title}${meeting.date ? ` on ${meeting.date}` : ""}:`, "",
      `${s.going.length} going so far${s.quorum ? ` — we need ${s.quorum} for quorum${s.met ? " (met)" : `, so ${s.need} more`}` : ""}.`,
      s.noReply.length ? `Still to reply: ${s.noReply.join(", ")}. Please reply Going, Maybe or Can't — it takes five seconds.` : "Everyone has replied. Thank you!",
      "", "Full details are in Campus Klub → Meetings."].join("\n");
    if (navigator.share) { try { await navigator.share({ text }); return; } catch (err) {} }
    await copyText(text, remindBtn);
    showToast("Reminder copied. Paste in WhatsApp or Messenger");
  }
});
const csvCell = (v) => `"${String(v ?? "").replace(/"/g, '""')}"`;
$("#memberExportBtn")?.addEventListener("click", () => {
  const rows = [["name","email","phone","gender","team","role"],
    ...store.members.map((m) => [m.name, m.email || "", m.gender === "female" ? "" : (m.phone || ""), m.gender || "", m.wing || "", m.role || ""])];
  downloadText(rows.map((r) => r.map(csvCell).join(",")).join("\n"), "campus-klub-members.csv", "text/csv");
  showToast("Members exported. Female phones hidden");
});
$("#memberCsv")?.addEventListener("change", async (e) => {
  const file = e.target.files[0]; if (!file) return;
  const text = await file.text();
  const lines = text.split(/\r?\n/).filter((l) => l.trim());
  if (!lines.length) { showToast("Empty CSV"); return; }
  const split = (line) => { const out=[]; let cur="", q=false;
    for (let i=0;i<line.length;i++){ const c=line[i];
      if (c==='"'){ if(q && line[i+1]==='"'){cur+='"';i++;} else q=!q; }
      else if (c==="," && !q){ out.push(cur.trim()); cur=""; } else cur+=c; }
    out.push(cur.trim()); return out; };
  const head = split(lines[0]).map((h) => h.toLowerCase());
  const hasHead = head.includes("name");
  const idx = (names, fallback) => { const i = head.findIndex((h) => names.includes(h)); return i >= 0 ? i : fallback; };
  const cols = { name: idx(["name","full name"],0), email: idx(["email"],1), phone: idx(["phone","mobile"],2),
    gender: idx(["gender"],3), wing: idx(["team","wing","department"],4), role: idx(["role"],5) };
  let added = 0, skipped = 0;
  for (const line of lines.slice(hasHead ? 1 : 0)) {
    const c = split(line); const name = c[cols.name]; if (!name) { skipped++; continue; }
    const email = c[cols.email] || "";
    if (store.members.some((m) => (email && m.email === email) || m.name.toLowerCase() === name.toLowerCase())) { skipped++; continue; }
    const g = String(c[cols.gender] || "other").toLowerCase();
    store.members.unshift({ id: uid(), name, email, phone: c[cols.phone] || "",
      gender: g.startsWith("f") ? "female" : g.startsWith("m") ? "male" : "other",
      wing: c[cols.wing] || "General", role: c[cols.role] || "Member", gbPhone: false });
    added++;
  }
  save("members", store.members); e.target.value = "";
  logActivity(`Imported ${added} members`, "members", false); renderAll();
  showToast(`${added} members added${skipped ? ", " + skipped + " skipped" : ""}`);
});
$("#reportBtn")?.addEventListener("click", () => {
  const income = (store.budget||[]).filter(x=>x.kind==="Income").reduce((a,x)=>a+Number(x.amount||0),0);
  const expense = (store.budget||[]).filter(x=>x.kind!=="Income").reduce((a,x)=>a+Number(x.amount||0),0);
  const text = `Campus Klub report\n${profile ? profile.club : "My club"} · ${new Date().toLocaleDateString()}\n\nMembers: ${store.members.length}\nEvents: ${store.events.length}\nTasks: ${store.tasks.filter(x=>x.done).length}/${store.tasks.length} done\nPosts: ${store.posts.length}\nMeetings: ${store.meetings.length}\nBudget balance: ${income-expense} (income ${income}, expenses ${expense})\n\nComing up\n${upcomingItems().slice(0,10).map(x=>"- "+x.title+" · "+x.date).join("\n") || "Nothing scheduled"}\n\nRecent activity\n${(store.activity||[]).slice(0,10).map(x=>"- "+x.text).join("\n")}`;
  downloadText(text, "campus-klub-report.txt"); showToast("Report downloaded");
});
$("#notifyBtn")?.addEventListener("click", async () => {
  if (!("Notification" in window)) { showToast("Alerts not supported here"); return; }
  const p = await Notification.requestPermission();
  showToast(p === "granted" ? "Alerts on" : "Alerts off");
  if (p === "granted") new Notification("Campus Klub", { body: "You will see club updates here while the app is open." });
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
    caption: ["Captions", "3 options, ready to copy.", [[savedCaptions.length, "saved"], [3, "languages"], [3, "options"]], []],
    pr: ["PR", "Releases, coverage, posts.", [[store.coverage.length, "coverage"], [store.posts.filter((x) => x.status === "Ready").length, "ready"], [store.posts.filter((x) => x.status === "Posted").length, "posted"]],
      ["Draft", "Ready", "Posted"].map((x) => [x, store.posts.filter((p) => p.status === x).length])],
    events: ["Events", "Checklists and tasks.", [[store.events.length, "events"], [openTasks, "open tasks"], [store.events.reduce((n, x) => n + (x.rsvp?.going || 0), 0), "going"]], []],
    members: ["Members", "Female numbers stay hidden.", [[store.members.length, "members"], [new Set(store.members.map((m) => m.wing)).size, "wings"], [store.members.filter((m) => m.gender === "female").length, "protected"]],
      [...new Set(store.members.map((m) => m.role))].map((r) => [r, store.members.filter((m) => m.role === r).length])],
    meetings: ["Meetings", "Agenda, minutes, actions.", [[store.meetings.length, "meetings"], [store.meetings.filter((x) => x.actions).length, "with actions"], [openTasks, "open tasks"]], []],
    docs: ["Documents", "For the next tenure.", [[store.docs.length, "files"], [new Set(store.docs.map((x) => x.category)).size, "types"], [store.docs.filter((x) => x.link).length, "linked"]],
      [...new Set(store.docs.map((x) => x.category))].map((c) => [c, store.docs.filter((x) => x.category === c).length])],
    opportunities: ["Opportunities", "Never miss a deadline.", [[store.opportunities.length, "open"], [savedOpps.length, "saved"], [store.opportunities.filter((x) => (new Date(x.deadline + "T00:00:00") - new Date()) / 86400000 <= 14 && new Date(x.deadline + "T00:00:00") >= new Date()).length, "closing soon"]], []],
    talk: ["Talk", "Channels, decisions, wiki.", [[(store.channels||[]).length, "channels"], [(store.messages||[]).length, "messages"], [(store.decisions||[]).length, "decisions"]], []],
    ai: ["AI Tools", "", [], []]
  };
  return data[id];
}

/* AI Tools top panel: main AI status + quick actions (reads device-only
   provider config directly; keys never shown, synced or exported). */
function aiTopStatus() {
  const names = { gemini: "Gemini", grok: "Grok", openrouter: "OpenRouter", groq: "Groq", builtin: "Built-in templates" };
  let cfg = {};
  try { cfg = JSON.parse(localStorage.getItem("ck_ai_key_local_only") || localStorage.getItem("ck_grok_key_local_only") || "{}"); } catch (e) {}
  const id = names[cfg.provider] ? cfg.provider : "gemini";
  const connected = id === "builtin" || !!(cfg.keys && cfg.keys[id]);
  const today = todayISO();
  const used = cfg.usage && cfg.usage.day === today ? cfg.usage.count : 0;
  return { id, name: names[id], connected, used, limit: cfg.dailyLimit || 30 };
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-ai-top]"); if (!b) return;
  const act = b.dataset.aiTop;
  if (act === "caption") { go("caption"); setTimeout(() => $("#captionGrokBtn")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80); }
  else if (act === "pr") { go("pr"); setTimeout(() => $("#prGrokBtn")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80); }
  else if (act === "setup") { go("settings"); setTimeout(() => $("#aiCard")?.scrollIntoView({ behavior: "smooth", block: "start" }), 80); }
});
function renderAITop(banner) {
  const s = aiTopStatus();
  banner.className = "summary-banner ai-top";
  banner.innerHTML = `<div class="ai-top-head"><h2>AI Tools</h2>
      <span class="badge ${s.connected ? "good" : "warn"}">${s.connected ? "Ready" : "Setup needed"}</span></div>
    <p class="ai-main-line">Main AI: <strong>${esc(s.name)}</strong> · ${s.id === "builtin" ? "free, offline templates" : s.connected ? "connected on this device" : "no key yet — add your free key"}</p>
    <div class="ai-top-stats">
      <div class="ai-stat"><strong>${window.CAMPUSKIT_AI_TOOLS.length}</strong><span>free-tier tools</span></div>
      <div class="ai-stat"><strong>${s.used}/${s.limit}</strong><span>AI today</span></div>
    </div>
    <div class="ai-top-actions">
      <button type="button" class="btn primary" data-ai-top="caption">Ask AI: captions</button>
      <button type="button" class="btn" data-ai-top="pr">Ask AI: press release</button>
      <button type="button" class="btn ghost" data-ai-top="setup">${s.connected && s.id !== "builtin" ? "Provider setup" : "Set up AI"}</button>
    </div>`;
}
function renderSummaries() {
  TOOLS.filter((t) => t.id !== "dashboard").forEach((t) => {
    const view = document.getElementById("view-" + t.id); if (!view) return;
    let banner = view.querySelector(".summary-banner");
    if (!banner) {
      banner = document.createElement("article"); banner.className = "summary-banner";
      const head = view.querySelector(".page-head");
      if (head) head.after(banner); else view.prepend(banner);
    }
    if (t.id === "ai") { banner.style.setProperty("--tool", t.color); banner.style.setProperty("--tool2", t.color2); renderAITop(banner); return; }
    banner.className = "summary-banner";
    const [title, text, stats, bars] = summaryData(t.id);
    const max = Math.max(1, ...bars.map((x) => x[1]));
    banner.style.setProperty("--tool", t.color); banner.style.setProperty("--tool2", t.color2);
    banner.innerHTML = `<div class="summary-stats">${stats.map(([v, l]) => `<div><strong>${v}</strong><span>${esc(l)}</span></div>`).join("")}</div>
      ${bars.length ? `<div class="mini-bars">${bars.slice(0, 4).map(([label, value]) =>
        `<div class="mini-bar"><span>${esc(label)}</span><span class="bar-track"><span class="bar-fill" style="display:block;width:${value / max * 100}%"></span></span><strong>${value}</strong></div>`).join("")}</div>` : ""}`;
  });
}
function renderFocus() {
  const box = $("#focusList"); if (!box) return;
  const tasks = [...store.tasks].sort((a, b) => Number(a.done) - Number(b.done) || String(a.due || "9999").localeCompare(String(b.due || "9999"))).slice(0, 3);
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
  $("#healthScore").textContent = `${health}%`;
}
function renderTemplates() {
  const box = $("#captionTemplates"); if (!box || box.children.length) return;
  const templates = [
    ["Workshop", "Energetic · English", "workshop", "energetic", "english", "linear-gradient(135deg,#b45309,#be185d)"],
    ["Orientation", "Warm · Bangla", "orientation", "warm", "bangla", "linear-gradient(135deg,#047857,#0e7490)"],
    ["Recruitment", "Energetic · Banglish", "recruitment", "energetic", "banglish", "linear-gradient(135deg,#6d28d9,#2563eb)"],
    ["Achievement", "Formal · English", "achievement", "formal", "english", "linear-gradient(135deg,#12365e,#be185d)"]
  ];
  box.innerHTML = templates.map(([title, sub, type, tone, lang, bg]) =>
    `<button class="template-card" type="button" data-template="${type}:${tone}:${lang}" style="background:${bg}"><strong>${title}</strong><span>${sub}</span></button>`).join("");
}
function renderMonth() {
  const grid = $("#monthGrid"); if (!grid) return;
  const now = new Date(), year = now.getFullYear(), month = now.getMonth();
  $("#monthTitle").textContent = now.toLocaleDateString(undefined, { month: "long", year: "numeric" });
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
    showToast(fmtDate(monthDay.dataset.monthDay));
  }
});
$("#exportBtn")?.addEventListener("click", () => {
  const data = {};
  /* Allowlist only: ck_ai_key_local_only (AI keys) and ck_sync
     (sign-in session) must never leave this device in an export. */
  const exportKeys = [...Object.keys(window.CAMPUSKIT_SEED),
    "profile", "navTabs", "theme", "seed", "savedCaptions", "savedOpps"];
  exportKeys.forEach((key) => {
    const raw = localStorage.getItem("ck_" + key);
    if (raw !== null) { try { data[key] = JSON.parse(raw); } catch {} }
    /* Collections never edited live only in memory (seed); export
       them too, or a fresh club's backup silently loses members. */
    else if (key in store) data[key] = structuredClone(store[key]);
  });
  if (Array.isArray(data.members)) data.members = data.members.map((m) =>
    m.gender === "female" ? { ...m, phone: "" } : m);
  const blob = new Blob([JSON.stringify({ app: "Campus Klub", version: APP_VERSION, exportedAt: new Date().toISOString(), data }, null, 2)], { type: "application/json" });
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob);
  a.download = "campus-klub-workspace.json"; a.click(); URL.revokeObjectURL(a.href);
  showToast("Exported");
});
$("#importFile")?.addEventListener("change", async (e) => {
  const file = e.target.files[0]; if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (parsed.app !== "Campus Klub" || !parsed.data || typeof parsed.data !== "object") throw new Error("bad file");
    Object.entries(parsed.data)
      .filter(([key]) => !["ai_key_local_only", "sync"].includes(key))
      .forEach(([key, value]) => localStorage.setItem("ck_" + key, JSON.stringify(value)));
    showToast("Imported"); setTimeout(() => location.reload(), 500);
  } catch { showToast("Wrong file"); }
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
    if(typeof showToast==="function") showToast("Colour saved");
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

/* ---------- v2.3 QR check-in, demo tour ---------- */
const checkinLink=(id)=>{const base=location.protocol.startsWith("http")?location.origin+location.pathname:"https://mehrabshawon.github.io/CampusKlub/";return base+"?checkin="+encodeURIComponent(id);};
document.addEventListener("click",async(e)=>{
  const qr=e.target.closest("[data-qr-event]");
  if(qr){const box=$("#qr-"+CSS.escape(qr.dataset.qrEvent));const link=checkinLink(qr.dataset.qrEvent);
    box.hidden=!box.hidden;
    if(!box.hidden) box.innerHTML=`<img alt="QR code for event check-in" width="180" height="180" loading="lazy" src="https://api.qrserver.com/v1/create-qr-code/?size=360x360&margin=12&data=${encodeURIComponent(link)}"><p class="muted small">Members scan at the door, then open Events → Attendance. QR image needs internet; the copy link works anywhere.</p><p class="output">${esc(link)}</p>`;
    return;}
  const cp=e.target.closest("[data-copy-checkin]");
  if(cp){await copyText(checkinLink(cp.dataset.copyCheckin),cp);showToast("Check-in link copied");}
});
(function(){const id=new URLSearchParams(location.search).get("checkin");if(!id)return;
  setTimeout(()=>{const ev=store.events.find(x=>x.id===id);go("events");
    if(!ev){showToast("Check-in event not in this club yet — join the club first");return;}
    const me=profile&&store.members.find(m=>m.name.toLowerCase()===String(profile.name||"").toLowerCase());
    if(me){ev.attendance=ev.attendance||[];if(!ev.attendance.includes(me.id))ev.attendance.push(me.id);save("events",store.events);renderEvents();showToast("Checked in: "+ev.name);}
    else showToast("Open Attendance and tick your name: "+ev.name);
  },600);})();
const TOUR=[["dashboard","Home","Your club at a glance: alerts, today, tools. Start here every day."],
["caption","Captions","Make ready-to-post captions in English, Bangla or Banglish. Copy and post."],
["pr","PR","Press releases, coverage log and post pipeline: Draft → In review → Approved → Posted, one named approver."],
["events","Events","Checklists, RSVP, QR check-in, venue bookings and tasks with priorities."],
["members","Members","Teams, roles, training sessions and contacts. Female phone numbers stay hidden."],
["meetings","Meetings","Agenda, minutes and action items that become tasks in one tap."],
["docs","Documents","Constitution, templates, minutes, budget and handover files, by category."],
["opportunities","Opportunities","Deadlines nobody should miss, with copy-ready reminders."],
["ai","AI Tools","Your main AI, quick writing actions, and tools for design, video and research."],
["settings","Live sync","Create an account, create your club, share the 6-letter code. Everyone sees updates in seconds."]];
let tourStep=0;
function renderTour(){const [view,title,body]=TOUR[tourStep];go(view);
  $("#tourStep").textContent=`Demo tour · ${tourStep+1} of ${TOUR.length}`;
  $("#tourTitle").textContent=title;$("#tourBody").textContent=body;
  $("#tourBack").disabled=tourStep===0;$("#tourNext").textContent=tourStep===TOUR.length-1?"Finish":"Next";}
function startTour(){tourStep=0;$("#tourOverlay").hidden=false;renderTour();}
$("#demoTourBtn")?.addEventListener("click",startTour);
$("#tourSkip")?.addEventListener("click",()=>{$("#tourOverlay").hidden=true;go("dashboard");});
$("#tourBack")?.addEventListener("click",()=>{if(tourStep>0){tourStep--;renderTour();}});
$("#tourNext")?.addEventListener("click",()=>{if(tourStep<TOUR.length-1){tourStep++;renderTour();}else{$("#tourOverlay").hidden=true;go("dashboard");showToast("Tour done — create your club in Settings");}});

/* ---------- v2.0 live sync bridge (used by sync.js) ---------- */
window.CampusKlubSyncBridge = {
  applying: false,
  keys: Object.keys(window.CAMPUSKIT_SEED),
  getState() { return structuredClone(store); },
  getProfile() { return profile; },
  applyState(state) {
    if (!state || typeof state !== "object") return false;
    const localPhones = {};
    (store.members || []).forEach((m) => { if (m.gender === "female" && m.phone) localPhones[m.id] = m.phone; });
    this.applying = true;
    try {
      for (const key of this.keys) {
        if (Array.isArray(state[key])) {
          store[key] = structuredClone(state[key]);
          if (key === "members") store.members.forEach((m) => {
            if (m.gender === "female") m.phone = localPhones[m.id] || "";
          });
          save(key, store[key]);
        }
      }
    } finally { this.applying = false; }
    renderAll();
    return true;
  }
};

/* ---------- AI: reliable BYOK providers + house style ----------
   Privacy by exclusion: reference writing used to distil this style is
   NOT bundled in the app, repository, APK or web build in any form --
   no raw text, examples, names, links or numbers. Only the generic
   formatting patterns below ship. Client-side encryption could not hide
   bundled text from a device owner, so the raw material stays out.
   No bundled/shared key: a shared key shares one quota and can stop work
   for 50-60 members. Each member's own free key = own quota. Keys live in
   a device-only localStorage entry, never club store/sync/export. */
const AI_KEY_LS = "ck_ai_key_local_only";
const AI_PROVIDERS = {
  gemini: { name: "Gemini", model: "gemini-3.5-flash-lite", link: "https://aistudio.google.com/apikey",
    help: "Recommended free default. Free Flash-Lite projects were reported at about 500 requests/day in Dec 2026 (Google does not guarantee limits; check AI Studio). Get a free key in Google AI Studio, paste it here." },
  grok: { name: "Grok", model: "grok-4.3", link: "https://console.x.ai",
    help: "Make Grok your main AI. No free Grok API exists to bundle and a Grok/X subscription is not API credit. Get a key at console.x.ai and add API credits there." },
  openrouter: { name: "OpenRouter", model: "openrouter/free", link: "https://openrouter.ai/keys",
    help: "Free models: reported 20/min and 50/day, or 1,000/day after buying $10 credits once (Dec 2026). Good backup provider." },
  groq: { name: "Groq", model: "openai/gpt-oss-20b", link: "https://console.groq.com/keys",
    help: "Fast free tier, but limits were cut in Dec 2026 (reported about 100 requests/day per model). Use as backup, not the club default." },
  builtin: { name: "Built-in templates", model: "", link: "",
    help: "Free and offline. Simple templates only; use a real AI provider above for polished captions and press releases." }
};
/* Style engine v2.8: compact statistical profile distilled from a large
   campus caption/press corpus. Patterns and proportions only -- no raw
   text, examples, names, links or numbers from the source material. */
const STYLE_PROFILE = {
  caption: [
    "Measured house profile: a typical caption is 90-140 words across 8-13 short lines (about 6 words a line), not one dense paragraph.",
    "Hook (first line, 7-12 words): bold-style opening line with one emoji, naming the moment or the stakes; curiosity or urgency, never a plain announcement label. Vary hooks: deadline, question (about 1 in 5), celebration, challenge, invitation.",
    "Voice: warm student-to-student. Mix 'you/your' (about half of captions) with 'we/our' club voice; contractions welcome; no corporate filler, no hype adjectives stacked.",
    "Body rhythm: one idea per line, blank line between beats. Order: hook -> what is happening and why it matters (2-4 lines) -> who it is for -> details -> call to action -> hashtags.",
    "Details: only facts given. When date/time/venue/deadline/link are given, put them in a clean labelled block (Date:, Time:, Venue:, Deadline:, Registration:) with a small emoji marker per line; never invent a fact, write [add: ...] for a missing essential.",
    "Call to action: one clear verb line near the end (join / register / tag your team / secure your spot / submit before the deadline). Tag-a-teammate prompts are common; use at most one.",
    "Emoji: 3-6 total, mostly at line starts as markers, never mid-sentence clusters. About 7 in 10 hooks carry one.",
    "Hashtags: exactly 3 by default (up to 5 for big events), always as the final line, specific to club/event/topic, no generic spam tags.",
    "Self-check before answering: hook under 12 words? Lines short? One CTA? Hashtags last? Every fact traceable to the user input?"
  ].join("\n"),
  press: [
    "Measured house profile: a full release runs 450-650 words in 10-14 short paragraphs when the facts support it; never pad with invented detail to reach length -- a shorter release with only given facts beats a long invented one.",
    "Headline: sentence case, present tense, about 10-14 words, names the club + event/result. No clickbait, no all-caps.",
    "Brief: one sentence directly under the headline with who, what, when, where.",
    "Lead paragraph: the news first -- what was held/announced, by whom, where, when, scale (teams/participants only if given).",
    "Body order: lead facts -> scale and participation -> guests/speakers/judges with full name + role + organisation (only if given) -> programme flow -> results/winners/prizes (only if given) -> organising team credit (only if given) -> closing forward-looking sentence on impact and continuity.",
    "Subheads: use 1-2 short section subheads in longer releases (for example programme, results, what is next) to break the text.",
    "Sentences: formal third person, active verbs, about 20-28 words a sentence, restrained adjectives. Campus vocabulary is natural: initiative, platform, participants, teams, session, successfully held/concluded -- use sparingly, not as filler.",
    "Quotes: only exact quotes supplied by the user, attributed with name and role. Never invent a quote, name, title, number, partner or prize.",
    "Numbers: use every concrete number the user gave (teams, participants, dates, prize amounts) exactly as given; mark missing essentials as [add: ...].",
    "Self-check before answering: headline sentence case? Brief present? Every name/number from the user? No invented quotes? Closing looks forward?"
  ].join("\n")
};
const CAPTION_STYLE = "Caption style engine (statistical pattern profile only; write fully original text, never reproduce or closely paraphrase any existing post):\n" + STYLE_PROFILE.caption;
const PRESS_STYLE = "Press-release style engine (statistical pattern profile only; write fully original text, never reproduce or closely paraphrase any existing release):\n" + STYLE_PROFILE.press;

/* Quality engine v2.9: type overlays + rubric + regenerate-if-weak.
   Quality first; the app checks structure locally and asks the AI to
   rewrite once when the draft fails the rubric. */
const CAPTION_TYPES = {
  workshop: "Workshop/session: hook on the skill or problem solved, who should attend, what they will walk away with; CTA register/join; labelled date/time/venue if given.",
  orientation: "Orientation: welcoming hook for newcomers, belonging and what the club does, meet-the-team warmth; CTA join/see you there; low pressure, high warmth.",
  competition: "Competition: stakes hook (prize, title, deadline), team size and eligibility if given, challenge tone; CTA form your team/register; tag-your-teammates prompt fits.",
  recruitment: "Recruitment: hook on identity and growth ('your people are here' energy without copying phrases), roles/wings if given, deadline pressure if given; CTA apply now; speak to first-years directly.",
  achievement: "Achievement/win: celebration hook naming the result first, credit the team, gratitude line, pride without arrogance; CTA congratulate/share; hashtags include the achievement theme.",
  announcement: "Announcement: news hook in line one (what changed), why it matters to members, what happens next; CTA stay tuned/read more; keep it crisp.",
  deadline: "Deadline/reminder: urgency hook with the time left if given, what closes, last clear instruction; CTA submit/register before it closes; repeat the deadline in the labelled block.",
  recap: "Recap: past-tense highlight hook, 2-3 concrete moments or numbers if given, thank participants/guests, forward look to the next one; CTA share your photos/tag us.",
  invitation: "Invitation: direct personal invite hook, who is invited and why they belong, labelled date/time/venue; CTA see you there/bring a friend."
};
const PRESS_TYPES = {
  report: "Event report: past tense, lead with what was held and scale, programme flow, guests, outcomes, closing continuity.",
  announcement: "Announcement: present/future tense, lead with the news and effective date, why it matters, what members/public should do next, contact close.",
  results: "Results/winners: lead with the winning result, then runners-up and prizes exactly as given, judges if given, quotes only if supplied, congratulations close.",
  call: "Call for participation: lead with the opportunity and deadline, eligibility and process exactly as given, benefits, how to apply, contact close. No invented deadlines or prizes.",
  partnership: "Partnership/collaboration: lead with both parties and purpose, what each side brings (only if given), expected impact, quotes only if supplied, forward close."
};
const QUALITY_RUBRIC = [
  "Quality rubric -- score your draft silently out of 10 before answering:",
  "Hook strength 2, structure/rhythm 2, voice/vibe fit 2, facts exact and complete 2, CTA/labels/hashtags or headline/brief/close 2.",
  "If the score is below 8, rewrite the weak parts first. Output only the final polished text, never the score or your reasoning.",
  "Vibe guardrails: human, specific, confident; no generic AI filler ('in today's fast-paced world', 'delve', 'unlock your potential', 'game-changer'), no stacked hype adjectives, no repeated sentence openings."
].join("\n");
function captionQuality(text) {
  const issues = []; let score = 10;
  const blocks = text.split(/\n\s*\n|(?=^\s*[1-5][.)]\s)/m).filter((b) => b.trim().length > 30);
  if (blocks.length < 3) { score -= 3; issues.push("give 5 clearly separated numbered captions"); }
  const tags = (text.match(/#\w+/g) || []).length;
  if (tags < 3) { score -= 2; issues.push("end each caption with 3 specific hashtags"); }
  if (!/\b(join|register|apply|tag|secure|submit|book|grab|sign up|see you|share|comment|follow)\b/i.test(text)) { score -= 2; issues.push("add one clear call to action per caption"); }
  const longLines = text.split("\n").filter((l) => l.split(/\s+/).length > 24).length;
  if (longLines > 2) { score -= 2; issues.push("break long lines into short one-idea lines"); }
  if (/delve|game-changer|unlock your potential|fast-paced world/i.test(text)) { score -= 2; issues.push("remove generic AI filler phrases"); }
  if (text.split(/\s+/).length < 180) { score -= 1; issues.push("each caption should be a full 70-130 words"); }
  return { score, issues };
}
function pressQuality(text) {
  const issues = []; let score = 10;
  const paras = text.split(/\n\s*\n/).filter((p) => p.trim());
  if (paras.length < 5) { score -= 3; issues.push("use headline, brief, then at least 4 body paragraphs"); }
  if (text.split(/\s+/).length < 220) { score -= 2; issues.push("develop the release fully from the given facts (aim 350-650 words when facts allow)"); }
  if (/delve|game-changer|unlock your potential|fast-paced world/i.test(text)) { score -= 2; issues.push("remove generic AI filler phrases"); }
  if (!/\b(held|announced|organised|organized|participants|teams|students|initiative|programme|program)\b/i.test(text)) { score -= 1; issues.push("use natural campus press vocabulary"); }
  const first = (paras[0] || "").trim();
  if (first.length > 160) { score -= 1; issues.push("headline should be one sentence-case line of about 10-14 words"); }
  return { score, issues };
}
async function askAIWithQuality(prompt, style, checker, btn) {
  let text = await askAI(prompt, style + "\n" + QUALITY_RUBRIC, { skipCooldown: true });
  const first = checker(text);
  if (first.score >= 8) return { text, score: first.score };
  if (btn) btn.textContent = "Polishing draft…";
  try {
    const retry = await askAI(prompt + "\n\nYour previous draft was weak. Fix exactly these points and rewrite fully:\n- " + first.issues.join("\n- ") + "\nPrevious draft:\n" + text, style + "\n" + QUALITY_RUBRIC, { skipCooldown: true });
    const second = checker(retry);
    return second.score >= first.score ? { text: retry, score: second.score } : { text, score: first.score };
  } catch (e) { return { text, score: first.score }; }
}
const aiCfg = () => { try { return JSON.parse(localStorage.getItem(AI_KEY_LS) || localStorage.getItem("ck_grok_key_local_only") || "{}"); } catch (e) { return {}; } };
const aiSaveCfg = (cfg) => localStorage.setItem(AI_KEY_LS, JSON.stringify(cfg));
const aiProvider = () => AI_PROVIDERS[aiCfg().provider] ? aiCfg().provider : "gemini";
function aiUsageToday(cfg) {
  const today = todayISO();
  if (!cfg.usage || cfg.usage.day !== today) cfg.usage = { day: today, count: 0, last: 0 };
  return cfg.usage;
}
function aiPaint() {
  const cfg = aiCfg(), id = aiProvider(), p = AI_PROVIDERS[id], u = aiUsageToday(cfg);
  if ($("#aiProvider")) $("#aiProvider").value = id;
  if ($("#grokModel")) $("#grokModel").value = (cfg.models && cfg.models[id]) || p.model;
  if ($("#grokKey")) $("#grokKey").value = cfg.keys && cfg.keys[id] ? "••••••••••••" : "";
  if ($("#aiDailyLimit")) $("#aiDailyLimit").value = cfg.dailyLimit || 30;
  if ($("#aiHelp")) $("#aiHelp").textContent = p.help;
  const link = $("#aiKeyLink"); if (link) { link.href = p.link || "#"; link.textContent = id === "builtin" ? "" : "Get a " + p.name + " key"; }
  if ($("#aiStatus")) $("#aiStatus").textContent = id === "builtin"
    ? "Built-in templates: free and offline."
    : cfg.keys && cfg.keys[id] ? p.name + " connected on this device. Key never syncs or exports."
    : p.name + " selected. Paste your own free key to write captions and press releases with AI.";
  if ($("#aiUsage")) $("#aiUsage").textContent = "Usage guard: " + u.count + " AI requests today on this device (limit " + (cfg.dailyLimit || 30) + "). This protects a shared quota from running out.";
}
async function askAI(prompt, style, opts) {
  const cfg = aiCfg(), id = aiProvider(), p = AI_PROVIDERS[id];
  if (id === "builtin") throw new Error("Built-in templates selected. Choose Gemini or Grok in Settings → AI provider, or use Make captions / Make release.");
  const key = cfg.keys && cfg.keys[id];
  if (!key) { go("settings"); throw new Error("Paste your free " + p.name + " API key in Settings → AI provider first."); }
  const u = aiUsageToday(cfg), limit = cfg.dailyLimit || 30;
  if (u.count >= limit) throw new Error("Daily AI limit reached on this device (" + limit + "). Raise it in Settings → AI provider, or use built-in templates. This guard stops one device draining a shared quota.");
  if (!(opts && opts.skipCooldown) && Date.now() - (u.last || 0) < 3000) throw new Error("Wait a few seconds between AI requests.");
  u.count++; u.last = Date.now(); aiSaveCfg(cfg); aiPaint();
  const model = (cfg.models && cfg.models[id]) || p.model;
  const system = "You help campus clubs write. Be accurate. Never invent names, dates, numbers, links or quotes. Keep output ready to use.\\n" + (style || "");
  let res;
  try {
    if (id === "gemini") {
      res = await fetch("https://generativelanguage.googleapis.com/v1beta/models/" + encodeURIComponent(model) + ":generateContent", {
        method: "POST", headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ systemInstruction: { parts: [{ text: system }] }, contents: [{ parts: [{ text: prompt }] }], generationConfig: { temperature: 0.7 } })
      });
    } else {
      const url = id === "grok" ? "https://api.x.ai/v1/chat/completions" : id === "groq" ? "https://api.groq.com/openai/v1/chat/completions" : "https://openrouter.ai/api/v1/chat/completions";
      res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json", Authorization: "Bearer " + key },
        body: JSON.stringify({ model, messages: [{ role: "system", content: system }, { role: "user", content: prompt }], temperature: 0.7 }) });
    }
  } catch (e) { throw new Error("Could not reach " + p.name + ". Check internet, or use Copy AI prompt as fallback."); }
  const data = await res.json().catch(() => null);
  if (!res.ok) {
    const msg = data && ((data.error && (data.error.message || data.error)) || data.message);
    throw new Error(res.status === 429 ? p.name + " quota/rate limit reached. Wait, switch provider in Settings, or use your own key so the club quota is not shared." : (msg || p.name + " error " + res.status + ". Check key and model."));
  }
  const text = id === "gemini"
    ? data && data.candidates && data.candidates[0] && data.candidates[0].content && data.candidates[0].content.parts && data.candidates[0].content.parts.map((x) => x.text || "").join("")
    : data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
  if (!text) throw new Error(p.name + " returned no text. Try again.");
  return text.trim();
}
$("#grokSaveBtn")?.addEventListener("click", () => {
  const cfg = aiCfg(), id = $("#aiProvider").value;
  cfg.provider = id; cfg.keys = cfg.keys || {}; cfg.models = cfg.models || {};
  const typed = $("#grokKey").value.trim();
  if (typed && !typed.startsWith("•")) cfg.keys[id] = typed;
  cfg.models[id] = $("#grokModel").value.trim() || AI_PROVIDERS[id].model;
  cfg.dailyLimit = Math.max(1, Math.min(500, parseInt($("#aiDailyLimit").value, 10) || 30));
  aiSaveCfg(cfg); aiPaint(); renderSummaries();
  showToast(cfg.keys[id] ? AI_PROVIDERS[id].name + " key saved on this device only" : "Provider saved. Paste a key to connect.");
});
$("#grokRemoveBtn")?.addEventListener("click", () => {
  const cfg = aiCfg(), id = aiProvider(); if (cfg.keys) delete cfg.keys[id];
  aiSaveCfg(cfg); aiPaint(); renderSummaries(); showToast(AI_PROVIDERS[id].name + " key removed from this device");
});
$("#aiProvider")?.addEventListener("change", () => {
  const cfg = aiCfg(); cfg.provider = $("#aiProvider").value; aiSaveCfg(cfg); aiPaint(); renderSummaries();
});
$("#grokTestBtn")?.addEventListener("click", async (e) => {
  const btn = e.currentTarget; btn.disabled = true; btn.textContent = "Testing…";
  try { const t = await askAI("Reply with exactly: AI connected"); showToast(t.slice(0, 80)); }
  catch (err) { showToast(err.message); }
  finally { btn.disabled = false; btn.textContent = "Test AI"; }
});
$("#captionGrokBtn")?.addEventListener("click", async (e) => {
  const f = new FormData($("#captionForm"));
  const btn = e.currentTarget; btn.disabled = true; btn.textContent = "Asking AI…";
  try {
    const type = f.get("type") || "announcement";
    const { text, score } = await askAIWithQuality(`Write 5 ready-to-post social media captions, each a full caption. Club: ${f.get("club") || "our club"}. Event/topic: ${f.get("event") || "our event"}. Type: ${type}. Tone: ${f.get("tone")}. Language: ${f.get("lang")}. Details given by user: ${f.get("detail") || "none"}. Number them 1-5. Vary the hook angle each time: deadline, question, celebration, challenge, invitation.`, CAPTION_STYLE + "\nType overlay: " + (CAPTION_TYPES[type] || CAPTION_TYPES.announcement), captionQuality, btn);
    const blocks = text.split(/\n(?=\s*[1-5][.)]\s)/).map((b) => b.replace(/^\s*[1-5][.)]\s*/, "").trim()).filter((b) => b.length > 30);
    const cards = (blocks.length >= 2 ? blocks : [text]).map((b, i) =>
      `<article class="item"><div class="row"><h3>Caption ${i + 1}</h3><span class="badge">${b.split(/\s+/).length} words</span></div><div class="output">${esc(b)}</div><p class="caption-meta"><button class="btn primary" type="button" data-copy="${esc(b)}">Copy</button> <button class="btn save-btn ${savedCaptions.includes(b) ? "saved" : ""}" type="button" data-save-caption="${esc(b)}">${savedCaptions.includes(b) ? "Saved" : "Save"}</button></p></article>`).join("");
    $("#captionOut").innerHTML = `<article class="item ai-featured"><div class="row"><h3>AI captions</h3><span class="badge">${esc(AI_PROVIDERS[aiProvider()].name)} · quality ${score}/10</span></div><p>Copy or save the one you like. Quality checked locally; weak drafts are rewritten automatically.</p></article>` + cards;
    logActivity("AI captions", "caption");
  } catch (err) { showToast(err.message); }
  finally { btn.disabled = false; btn.textContent = "Ask AI"; }
});
$("#prGrokBtn")?.addEventListener("click", async (e) => {
  const f = new FormData($("#prForm"));
  const btn = e.currentTarget; btn.disabled = true; btn.textContent = "Asking AI…";
  try {
    const ptype = f.get("ptype") || "report";
    const { text, score } = await askAIWithQuality(`Write a clean press release from only these facts. Headline idea: ${f.get("headline") || ""}. Club: ${f.get("club") || ""}. Place: ${f.get("place") || ""}. Date: ${f.get("date") || ""}. Details: ${f.get("body") || ""}. Exact quote if given: ${f.get("quote") || "none"}. Media contact if given: ${f.get("contact") || "none"}. Format: Headline, Brief, body paragraphs, media contact only if given.`, PRESS_STYLE + "\nType overlay: " + (PRESS_TYPES[ptype] || PRESS_TYPES.report), pressQuality, btn);
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    $("#prOut").innerHTML = `<article class="item ai-featured"><div class="row"><h3>AI press release</h3><span class="badge">${esc(AI_PROVIDERS[aiProvider()].name)} · quality ${score}/10 · ${text.split(/\s+/).length} words</span></div><div class="output">${esc(text)}</div><p><button class="btn primary" type="button" data-copy="${esc(text)}">Copy</button> <a class="btn" href="${url}" download="press-release.txt">Download</a></p></article>`;
    logActivity("AI press release", "pr");
  } catch (err) { showToast(err.message); }
  finally { btn.disabled = false; btn.textContent = "Ask AI to write"; }
});
aiPaint();
