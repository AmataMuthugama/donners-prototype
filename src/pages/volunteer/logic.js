// Volunteer + gamification actions on the shared store (Member 03). Lives in the volunteer folder (CONTRIBUTING: own folder only). Follows spec 6.2 (volunteer filters),
// 6.3 (backup ladder), 6.4 (points, streaks, badges, missions) and 6.5 (impact).
// Points use awardIfBoth() from flow.js, the same rule the kitchen's receipt check uses, so they are never counted twice.
// Extra fields (see donners/volunteer_integration.md):
//   ladder[].offeredAtMin (demo-clock minute of the offer), ladder[].reason, match.backups (ordered volunteer IDs from
//   Rescue Match: next feasible volunteers, then the crew lead), donation.alert = "ladder_exhausted" (E4).
import { useSyncExternalStore } from "react";
import { DB, nowMin, toMin, fmtTime } from "../../core/store.js";
import { awardIfBoth, kitchenById, volunteerById, confirmReceipt, kitchenAccept, receiptTotals, missionProgress, HOPE } from "../../core/flow.js";

export const OFFER_MIN = 10;   // spec 6.3: wait 10 min (demo clock; "Skip 10 min" moves it)
export const FAST_SEC = 10;    // spec 6.3: demo 10 s
export const POINTS_RULE = "+10 when you and the kitchen both confirm the handover. Same for every mission, up to 50 a day.";

// ---------- this device's settings: who am I (demo) and fast timer ----------
const ME_KEY = "donners_vol_me_v1", FAST_KEY = "donners_vol_fast_v1";
const subs = new Set();
const local = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
let device = { me: local(ME_KEY, "VO-1"), fast: local(FAST_KEY, "0") === "1" };
function setDevice(patch) {
  device = { ...device, ...patch };
  try { localStorage.setItem(ME_KEY, device.me); localStorage.setItem(FAST_KEY, device.fast ? "1" : "0"); } catch { /* ignore */ }
  subs.forEach((fn) => fn());
}
export function useDevice() {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => device);
}
export const setMe = (id) => setDevice({ me: id });
export const setFast = (on) => setDevice({ fast: !!on });


// Same demo donation as the kitchen's demo (core/flow.js), built here so this folder needs no changes to core/.
function demoDonation(s) {
  const now = Date.now();
  return {
    id: "DN-0142", donorId: "DO-1", createdAt: now - 20 * 60000,
    items: [
      { id: "IT-1", name: "Rice and curry", category: "cooked", qty: 25, unit: "portions", packaging: "Sealed food boxes",
        preparedAt: "18:15", holding: "hot", tempC: 62, tempMeasured: true, holdingSince: "18:15", allergens: [] },
      { id: "IT-2", name: "Bread rolls", category: "bakery", qty: 20, unit: "rolls", packaging: "Paper bags",
        preparedAt: "16:00", holding: "room", note: "Same-day bakery", tempC: null, tempMeasured: false, holdingSince: "16:00", allergens: ["gluten"] },
    ],
    pickup: { ...s.donors[0].savedPickup },
    loadKg: 9,
    status: "offered",
    safeBy: "20:15", // cooked meal: 2 h from leaving hot holding at 6:15 PM (spec 6.1)
    ruleResults: [
      { itemId: "IT-1", result: "human_check", rule: "Cooked meal: hot >= 60 °C, measured, registered kitchen only", reviewer: "Coordinator", decision: "eligible" },
      { itemId: "IT-2", result: "pass", rule: "Same-day bakery" },
    ],
    match: {
      kitchenId: HOPE, volunteerId: "VO-1", travelMin: 12, arriveAt: "19:20",
      scores: { time: 27, need: 25, travel: 16, fair: 12, fit: 8, total: 88 },
      reason: "Hope Kitchen needs 40 meals tonight, can keep them hot and is 12 minutes away.",
      alternatives: [{ kitchenId: "KI-4", total: 71 }, { kitchenId: "KI-2", total: 54 }],
      kitchenReply: null,
    },
    ladder: [], handover: { volunteerAt: null, kitchenAt: null }, pickupCheck: {}, receipt: [], log: [],
  };
}

