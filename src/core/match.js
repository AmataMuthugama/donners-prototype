// Rescue Match (spec 6.2) · OWNER: Member 04. "Simulated AI: rules + sample data".
// 1. Hard filters remove every kitchen and volunteer that cannot take the food safely or in time.
// 2. Each remaining kitchen + volunteer pair gets a 0–100 score from 5 factors (weights editable on C3).
// 3. Output: best plan + 2 alternatives, each with score bars and one plain sentence built from the top factors.
// Never shown: accuracy percentages. Never used: speed records, ratings, past distance.
import { nowMin, toMin, fmtTime } from "./store.js";

export const DEFAULT_WEIGHTS = { time: 30, need: 25, travel: 20, fair: 15, fit: 10 };
export const FACTORS = [
  { key: "time", name: "Time margin to safe-by", help: "How long before the safe-by time the food reaches the kitchen" },
  { key: "need", name: "Kitchen's unmet need", help: "Meals the kitchen still needs tonight (need − received)" },
  { key: "travel", name: "Travel time", help: "Volunteer to pickup, then pickup to kitchen" },
  { key: "fair", name: "Fairness", help: "Not served recently, low share of food this month" },
  { key: "fit", name: "Volunteer fit", help: "Lives in the pickup area and rides with that area's crew" },
];
export const DEMO_DATE = "2026-12-12"; // "tonight" for the fairness factor (sample data)
const SAFETY_BUFFER = 15;             // reach the kitchen at least 15 min before safe-by (spec 6.2)

export const getWeights = (s) => ({ ...DEFAULT_WEIGHTS, ...(s.matchWeights || {}) });
export const isCrewLead = (v) => (v.badges || []).includes("crew_founder");
export const unmetNeed = (k) => Math.max(0, (k.needToday || 0) - (k.receivedToday || 0));

export function travel(s, a, b, vehicle) {
  const km = Math.hypot(a[0] - b[0], a[1] - b[1]);
  const kmh = (s.speedsKmh || {})[vehicle] || 15;
  return Math.max(1, Math.round((km / kmh) * 60));
}
const needsStorage = (d) => [...new Set(d.items.filter((i) => ["hot", "chilled"].includes(i.holding) && i.category === "cooked").map((i) => i.holding))];
const isHotLoad = (d) => d.items.some((i) => i.holding === "hot");
export const loadOf = (d) => (d.loadKg != null ? d.loadKg : Math.max(1, Math.round(d.items.reduce((a, i) => a + i.qty, 0) * 0.2)));
const mealQty = (d) => d.items.filter((i) => i.category === "cooked").reduce((a, i) => a + i.qty, 0) || d.items.reduce((a, i) => a + i.qty, 0);

// ---------- 1. hard filters ----------
export function kitchenCheck(s, d, k, excluded = []) {
  const why = [];
  const cats = [...new Set(d.items.map((i) => i.category))];
  const missingCat = cats.filter((c) => !(k.acceptsCategories || []).includes(c));
  const missingStore = needsStorage(d).filter((st) => !(k.storage || []).includes(st));
  const latest = toMin(d.safeBy) - SAFETY_BUFFER;
  if (excluded.includes(k.id)) why.push("Said no to this donation earlier");
  if (missingStore.length) why.push(`No ${missingStore.join(" or ")} storage tonight`);
  if (missingCat.length) why.push(`Does not take ${missingCat.join(", ")} food`);
  if (unmetNeed(k) <= 0) why.push("Already has the meals it needs tonight");
  if (toMin(k.open[0]) > latest) why.push(`Closed until ${fmtTime(toMin(k.open[0]))}, after the latest safe arrival (${fmtTime(latest)})`);
  else if (toMin(k.open[1]) <= Math.max(nowMin(s), toMin(d.pickup.from))) why.push(`Closes at ${fmtTime(toMin(k.open[1]))}, before the food can arrive`);
  return { k, ok: why.length === 0, why };
}

export function volunteerCheck(s, d, v, excluded = []) {
  const why = [];
  const load = loadOf(d);
  if (excluded.includes(v.id)) why.push("Already offered this donation");
  if (load > v.capacityKg) why.push(`Can carry ${v.capacityKg} kg, the load is about ${load} kg`);
  if (isHotLoad(d) && !v.insulatedBag) why.push("No insulated bag for hot food");
  if (toMin(v.freeUntil) <= Math.max(nowMin(s), toMin(d.pickup.from))) why.push(`Free only until ${fmtTime(toMin(v.freeUntil))}`);
  return { v, ok: why.length === 0, why };
}

