/* Campus Klub v2.2.0 — live sync via Supabase (free tier).
   No SDK bundle: plain fetch to Supabase Auth + PostgREST.
   Privacy: female members' phone numbers are stripped before upload
   and never leave the device. Offline: local data keeps working,
   pushes retry when back online. Polls every 5s while visible for club changes. */
(function () {
  const $ = (s) => document.querySelector(s);
  const LS = "ck_sync";
  let cfg = {};
  try { cfg = JSON.parse(localStorage.getItem(LS) || "{}"); } catch (e) { cfg = {}; }
  // config.js placeholders count as "not set"; real values there are used.
  const fileCfg = window.CAMPUSKIT_CONFIG || {};
  if (!cfg.url && fileCfg.SUPABASE_URL && !fileCfg.SUPABASE_URL.startsWith("PASTE_")) cfg.url = fileCfg.SUPABASE_URL;
  if (!cfg.key && fileCfg.SUPABASE_ANON_KEY && !fileCfg.SUPABASE_ANON_KEY.startsWith("PASTE_")) cfg.key = fileCfg.SUPABASE_ANON_KEY;
  let dirty = !!cfg.dirty, pushing = false, pushTimer = null;

  const persist = () => { cfg.dirty = dirty; localStorage.setItem(LS, JSON.stringify(cfg)); };
  const status = (msg) => { const el = $("#syncStatus"); if (el) el.textContent = msg; };
  const toast = (m) => { if (typeof showToast === "function") showToast(m); };
  const ready = () => !!(cfg.url && cfg.key);
  const signedIn = () => !!(cfg.session && cfg.session.access_token);
  const inClub = () => !!(cfg.clubId);

  function paint() {
    if ($("#syncUrl")) $("#syncUrl").value = cfg.url || "";
    if ($("#syncKey")) $("#syncKey").value = cfg.key || "";
    if ($("#syncEmail") && cfg.email) $("#syncEmail").value = cfg.email;
    if ($("#syncJoinCode") && cfg.code) $("#syncJoinCode").value = cfg.code;
    if (!ready()) status("Off. Server values missing — add them below.");
    else if (!signedIn()) status("Server ready. Create an account or sign in.");
    else if (!inClub()) status("Signed in as " + (cfg.email || "") + ". Create a club or join with a code.");
    else status("Live: " + (cfg.clubName || "club") + " · code " + (cfg.code || "") +
      (cfg.lastSync ? " · synced " + new Date(cfg.lastSync).toLocaleTimeString() : "") +
      (dirty ? " · waiting to upload" : ""));
  }

  async function api(path, opts = {}, auth = true) {
    const headers = { apikey: cfg.key, "Content-Type": "application/json", ...(opts.headers || {}) };
    if (auth && signedIn()) headers.Authorization = "Bearer " + cfg.session.access_token;
    else headers.Authorization = "Bearer " + cfg.key;
    const res = await fetch(cfg.url.replace(/\/$/, "") + path, { ...opts, headers });
    const text = await res.text();
    let data = null; try { data = text ? JSON.parse(text) : null; } catch (e) { data = text; }
    if (!res.ok) throw new Error((data && (data.message || data.msg || data.error_description || data.hint)) || ("HTTP " + res.status));
    return data;
  }

  async function refreshSession() {
    if (!cfg.session || !cfg.session.refresh_token) return false;
    try {
      const data = await api("/auth/v1/token?grant_type=refresh_token", {
        method: "POST", body: JSON.stringify({ refresh_token: cfg.session.refresh_token })
      }, false);
      cfg.session = data; persist(); return true;
    } catch (e) { return false; }
  }
  async function apiAuth(path, opts) {
    try { return await api(path, opts); }
    catch (e) {
      if (String(e.message).match(/jwt|token|401/i) && await refreshSession()) return api(path, opts);
      throw e;
    }
  }

  function sanitizedState() {
    const state = window.CampusKlubSyncBridge.getState();
    if (Array.isArray(state.members)) state.members = state.members.map((m) =>
      m.gender === "female" ? { ...m, phone: "" } : m);
    return state;
  }

  async function push() {
    if (!ready() || !signedIn() || !inClub() || pushing) return;
    pushing = true;
    try {
      await apiAuth("/rest/v1/ck2_workspaces", {
        method: "POST",
        headers: { Prefer: "resolution=merge-duplicates,return=representation" },
        body: JSON.stringify({ club_id: cfg.clubId, state: sanitizedState(),
          updated_by: cfg.session.user && cfg.session.user.id, updated_at: new Date().toISOString() })
      });
      dirty = false; cfg.lastSync = Date.now(); cfg.lastRemote = new Date().toISOString();
      persist(); paint();
    } catch (e) { dirty = true; persist(); status("Offline or server error. Changes saved on this device, will retry."); }
    finally { pushing = false; }
  }
  function queuePush() {
    if (!inClub()) return;
    dirty = true; persist(); paint();
    clearTimeout(pushTimer); pushTimer = setTimeout(push, 1200);
  }

  async function pull(manual) {
    if (!ready() || !signedIn() || !inClub()) { if (manual) toast("Set up live sync first"); return; }
    try {
      const rows = await apiAuth("/rest/v1/ck2_workspaces?club_id=eq." + cfg.clubId + "&select=state,updated_at,updated_by");
      const row = rows && rows[0];
      if (!row) { await push(); if (manual) toast("Uploaded your club data"); return; }
      const mine = cfg.session.user && cfg.session.user.id;
      if (row.updated_by !== mine && (!cfg.lastRemote || row.updated_at > cfg.lastRemote)) {
        if (window.CampusKlubSyncBridge.applyState(row.state)) { toast("Updated from club");
          try { if ("Notification" in window && Notification.permission === "granted" && document.hidden)
            new Notification("Campus Klub", { body: "Your club workspace was updated." }); } catch (e) {} }
      }
      cfg.lastRemote = row.updated_at; cfg.lastSync = Date.now(); persist(); paint();
      if (dirty) await push();
      else if (manual) toast("Up to date");
    } catch (e) { if (manual) toast("Sync failed: " + e.message); }
  }

  document.addEventListener("ck-save", (e) => {
    const bridge = window.CampusKlubSyncBridge;
    if (!bridge || bridge.applying) return;
    if (bridge.keys.includes(e.detail.key)) queuePush();
  });
  window.addEventListener("online", () => { if (dirty) push(); pull(false); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) pull(false); });
  setInterval(() => { if (!document.hidden) pull(false); }, 5000);

  const val = (id) => ($(id) ? $(id).value.trim() : "");
  $("#syncSaveServer")?.addEventListener("click", () => {
    cfg.url = val("#syncUrl").replace(/\/$/, ""); cfg.key = val("#syncKey");
    persist(); paint(); toast(ready() ? "Server saved" : "Paste URL and anon key");
  });
  async function authFlow(signUp) {
    if (!ready()) { toast("Save server first"); return; }
    const email = val("#syncEmail"), password = val("#syncPassword");
    if (!email || password.length < 8) { toast("Email and 8+ character password"); return; }
    try {
      const data = await api(signUp ? "/auth/v1/signup" : "/auth/v1/token?grant_type=password", {
        method: "POST", body: JSON.stringify({ email, password })
      }, false);
      cfg.email = email;
      if (data && data.access_token) { cfg.session = data; persist(); paint(); toast("Signed in"); pull(false); }
      else { persist(); paint(); toast("Account made. Confirm email if asked, then sign in."); }
    } catch (e) { toast(e.message); }
  }
  $("#syncSignUp")?.addEventListener("click", () => authFlow(true));
  $("#syncSignIn")?.addEventListener("click", () => authFlow(false));
  $("#syncSignOut")?.addEventListener("click", () => {
    cfg.session = null; cfg.clubId = null; cfg.code = null; cfg.clubName = null;
    persist(); paint(); toast("Signed out. Local data kept.");
  });
  $("#syncCreateClub")?.addEventListener("click", async () => {
    if (!signedIn()) { toast("Sign in first"); return; }
    const name = val("#syncClubName") || val("#syncName") || "My Club";
    try {
      const rows = await apiAuth("/rest/v1/rpc/create_club", {
        method: "POST", body: JSON.stringify({ club_name: name,
          member_name: val("#syncName") || name, member_wing: val("#syncWing"),
          member_gender: val("#syncGender") || "other", member_email: cfg.email || "" })
      });
      const club = Array.isArray(rows) ? rows[0] : rows;
      cfg.clubId = club.id; cfg.code = club.join_code; cfg.clubName = club.name;
      persist(); paint(); await push(); toast("Club live. Share code " + cfg.code);
    } catch (e) { toast(e.message); }
  });
  $("#syncJoinClub")?.addEventListener("click", async () => {
    if (!signedIn()) { toast("Sign in first"); return; }
    const code = val("#syncJoinCode").toUpperCase();
    if (!code) { toast("Paste the join code"); return; }
    try {
      const rows = await apiAuth("/rest/v1/rpc/join_club", {
        method: "POST", body: JSON.stringify({ code,
          member_name: val("#syncName") || "Member", member_wing: val("#syncWing"),
          member_role: val("#syncRole") || "Executive",
          member_gender: val("#syncGender") || "other", member_email: cfg.email || "" })
      });
      const club = Array.isArray(rows) ? rows[0] : rows;
      cfg.clubId = club.id; cfg.code = club.join_code; cfg.clubName = club.name; cfg.lastRemote = null;
      persist(); paint(); await pull(true);
    } catch (e) { toast(e.message); }
  });
  $("#syncNow")?.addEventListener("click", async () => { if (dirty) await push(); await pull(true); });

  paint();
  if (inClub()) pull(false);
  window.CampusKlubSync = { push, pull, paint, sanitizedState };
})();