// ---------- reading helpers ----------
export const isHot = (d) => d.items.some((i) => i.holding === "hot");
export const itemCount = (d) => d.items.reduce((a, i) => a + i.qty, 0);
export const loadKg = (d) => (d.loadKg != null ? d.loadKg : Math.round(itemCount(d) * 0.2)); // fallback is an estimate
export const title = (d) => d.items.map((i, n) => (n ? i.name.toLowerCase() : i.name)).join(" + ");
export const donorOf = (s, d) => s.donors.find((x) => x.id === d.donorId);

export function travelMin(s, a, b, vehicle) {
  const km = Math.hypot(a[0] - b[0], a[1] - b[1]);
  const kmh = (s.speedsKmh || {})[vehicle] || 15;
  return Math.max(1, Math.round((km / kmh) * 60));
}

// Spec 6.2 hard filters, volunteer side. why[] says in plain words why a mission is hidden.
export function fits(s, v, d) {
  const donor = donorOf(s, d), kitchen = kitchenById(s, d.match?.kitchenId);
  const toPickup = travelMin(s, v.xy, donor.xy, v.vehicle);
  const toKitchen = kitchen ? travelMin(s, donor.xy, kitchen.xy, v.vehicle) : 0;
  const pickupAt = Math.max(nowMin(s) + toPickup, toMin(d.pickup.from));
  const arrive = pickupAt + toKitchen;
  const why = [];
  if (pickupAt > toMin(d.pickup.to)) why.push("you can't reach the pickup in time");
  if (toMin(v.freeUntil) < arrive) why.push("they end after you are free");
  if (loadKg(d) > v.capacityKg) why.push(v.vehicle === "car" ? "the load is too heavy" : "they need a car");
  if (isHot(d) && !v.insulatedBag) why.push("they need an insulated bag");
  if (arrive > toMin(d.safeBy) - 15) why.push("they can't reach the kitchen in time");
  return { ok: why.length === 0, why, toPickup, toKitchen, pickupAt, arrive };
}

export function currentOffer(d) {
  const last = d.ladder && d.ladder[d.ladder.length - 1];
  return d.status === "offered" && last && last.reply == null ? last : null;
}

// Seconds left to reply to an offer: 10 demo-clock minutes, or 10 real seconds with the fast timer.
export function offerSecondsLeft(s, entry, fast) {
  if (fast) return Math.ceil((entry.offeredAt + FAST_SEC * 1000 - Date.now()) / 1000);
  const c = s.clock;
  const nowSec = c.base * 60 + (Date.now() - c.startedAt) / 1000 + (c.skip || 0) * 60;
  const startMin = entry.offeredAtMin != null ? entry.offeredAtMin : nowMin(s);
  return Math.ceil(startMin * 60 + OFFER_MIN * 60 - nowSec);
}

const OPEN = ["eligible", "matched", "offered"];
export function feed(s, vId) {
  const v = volunteerById(s, vId);
  const open = s.donations.filter((d) => OPEN.includes(d.status) && d.alert !== "ladder_exhausted");
  const offers = open.filter((d) => currentOffer(d)?.volunteerId === vId);
  const unassigned = open.filter((d) => !currentOffer(d) && !d.match?.volunteerId);
  const hidden = unassigned.filter((d) => !fits(s, v, d).ok);
  const hiddenWhy = [...new Set(hidden.flatMap((d) => fits(s, v, d).why))];
  const active = s.donations.filter((d) => d.match?.volunteerId === vId && ["accepted", "picked_up"].includes(d.status));
  return { offers, active, hiddenCount: hidden.length, hiddenWhy };
}

// ---------- actions ----------
export function saveAvailability(vId, f) {
  DB.update((s) => { Object.assign(volunteerById(s, vId), f); }, "Availability saved");
}

