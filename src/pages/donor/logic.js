// Donor actions (Member 01). Reads and writes the shared data only through core/store.js (spec section 3).
// The listing in progress (draft) lives on this phone only until it is submitted.
import { useSyncExternalStore } from "react";
import { DB, nowMin, toMin, fmtTime } from "../../core/store.js";
import { checkDonation } from "../../core/rules.js";
import { newNight, kitchenById, volunteerById, acceptedVolunteer, receiptTotals } from "../../core/flow.js";
import { seedTonight } from "../../core/ladder.js";
import STRINGS from "../../core/strings.json";

export const DONOR_ID = "DO-1";          // Imesh, Lotus Family Restaurant (sample data)
export const STORY_ID = "DN-0142";       // the demo story's donation (the other portals follow this ID)
const DRAFT_KEY = "donners_donor_draft_v1";
const DONOR_PREFS_KEY = "donners_donor_prefs_v1";

export const UNITS = ["portions", "rolls", "pieces", "packs", "kg"];
export const PACKAGING = ["boxes", "paper", "tubs", "sealed", "damaged"];
export const ALLERGENS = ["gluten", "milk", "egg", "nuts", "seafood", "soy"];
// Sample data uses English packaging names; map them to our option keys
const PACK_FROM_SAMPLE = { "Sealed food boxes": "boxes", "Paper bags": "paper" };

// ---------- draft (this phone only) ----------
const subs = new Set();
let draft = readJSON(DRAFT_KEY);
function readJSON(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }
function saveDraft(d) {
  draft = d;
  try { if (d) localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); else localStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
  subs.forEach((fn) => fn());
}
export function useDraft() {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => draft);
}
export function getDraft() { return draft; }
export function setDraft(patch) { saveDraft({ ...draft, ...patch }); }
export function setItem(i, patch) { saveDraft({ ...draft, items: draft.items.map((it, j) => (j === i ? { ...it, ...patch } : it)) }); }
export function addItem() { saveDraft({ ...draft, items: [...draft.items, newItem(draft.items.length + 1)], open: draft.items.length }); }
export function removeItem(i) {
  const items = draft.items.filter((_, j) => j !== i).map((it, j) => ({ ...it, id: "IT-" + (j + 1) }));
  saveDraft({ ...draft, items: items.length ? items : [newItem(1)], open: 0 });
}
export function clearDraft() { saveDraft(null); }
// Reset demo and the test set-ups also clear a half-finished listing on this phone
// (tester D-01, 13 Dec: started T1 on "Continue your listing" with an old draft)
DB.on("reset", () => saveDraft(null));

export function newItem(n) {
  return { id: "IT-" + n, name: "", category: "", qty: 1, unit: "portions", packaging: "", preparedAt: "", holding: "",
    tempC: "", tempMeasured: false, holdingSince: "", allergens: [] };
}

function donorOf(s) { return s.donors.find((x) => x.id === DONOR_ID); }

// A new listing starts a new evening in the demo, so the story can be run again from the start
function startEvening() {
  DB.update((s) => {
    s.donations = s.donations.filter((x) => !["DN-0142", "DN-0143", "DN-0144", "DN-0145", "DN-0146", "DN-0147"].includes(x.id));
    s.shares = []; s.recipients = []; s.smsLog = []; s.nextCode = 58;
    newNight(s);
    s.clock = { base: 18 * 60 + 50, startedAt: Date.now(), skip: 0 }; // 6:50 PM: the restaurant is closing
  }, "Donor started a listing");
}

// The saved pickup window is kept on the demo clock; on the listing screens it is shown in Sri Lanka time
function pickupInSLTime(p) { const by = clockShift(DB.get()); return { ...p, from: shiftHHMM(p.from, -by), to: shiftHHMM(p.to, -by) }; }

export function startNew() {
  startEvening();
  const p = pickupInSLTime(donorOf(DB.get()).savedPickup);
  saveDraft({ items: [newItem(1)], pickup: p, declared: false, open: 0, startedAt: Date.now(), repeated: false });
}