// The pair check: timing for this volunteer going to this kitchen
export function pairTiming(s, d, v, k) {
  const donor = s.donors.find((x) => x.id === d.donorId);
  const from = donor ? donor.xy : [0, 0];
  const toPickup = travel(s, v.xy, from, v.vehicle);
  const toKitchen = travel(s, from, k.xy, v.vehicle);
  const pickupAt = Math.max(nowMin(s) + toPickup, toMin(d.pickup.from));
  const arrive = pickupAt + toKitchen;
  const latest = toMin(d.safeBy) - SAFETY_BUFFER;
  const why = [];
  if (pickupAt > toMin(d.pickup.to)) why.push(`Reaches the pickup at ${fmtTime(pickupAt)}, after it closes`);
  if (arrive > latest) why.push(`Arrives ${fmtTime(arrive)}, later than safe-by − 15 min (${fmtTime(latest)})`);
  if (arrive > toMin(v.freeUntil)) why.push(`Arrives after ${v.name} is free (${fmtTime(toMin(v.freeUntil))})`);
  if (arrive < toMin(k.open[0])) why.push(`${k.short || k.name} is still closed at ${fmtTime(arrive)}`);
  if (arrive > toMin(k.open[1])) why.push(`${k.short || k.name} has closed by ${fmtTime(arrive)}`);
  return { ok: why.length === 0, why, toPickup, toKitchen, pickupAt, arrive, margin: toMin(d.safeBy) - arrive };
}

// ---------- 2. score ----------
function daysSince(date) {
  const ms = new Date(DEMO_DATE + "T00:00:00") - new Date(date + "T00:00:00");
  return Math.max(0, Math.round(ms / 86400000));
}
export function scorePair(s, d, v, k, timing, weights) {
  const window = Math.max(1, toMin(d.safeBy) - nowMin(s));
  const crew = s.crews.find((c) => c.id === v.crewId);
  const area = d.pickup.area || s.donors.find((x) => x.id === d.donorId)?.area;
  const r = {
    time: Math.max(0, Math.min(1, timing.margin / window)),
    need: Math.min(1, unmetNeed(k) / Math.max(1, mealQty(d))),
    travel: Math.max(0, 1 - (timing.toPickup + timing.toKitchen) / 60),
    fair: 0.5 * Math.min(1, daysSince(k.servedLast) / 7) + 0.5 * Math.max(0, 1 - (k.shareThisMonth || 0) / 0.3),
    fit: (v.area === area ? 0.6 : 0) + (crew && crew.area === area ? 0.4 : 0),
  };
  const sumW = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
  const points = {};
  let total = 0;
  FACTORS.forEach(({ key }) => {
    const p = (r[key] * weights[key]) / sumW * 100;
    points[key] = Math.round(p);
    total += p;
  });
  points.total = Math.round(total);
  return { ratio: r, points };
}

// ---------- 3. reason sentence (kitchen part first, then the 2 strongest other factors) ----------
export function reasonFor(s, d, plan) {
  const { k, v, timing, ratio } = plan;
  const kn = k.short || k.name;
  const store = needsStorage(d);
  const keep = store.length ? ` and can keep them ${store.join(" and ")}` : "";
  const crew = s.crews.find((c) => c.id === v.crewId);
  const phrases = {
    time: `the food arrives ${timing.margin} minutes before its safe-by time`,
    travel: `${v.name} is ${timing.toPickup} min from the pickup and the trip to the kitchen takes ${timing.toKitchen} min`,
    fair: daysSince(k.servedLast) >= 5 ? `${kn} has not had a donation for ${daysSince(k.servedLast)} days` : `${kn} has had a small share this month`,
    fit: crew ? `${v.name} rides with ${crew.name} in this area` : `${v.name} lives in this area`,
  };
  const top = ["time", "travel", "fair", "fit"].sort((a, b) => ratio[b] - ratio[a]).slice(0, 2);
  return `${kn} needs ${unmetNeed(k)} meals tonight${keep}; ${phrases[top[0]]}, and ${phrases[top[1]]}.`;
}

function mostCommon(list) {
  const n = {}; list.forEach((x) => { n[x] = (n[x] || 0) + 1; });
  return Object.keys(n).sort((a, b) => n[b] - n[a])[0];
}