export function acceptOffer(id, vId) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    const last = currentOffer(d);
    if (!last || last.volunteerId !== vId) return;
    last.reply = "accepted"; last.repliedAt = Date.now();
    d.status = "accepted";
    d.match.volunteerId = vId;
    d.log.push({ at: Date.now(), who: volunteerById(s, vId).name, what: "Accepted the mission" });
  }, "Volunteer accepted");
}

// Decline or no reply. Spec 6.3: next feasible volunteer -> crew lead -> kitchen collects / partner pickup -> coordinator alert.
// match.backups holds Rescue Match's ordered alternatives (crew lead last). No penalty for declining.
export function passOffer(id, reply, reason) {
  let next = null;
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    const last = currentOffer(d);
    if (!last) return;
    last.reply = reply; last.repliedAt = Date.now(); if (reason) last.reason = reason;
    const who = volunteerById(s, last.volunteerId).name;
    d.log.push({ at: Date.now(), who, what: reply === "declined" ? `Declined${reason ? " (" + reason + ")" : ""}. No penalty.` : "No reply in time. No penalty." });
    const asked = new Set(d.ladder.map((l) => l.volunteerId));
    const order = d.match.backups || [];
    const nv = order.map((vid) => volunteerById(s, vid)).find((v) => v && !asked.has(v.id) && fits(s, v, d).ok);
    if (nv) {
      d.ladder.push({ volunteerId: nv.id, offeredAt: Date.now(), offeredAtMin: nowMin(s), reply: null });
      d.match.volunteerId = nv.id;
      d.log.push({ at: Date.now(), who: "Backup ladder", what: `Offered to the next volunteer (${nv.name})` });
      next = nv.name;
    } else {
      d.status = "matched";
      d.match.volunteerId = null;
      d.alert = "ladder_exhausted";
      d.log.push({ at: Date.now(), who: "Backup ladder", what: "Nobody accepted. Coordinator alerted: kitchen collects, partner pickup or safe cancel (E4)." });
    }
  }, reply === "declined" ? "Volunteer declined" : "Offer timed out");
  return next;
}

export function confirmPickup(id, vId, checks) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    if (d.match.volunteerId !== vId || d.status !== "accepted") return;
    d.pickupCheck = { ...checks, at: Date.now(), by: vId };
    d.status = "picked_up";
    d.pickedUpAt = fmtTime(nowMin(s)); // the kitchen's K4 shows this
    d.log.push({ at: Date.now(), who: volunteerById(s, vId).name, what: "Picked up after the checklist" });
  }, "Picked up");
}

export const handoverCodeOf = (s, d) => d.handoverCode || kitchenById(s, d.match?.kitchenId)?.handoverCode;

// V6: the volunteer side of the handover. Points come from awardIfBoth() only when the kitchen has also confirmed.
export function confirmHandover(id, vId, code) {
  const s0 = DB.get();
  const d0 = s0.donations.find((x) => x.id === id);
  if (String(code).replace(/\s/g, "") !== String(handoverCodeOf(s0, d0))) return "wrong";
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    d.handover = { ...(d.handover || {}), volunteerAt: Date.now() };
    d.log.push({ at: Date.now(), who: volunteerById(s, vId).name, what: "Entered the kitchen's handover code" });
    awardIfBoth(s, d);
  }, "Volunteer handover");
  return "ok";
}

// DEMO ONLY: act as Hope Kitchen (accept the offer if needed, then the receipt check with 2 torn rolls rejected).
export function demoKitchenCheck(id) {
  const d = DB.get().donations.find((x) => x.id === id);
  if (!d) return;
  if (d.match.kitchenReply !== "accepted") kitchenAccept(id);
  confirmReceipt(id, d.items.map((it) => it.category === "bakery"
    ? { itemId: it.id, accepted: it.qty - 2, rejected: 2, reason: "Bag torn" }
    : { itemId: it.id, accepted: it.qty, rejected: 0, reason: "" }));
}