// "Repeat last donation": items, amounts, packaging, how it is kept and allergens come back.
// Times and temperature are today's, so they are always entered fresh (food safety).
export function repeatLast() {
  startEvening();
  const dn = donorOf(DB.get());
  const items = dn.lastDonation.map((x, i) => ({ ...newItem(i + 1), name: x.name, category: x.category, qty: x.qty, unit: x.unit,
    packaging: PACK_FROM_SAMPLE[x.packaging] || x.packaging, holding: x.holding, allergens: [...(x.allergens || [])] }));
  saveDraft({ items, pickup: pickupInSLTime(dn.savedPickup), declared: false, open: 0, startedAt: Date.now(), repeated: true });
}

// ---------- the food check, live (safety coach) and on submit ----------
export function ctxFor(s) { return { nowMin: nowMin(s), usualQty: donorOf(s).usualQty }; }
// ---------- Sri Lanka time on the listing screens (Member 02, 14 Dec) ----------
// The donor types real Sri Lanka times ("Now" = time in Colombo). The rest of the demo story runs on the
// demo evening clock, so times are moved onto that clock (same gap from "now") when the check runs and on submit.
export function slNowMin() {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Colombo", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const g = (k) => Number(parts.find((x) => x.type === k).value);
  return (g("hour") % 24) * 60 + g("minute");
}
export function clockShift(s) { return nowMin(s) - slNowMin(); }
const pad = (n) => String(n).padStart(2, "0");
export function minToHHMM(m) { m = ((Math.round(m) % 1440) + 1440) % 1440; return `${pad(Math.floor(m / 60))}:${pad(m % 60)}`; }
export function shiftHHMM(v, by) { return v ? minToHHMM(toMin(v) + by) : v; }
function itemsOnDemoClock(items, by) {
  return items.map((it) => ({ ...it, preparedAt: shiftHHMM(it.preparedAt, by), holdingSince: shiftHHMM(it.holdingSince, by) }));
}
// A time later than now (more than 5 min) is a typing mistake, so ask the donor to check it
function futureFields(it, real) {
  return ["preparedAt", "holdingSince"].filter((k) => {
    if (!it[k]) return false;
    let d = real - toMin(it[k]);
    if (d < -12 * 60) d += 24 * 60; // made yesterday evening, listed after midnight
    return d < -5;
  });
}
function withFuture(results, items, real) {
  return results.map((r, i) => {
    const fut = futureFields(items[i] || {}, real);
    return fut.length && r.result !== "blocked" ? { ...r, result: "info_needed", code: "future", fields: fut, vars: { ...r.vars, now: fmtTime(real) } } : r;
  });
}
function statusOf(results) {
  if (results.some((r) => r.result === "info_needed")) return "info_needed";
  if (results.some((r) => r.result === "blocked")) return "blocked";
  if (results.some((r) => r.result === "human_check")) return "submitted";
  return "eligible";
}
// Live check for the listing screens: results and safe-by in Sri Lanka time
export function liveCheck(s, items) {
  const by = clockShift(s), real = slNowMin();
  const c = checkDonation(itemsOnDemoClock(items, by), ctxFor(s));
  const results = withFuture(c.results, items, real).map((r) => ({ ...r, safeByMin: r.safeByMin != null ? r.safeByMin - by : null }));
  return { status: statusOf(results), results, safeBy: c.safeBy === "23:59" ? c.safeBy : shiftHHMM(c.safeBy, -by), nowMin: real };
}

function fill(str, vars) { return String(str || "").replace(/\{(\w+)\}/g, (_, k) => (vars[k] ?? "")); }
function ruleText(r) {
  const en = STRINGS.en || {};
  const vars = { ...r.vars, time: r.safeByMin != null ? fmtTime(r.safeByMin) : "", list: (r.fields || []).map((f) => en["f." + f.toLowerCase()] || f).join(", ") };
  if (r.result === "info_needed") return r.code === "measure" ? en["rule.measure"] : r.code === "future" ? fill(en["rule.future"], { ...vars, now: r.vars.now }) : fill(en["rule.missing"], vars);
  return fill(en["rule." + r.code], vars) || r.code;
}

