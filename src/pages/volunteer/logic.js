// Volunteer + gamification actions on the shared store (Member 03). Lives in the volunteer folder (CONTRIBUTING: own folder only). Follows spec 6.2 (volunteer filters),
// 6.3 (backup ladder), 6.4 (points, streaks, badges, missions) and 6.5 (impact).
// Points use awardIfBoth() from flow.js, the same rule the kitchen's receipt check uses, so they are never counted twice.
// Extra fields (see donners/volunteer_integration.md):
//   ladder[].offeredAtMin (demo-clock minute of the offer), ladder[].reason, match.backups (ordered volunteer IDs from
//   Rescue Match: next feasible volunteers, then the crew lead), donation.alert = "ladder_exhausted" (E4).
import { useSyncExternalStore } from "react";
import { DB, nowMin, toMin, fmtTime } from "../../core/store.js";
import { awardIfBoth, kitchenById, volunteerById, receiptTotals, missionProgress, HOPE, newNight } from "../../core/flow.js";

export const OFFER_MIN = 10;   // spec 6.3: wait 10 min (demo clock; "Skip 10 min" moves it)
export const POINTS_RULE = "+10 when you and the kitchen both confirm the handover. Same for every mission, up to 50 a day.";

// ---------- this device's setting: whose phone this is (demo) ----------
const ME_KEY = "donners_vol_me_v1";
const subs = new Set();
const local = (k, d) => { try { return localStorage.getItem(k) ?? d; } catch { return d; } };
let device = { me: local(ME_KEY, "VO-1") };
function setDevice(patch) {
  device = { ...device, ...patch };
  try { localStorage.setItem(ME_KEY, device.me); } catch { /* ignore */ }
  subs.forEach((fn) => fn());
}
export function useDevice() {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => device);
}
export const setMe = (id) => setDevice({ me: id });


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
  if (pickupAt > toMin(d.pickup.to)) why.push(`You can't reach the pickup before it closes at ${fmtTime(toMin(d.pickup.to))}`);
  if (toMin(v.freeUntil) < arrive) why.push(`It ends after you are free: you'd reach the kitchen at ${fmtTime(arrive)}, you're free until ${fmtTime(toMin(v.freeUntil))}`);
  if (loadKg(d) > v.capacityKg) why.push(`${v.vehicle === "car" ? "Too heavy" : "Needs a car"}: the load is about ${loadKg(d)} kg and you can carry ${v.capacityKg} kg`);
  if (isHot(d) && !v.insulatedBag) why.push("Needs an insulated bag to keep the hot food hot");
  if (arrive > toMin(d.safeBy) - 15) why.push(`You can't reach the kitchen 15 minutes before the safe-by time (${fmtTime(toMin(d.safeBy))})`);
  return { ok: why.length === 0, why, toPickup, toKitchen, pickupAt, arrive };
}

export function currentOffer(d) {
  const last = d.ladder && d.ladder[d.ladder.length - 1];
  return d.status === "offered" && last && last.reply == null ? last : null;
}

// Seconds left to reply to an offer: 10 minutes on the demo clock ("Skip 10 min" in the demo controls moves it).
export function offerSecondsLeft(s, entry) {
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
  // Member 04 (12 Dec): only missions that already have a kitchen (eligible listings wait for the coordinator's Rescue Match)
  const unassigned = open.filter((d) => !currentOffer(d) && !d.match?.volunteerId && d.match?.kitchenId);
  const checked = unassigned.map((d) => ({ d, f: fits(s, v, d) }));
  const canTake = checked.filter((x) => x.f.ok);
  const noFit = checked.filter((x) => !x.f.ok);
  const active = s.donations.filter((d) => d.match?.volunteerId === vId && ["accepted", "picked_up"].includes(d.status));
  return { offers, active, canTake, noFit };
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

// V3: take an open mission that fits (nobody was offered it yet)
export function takeMission(id, vId) {
  let ok = false;
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    const v = volunteerById(s, vId);
    if (!d || !OPEN.includes(d.status) || currentOffer(d) || d.match?.volunteerId || !fits(s, v, d).ok) return;
    d.ladder = [...(d.ladder || []), { volunteerId: vId, offeredAt: Date.now(), offeredAtMin: nowMin(s), reply: "accepted", repliedAt: Date.now(), self: true }];
    d.status = "accepted";
    d.match.volunteerId = vId;
    d.log.push({ at: Date.now(), who: v.name, what: "Took the open mission" });
    ok = true;
  }, "Volunteer took an open mission");
  return ok;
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