// DEMO ONLY: the story from spec step 3-4. Food check passed, Rescue Match approved, offer goes to Sachini.
export function startVolunteerDemo() {
  DB.update((s) => {
    s.donations = s.donations.filter((d) => !["DN-0142", "DN-0143", "DN-0144"].includes(d.id));
    s.clock = { base: 19 * 60, startedAt: Date.now(), skip: 0 };
    s.shares = []; s.recipients = []; s.smsLog = []; s.nextCode = 58;
    const d = demoDonation(s);
    d.status = "offered";
    d.match.volunteerId = "VO-1";
    d.match.backups = ["VO-2", "VO-3"]; // Ashan, then Ravi (crew lead of Dehiwala Riders)
    d.ladder = [{ volunteerId: "VO-1", offeredAt: Date.now(), offeredAtMin: s.clock.base, reply: null }];
    d.handover = { volunteerAt: null, kitchenAt: null };
    d.log = [{ at: Date.now(), who: "Coordinator", what: "Approved Rescue Match: Hope Kitchen + Sachini" }];
    s.donations.push(d);
    // Two open missions that need a car or run too late, so the feed can show "hidden" honestly
    const extra = (id, name, category, qty, unit, kitchenId, from, to, loadKgValue, safeBy) => ({
      id, donorId: "DO-7", createdAt: Date.now(), items: [{ id: "IT-1", name, category, qty, unit, packaging: "Sealed", holding: "room", allergens: [] }],
      pickup: { address: "(sample)", area: "Dehiwala, near the junction", from, to, contact: "Kasun", method: "call" },
      loadKg: loadKgValue, status: "matched", safeBy, match: { kitchenId, volunteerId: null, kitchenReply: null }, ladder: [],
      handover: {}, pickupCheck: {}, receipt: [], log: [{ at: Date.now(), who: "Sample", what: "Open mission (sample data)" }],
    });
    s.donations.push(extra("DN-0143", "Dry rations", "dry", 30, "packs", "KI-2", "19:30", "20:30", 35, "23:59"));
    s.donations.push(extra("DN-0144", "Bread and buns", "bakery", 15, "pieces", "KI-3", "21:30", "22:00", 2, "23:59"));
  }, "Demo: volunteer offer");
  setMe("VO-1");
}

// ---------- gamification views ----------
export const BADGES = [
  { id: "first_handover", name: "First handover", rule: "1 handover the kitchen confirmed" },
  { id: "ten_handovers", name: "10 verified handovers", rule: "10 handovers the kitchen confirmed" },
  { id: "safe_handling", name: "Safe-handling basics", rule: "Short training, not a certificate" },
  { id: "crew_founder", name: "Crew founder", rule: "Start a crew in your area" },
];
export const badgesFor = (v) => BADGES.map((b) => ({ ...b, earned: (v.badges || []).includes(b.id) }));

export function leaderboard(s) {
  return s.crews.filter((c) => c.optedIn)
    .map((c) => ({ ...c, pct: Math.round((c.slotsKept / c.slotsTotal) * 100) }))
    .sort((a, b) => b.pct - a.pct);
}
export function setCrewOptIn(crewId, on) {
  DB.update((s) => { s.crews.find((c) => c.id === crewId).optedIn = !!on; }, "Leaderboard opt-in");
}

// G1: progress counts ONLY quantities accepted at the kitchen receipt check (spec 6.4, 6.5)
export function missionView(s, area = "Dehiwala") {
  const m = missionProgress(s, area);
  if (!m) return null;
  let rejected = 0, pending = 0;
  const tonight = [];
  for (const d of s.donations) {
    const k = kitchenById(s, d.match?.kitchenId);
    if (!k || k.area !== area) continue;
    if (d.status === "delivered") {
      const r = receiptTotals(d);
      rejected += r.rejected;
      tonight.push({ id: d.id, accepted: r.accepted, kitchen: k.name, donor: donorOf(s, d)?.business || "a donor" });
    } else if (["accepted", "picked_up"].includes(d.status)) pending += itemCount(d);
  }
  return { ...m, rejected, pending, tonight, pct: Math.min(100, (m.progress / m.target) * 100) };
}

export { HOPE };