function loadKg(items) {
  const per = { portions: 0.3, rolls: 0.06, pieces: 0.08, packs: 0.4, kg: 1 };
  return Math.round(items.reduce((a, it) => a + (Number(it.qty) || 0) * (per[it.unit] || 0.3), 0));
}

// Submit for food check. Returns the new status.
export function submitListing() {
  const dr = draft;
  let result;
  DB.update((s) => {
    const by = clockShift(s);
    const demoItems = itemsOnDemoClock(dr.items, by);
    const raw = checkDonation(demoItems, ctxFor(s));
    const results = withFuture(raw.results, dr.items, slNowMin());
    const check = { status: statusOf(results), results, safeBy: raw.safeBy };
    const now = Date.now(), min = nowMin(s);
    const prev = s.donations.find((x) => x.id === STORY_ID);
    const tries = (prev && !prev.match ? prev.tries || 0 : 0) + 1;
    s.donations = s.donations.filter((x) => x.id !== STORY_ID);
    const items = demoItems.map((it) => ({ ...it, qty: Number(it.qty), tempC: it.tempC === "" ? null : Number(it.tempC),
      packaging: packagingLabel(it.packaging), packKey: it.packaging }));
    const d = {
      id: STORY_ID, donorId: DONOR_ID, createdAt: now, createdMin: min, tries,
      items, pickup: { ...dr.pickup, from: shiftHHMM(dr.pickup.from, by), to: shiftHHMM(dr.pickup.to, by), area: dr.pickup.area || "Dehiwala" }, loadKg: loadKg(dr.items),
      status: check.status, safeBy: check.safeBy, ruleResults: check.results.map((r) => ({ ...r, rule: ruleText(r) })),
      listingSeconds: Math.round((now - dr.startedAt) / 1000), repeated: !!dr.repeated,
      match: null, ladder: [], handover: { volunteerAt: null, kitchenAt: null }, pickupCheck: {}, receipt: [],
      log: [{ at: now, atMin: min, who: "Imesh (donor)", what: "Submitted for food check" },
        { at: now, atMin: min, who: "Food check (rules)", what: "Result: " + check.status }],
    };
    s.donations.push(d);
    result = check.status;
  }, "Donor submitted a listing");
  if (result === "eligible" || result === "submitted") {
    DB.update((s) => { // Repeat last donation remembers this one
      const dn = donorOf(s);
      dn.lastDonation = dr.items.map((it) => ({ name: it.name, category: it.category, qty: Number(it.qty), unit: it.unit,
        packaging: it.packaging, holding: it.holding, allergens: it.allergens }));
      dn.completeListings = (dn.completeListings || 0) + 1;
      const by = clockShift(s);
      dn.savedPickup = { ...dn.savedPickup, ...dr.pickup, from: shiftHHMM(dr.pickup.from, by), to: shiftHHMM(dr.pickup.to, by) };
    }, "Saved as last donation");
    clearDraft();
    seedTonight({ keepStory: true }); // tonight's other sample listings arrive in the coordinator's queue (Member 04)
  }
  return result;
}

// D7: "Send the other items only" removes the blocked items and checks again
export function dropBlockedAndResubmit(results) {
  const blocked = new Set(results.filter((r) => r.result === "blocked").map((r) => r.itemId));
  const items = draft.items.filter((it) => !blocked.has(it.id)).map((it, j) => ({ ...it, id: "IT-" + (j + 1) }));
  saveDraft({ ...draft, items });
  return submitListing();
}
// D7: go back to the listing with the donor's own answers (after "Information needed" or "Blocked")
export function reopenDraft(d) {
  if (draft) return;
  saveDraft({ items: d.items.map((it) => ({ ...it, packaging: it.packKey || it.packaging, tempC: it.tempC ?? "" })),
    pickup: { ...d.pickup }, declared: false, open: 0, startedAt: Date.now(), repeated: d.repeated });
}

export function packagingLabel(key) {
  return { boxes: "Sealed food boxes", paper: "Paper bags", tubs: "Tubs with lids", sealed: "Original sealed pack", damaged: "Damaged packaging" }[key] || key;
}

// ---------- reading helpers for D1, D6, D8 ----------
export function storyDonation(s) { return s.donations.find((x) => x.id === STORY_ID && x.donorId === DONOR_ID); }
export function donor(s) { return donorOf(s); }