// Open missions (sample data) so the volunteer feed is never empty: 3 that fit Sachini and Ashan, 2 that don't.
// They go to kitchens other than Hope Kitchen, so the kitchen portal's story stays the same, and they have no
// rule results, so the coordinator's queue does not list them until a volunteer takes one.
export const OPEN_MISSION_IDS = ["DN-0143", "DN-0144", "DN-0145", "DN-0146", "DN-0147"];
function addOpenMissions(s) {
    const open = (id, donorId, area, item, kitchenId, from, to, kg, safeBy, code) => ({
      id, donorId, createdAt: Date.now(),
      items: [{ id: "IT-1", packaging: "Sealed", allergens: [], holding: "room", ...item }],
      pickup: { address: `${s.donors.find((x) => x.id === donorId)?.business}, ${area} (sample address)`, area, from, to,
        contact: s.donors.find((x) => x.id === donorId)?.name.split(" ")[0], method: "call" },
      loadKg: kg, status: "matched", safeBy, handoverCode: code,
      match: { kitchenId, volunteerId: null, kitchenReply: null }, ladder: [],
      handover: {}, pickupCheck: {}, receipt: [], log: [{ at: Date.now(), who: "Sample", what: "Open mission (sample data)" }],
    });
    s.donations.push(open("DN-0145", "DO-2", "Mount Lavinia, near the station",
      { name: "Bread and buns", category: "bakery", qty: 30, unit: "pieces", allergens: ["gluten"] }, "KI-4", "19:45", "20:45", 3, "23:00", "3816"));
    s.donations.push(open("DN-0146", "DO-3", "Wellawatte, Galle Road",
      { name: "Packed biscuits", category: "packaged", qty: 20, unit: "packs", allergens: ["gluten", "milk"] }, "KI-3", "20:00", "21:00", 4, "23:59", "5092"));
    s.donations.push(open("DN-0147", "DO-4", "Mount Lavinia, beach side",
      { name: "Vegetable fried rice", category: "cooked", qty: 20, unit: "portions", holding: "hot", tempC: 63, tempMeasured: true, holdingSince: "19:40" },
      "KI-4", "19:50", "20:30", 6, "21:40", "7240"));
    s.donations.push(open("DN-0143", "DO-7", "Dehiwala, near the junction",
      { name: "Dry rations", category: "dry", qty: 30, unit: "packs" }, "KI-2", "19:30", "20:30", 35, "23:59", "2468"));
    s.donations.push(open("DN-0144", "DO-7", "Dehiwala, near the junction",
      { name: "Bread and buns", category: "bakery", qty: 15, unit: "pieces", allergens: ["gluten"] }, "KI-3", "21:30", "22:00", 2, "23:59", "1357"));
}

// The story now starts in the coordinator portal (Member 04's seedTonight), which does not add these.
// Add them once the story is running and they are missing (tester K-02: "Nothing in the Volunteer app right now").
export function ensureOpenMissions() {
  const s0 = DB.get();
  if (!s0.donations.some((d) => d.id === "DN-0142")) return;
  if (s0.donations.some((d) => OPEN_MISSION_IDS.includes(d.id))) return;
  DB.update((s) => { if (!s.donations.some((d) => OPEN_MISSION_IDS.includes(d.id))) addOpenMissions(s); }, "Volunteer open missions (sample)");
}

// DEMO ONLY: the story from spec step 3-4. Food check passed, Rescue Match approved, offer goes to Sachini.
export function startVolunteerDemo() {
  DB.update((s) => {
    s.donations = s.donations.filter((d) => !["DN-0142", "DN-0143", "DN-0144", "DN-0145", "DN-0146", "DN-0147"].includes(d.id));
    s.clock = { base: 19 * 60, startedAt: Date.now(), skip: 0 };
    s.shares = []; s.recipients = []; s.smsLog = []; s.nextCode = 58;
    newNight(s); // added by Member 02 (11 Dec test): kitchen counts start fresh when the story restarts
    const d = demoDonation(s);
    d.status = "offered";
    d.match.volunteerId = "VO-1";
    d.match.backups = ["VO-2", "VO-3"]; // Ashan, then Ravi (crew lead of Dehiwala Riders)
    d.ladder = [{ volunteerId: "VO-1", offeredAt: Date.now(), offeredAtMin: s.clock.base, reply: null }];
    d.handover = { volunteerAt: null, kitchenAt: null };
    d.log = [{ at: Date.now(), who: "Coordinator", what: "Approved Rescue Match: Hope Kitchen + Sachini" }];
    s.donations.push(d);
    addOpenMissions(s);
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
