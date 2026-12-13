// DONNERS store (spec section 4): DB.get(), DB.update(fn), DB.on(event, fn), DB.reset(), DB.log(who, what), DB.setOffline(bool)
// One shared state in localStorage, so every role (and every browser tab) sees the same data.
// Offline (E6): changes stay on this device in a queue and are written to the shared state when back online.
import { useSyncExternalStore } from "react";
import { initialState } from "./data.js";
import { translate, currentLang } from "./prefs.js";

const KEY = "donners_db_v1";
const LOCAL_KEY = "donners_db_local_v1"; // this device's copy while offline
const listeners = {};

function read(key) {
  try { const raw = localStorage.getItem(key); return raw ? JSON.parse(raw) : null; } catch { return null; }
}
function write(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage full or blocked */ }
}

let cache = null;
function load() {
  const local = read(LOCAL_KEY);
  if (local && local.offline) return local;
  return read(KEY) || initialState();
}

function emit(event, payload) {
  (listeners[event] || []).forEach((fn) => fn(payload));
  if (event !== "change") (listeners.change || []).forEach((fn) => fn(payload));
}

export const DB = {
  get() {
    if (!cache) { cache = load(); if (!read(KEY)) write(KEY, cache); }
    // Member 04 (13 Dec, from a phone test): the demo clock follows real time. Left open overnight it ran ~18 hours,
    // so every safe-by time had passed and every offer timed out. After 4 real hours we start the demo evening again
    // (same base time, data kept), so an old tab or a next-day test never opens on a broken clock.
    if (cache.clock && Date.now() - cache.clock.startedAt > CLOCK_STALE_MS) {
      cache = { ...cache, clock: { ...cache.clock, startedAt: Date.now(), skip: 0 } };
      write(KEY, cache);
    }
    return cache;
  },
  update(fn, label) {
    const draft = structuredClone(DB.get());
    fn(draft);
    if (draft.offline) {
      draft.queued = [...(draft.queued || []), { at: Date.now(), what: label || "change" }];
      write(LOCAL_KEY, draft);
    } else {
      write(KEY, draft);
    }
    cache = draft;
    emit("change", draft);
    return draft;
  },
  on(event, fn) {
    (listeners[event] = listeners[event] || []).push(fn);
    return () => { listeners[event] = listeners[event].filter((f) => f !== fn); };
  },
  reset() {
    cache = initialState();
    write(KEY, cache);
    try { localStorage.removeItem(LOCAL_KEY); } catch { /* ignore */ }
    emit("reset", cache);
  },
  log(who, what) {
    DB.update((s) => { s.log.push({ at: Date.now(), who, what }); }, what);
  },
  setOffline(on) {
    const s = structuredClone(DB.get());
    if (on) {
      s.offline = true; s.queued = [];
      write(LOCAL_KEY, s);
    } else {
      const synced = (s.queued || []).length;
      s.offline = false; s.queued = [];
      write(KEY, s);
      try { localStorage.removeItem(LOCAL_KEY); } catch { /* ignore */ }
      cache = s;
      emit("synced", { synced });
    }
    cache = s;
    emit("change", s);
  },
};

// Other tabs (for example the volunteer page in another tab) changed the shared state
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === KEY || e.key === LOCAL_KEY) { cache = load(); emit("change", cache); }
  });
  window.DB = DB; // so plain-HTML pages and the browser console can use the same API
}

// React hook: re-renders when the store changes
let version = 0;
DB.on("change", () => { version++; });
function subscribe(cb) { return DB.on("change", cb); }
export function useDB() {
  useSyncExternalStore(subscribe, () => version);
  return DB.get();
}

// ---------- demo clock ----------
const CLOCK_STALE_MS = 4 * 60 * 60 * 1000;
export function nowMin(state) {
  const c = state.clock;
  return c.base + Math.floor((Date.now() - c.startedAt) / 60000) + (c.skip || 0);
}
export function toMin(hhmm) { const [h, m] = hhmm.split(":").map(Number); return h * 60 + m; }
export function fmtTime(min) {
  min = ((min % 1440) + 1440) % 1440;
  const h = Math.floor(min / 60), m = min % 60, ap = h >= 12 ? "PM" : "AM";
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${ap}`;
}
export function fmtShort(min) { // "7:30" style for SMS (no AM/PM, plain characters)
  min = ((min % 1440) + 1440) % 1440;
  const h = Math.floor(min / 60), m = min % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")}`;
}
export function fmtRange(fromHHMM, toHHMM) { // "7:30 – 8:00 PM"
  const a = fmtTime(toMin(fromHHMM)), b = fmtTime(toMin(toHHMM));
  return a.slice(-2) === b.slice(-2) ? `${a.slice(0, -3)} – ${b}` : `${a} – ${b}`;
}
export function fmtLeft(mins) {
  // Uses the viewer's language (EN / SI / TA)
  const L = currentLang();
  if (mins <= 0) return translate(L, "time.up");
  const h = Math.floor(mins / 60), m = mins % 60;
  return h ? translate(L, "time.left_h", { h, m }) : translate(L, "time.left_m", { m });
}
export function timerState(minsLeft) {
  if (minsLeft <= 15) return "urgent";
  if (minsLeft <= 60) return "soon";
  return "normal";
}

// Real connection loss (for example airplane mode) switches the app to offline mode too,
// and syncs the queue when the connection comes back (E6). The demo switch still works on its own.
if (typeof window !== "undefined") {
  window.addEventListener("offline", () => { if (!DB.get().offline) DB.setOffline(true); });
  window.addEventListener("online", () => { if (DB.get().offline) DB.setOffline(false); });
}