// Demo clock time for a log entry (entries from other portals only have a real timestamp)
export function clockOf(s, entry) {
  if (entry.atMin != null) return fmtTime(entry.atMin);
  const c = s.clock;
  return fmtTime(c.base + Math.floor((entry.at - c.startedAt) / 60000) + (c.skip || 0));
}
function logAt(s, d, re) { const e = (d.log || []).find((x) => re.test(x.what)); return e ? clockOf(s, e) : null; }

// The six steps of D6, built from what the other portals wrote (status, match, ladder, receipt)
export function trackerSteps(s, d) {
  const kitchen = d.match && kitchenById(s, d.match.kitchenId);
  const vId = acceptedVolunteer(d);
  const v = vId && volunteerById(s, vId);
  const declined = (d.ladder || []).filter((l) => l.reply === "declined" || l.reply === "no_reply").map((l) => volunteerById(s, l.volunteerId)?.name);
  const after = (...st) => st.includes(d.status);
  const tot = receiptTotals(d);
  return [
    { key: "submitted", done: true, when: clockOf(s, d.log[0]) },
    { key: d.status === "submitted" ? "check_wait" : "check", done: !after("submitted", "info_needed", "blocked"), now: d.status === "submitted",
      when: logAt(s, d, /eligible|Marked eligible/i) },
    { key: "matched", done: !!kitchen, vars: { kitchen: kitchen?.name || "", reason: d.match?.reason || "" }, when: logAt(s, d, /Rescue Match/i) },
    { key: v ? "volunteer" : "volunteer_wait", done: !!v && after("picked_up", "delivered"), now: !!kitchen && !after("picked_up", "delivered"),
      vars: { name: v?.name || "", declined: declined.filter(Boolean).join(", ") } },
    { key: "picked", done: after("picked_up", "delivered") && !!d.pickedUpAt, now: d.status === "picked_up", when: d.pickedUpAt || null },
    { key: "delivered", done: d.status === "delivered", vars: { a: tot.accepted, r: tot.rejected }, when: logAt(s, d, /Receipt check/i) },
  ];
}

// Impact for D1 / D8: only food the kitchen accepted counts (spec 6.5)
export function impactOf(d) {
  const counting = d && !["info_needed", "blocked", "cancelled_safe"].includes(d.status);
  if (!d || d.status !== "delivered") return { accepted: 0, rejected: 0, waiting: counting ? d.items.reduce((a, it) => a + it.qty, 0) : 0, rows: [] };
  const t = receiptTotals(d);
  const rows = d.items.map((it) => ({ it, r: (d.receipt || []).find((x) => x.itemId === it.id) || { accepted: 0, rejected: 0 } }));
  return { accepted: t.accepted, rejected: t.rejected, waiting: 0, rows };
}
// Tips from the receipt check, so the donor learns from every handover
export function tipFor(reason) {
  if (!reason) return null;
  if (/pack|bag|torn/i.test(reason)) return "d8.tip_pack";
  if (/hot|cold|temp/i.test(reason)) return "d8.tip_temp";
  if (/late|safe/i.test(reason)) return "d8.tip_late";
  return "d8.tip_other";
}

// Partner level from complete listings and ready-on-time %, never from amount (spec 6.4)
export function levelOf(dn) {
  const c = dn.completeListings || 0, r = dn.readyOnTimePct || 0;
  if (c >= 25 && r >= 95) return { level: "Gold", next: null };
  if (c >= 10 && r >= 90) return { level: "Silver", next: { level: "Gold", listings: 25, onTime: 95 } };
  return { level: "Bronze", next: { level: "Silver", listings: 10, onTime: 90 } };
}

// "Give at a regular time?" is saved on this phone in the prototype (a real app would tell kitchens)
export function getRegular() { return readJSON(DONOR_PREFS_KEY)?.regular || null; }
export function setRegular(v) { try { localStorage.setItem(DONOR_PREFS_KEY, JSON.stringify({ regular: v })); } catch { /* ignore */ } }

export function minutesBetween(hhmmA, hhmmB) { return toMin(hhmmB) - toMin(hhmmA); }