// ---------- the whole match ----------
// opts: excludeKitchens (said no), excludeVolunteers (already offered), lockVolunteerId (already accepted: re-match the kitchen only)
export function rescueMatch(s, d, opts = {}) {
  const weights = opts.weights || getWeights(s);
  const kChecks = s.kitchens.map((k) => kitchenCheck(s, d, k, opts.excludeKitchens || []));
  const vAll = opts.lockVolunteerId ? s.volunteers.filter((v) => v.id === opts.lockVolunteerId) : s.volunteers;
  const vChecks = vAll.map((v) => volunteerCheck(s, d, v, opts.lockVolunteerId ? [] : opts.excludeVolunteers || []));
  const pairs = [];
  const pairFails = {};
  const kFails = {};
  kChecks.filter((x) => x.ok).forEach(({ k }) => vChecks.filter((x) => x.ok).forEach(({ v }) => {
    const timing = pairTiming(s, d, v, k);
    if (!timing.ok) {
      (pairFails[v.id] = pairFails[v.id] || []).push(...timing.why);
      const kn = k.short || k.name;
      (kFails[k.id] = kFails[k.id] || []).push(...timing.why.filter((w) => w.startsWith(kn)).map((w) => w.replace(kn + " ", "").replace(/^is still closed at .*/, `Closed until ${fmtTime(toMin(k.open[0]))} when the food would arrive`).replace(/^has closed by .*/, `Closes at ${fmtTime(toMin(k.open[1]))}, before the food can arrive`)));
      return;
    }
    const { ratio, points } = scorePair(s, d, v, k, timing, weights);
    pairs.push({ k, v, timing, ratio, points, lead: isCrewLead(v) });
  }));
  // A volunteer who passes the basic checks but has no pair that works in time
  const vResults = vChecks.map((x) => (x.ok && !pairs.some((p) => p.v.id === x.v.id))
    ? { ...x, ok: false, why: [...new Set(pairFails[x.v.id] || ["No kitchen it can reach in time"])].slice(0, 2) } : x);
  const kResults = kChecks.map((x) => (x.ok && !pairs.some((p) => p.k.id === x.k.id))
    ? { ...x, ok: false, why: kFails[x.k.id]?.length ? [mostCommon(kFails[x.k.id])] : ["No volunteer can bring the food here in time"] } : x);

  // Crew leads are the backup's backup (spec 6.3), so they only lead a plan if nobody else can
  const ranked = [...pairs].sort((a, b) => (a.lead - b.lead) || (b.points.total - a.points.total));
  const best = ranked[0] || null;
  // Alternatives: the best plan at another kitchen first (so the coordinator sees a real choice), then the next best
  const alternatives = [];
  if (best) {
    const otherK = ranked.find((p) => p.k.id !== best.k.id);
    if (otherK) alternatives.push(otherK);
    ranked.filter((p) => p !== best && !alternatives.includes(p)).slice(0, 2 - alternatives.length).forEach((p) => alternatives.push(p));
  }
  const withReason = (p) => p && { ...p, reason: reasonFor(s, d, p) };
  return {
    weights, kitchens: kResults, volunteers: vResults, pairs: ranked,
    best: withReason(best), alternatives: alternatives.map(withReason),
  };
}

// Backup ladder for a plan (spec 6.3): next feasible volunteer for the same kitchen → crew lead of the pickup area
export function backupsFor(s, d, result, plan) {
  if (!plan) return [];
  const same = result.pairs.filter((p) => p.k.id === plan.k.id && p.v.id !== plan.v.id);
  const next = same.find((p) => !p.lead);
  const area = d.pickup.area || s.donors.find((x) => x.id === d.donorId)?.area;
  const crew = s.crews.find((c) => c.area === area) || s.crews.find((c) => c.id === plan.v.crewId);
  const lead = same.find((p) => p.lead && p.v.crewId === crew?.id) || same.find((p) => p.lead);
  return [next, lead].filter(Boolean).map((p) => p.v.id).filter((id, i, a) => a.indexOf(id) === i);
}

// Plan from any chosen pair (used by "Adjust" on C3)
export function planFor(s, d, kId, vId, weights) {
  const k = s.kitchens.find((x) => x.id === kId), v = s.volunteers.find((x) => x.id === vId);
  if (!k || !v) return null;
  const timing = pairTiming(s, d, v, k);
  const { ratio, points } = scorePair(s, d, v, k, timing, weights || getWeights(s));
  const p = { k, v, timing, ratio, points, lead: isCrewLead(v) };
  return { ...p, reason: reasonFor(s, d, p) };
}
