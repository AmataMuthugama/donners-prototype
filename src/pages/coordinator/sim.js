// Simulated run for KPI 3 (Member 04). Runs the REAL Rescue Match on random listings built from the sample data.
// Everything here is SIMULATED: listings are random, and the chance that a volunteer accepts an offer is an
// assumption the coordinator sets on C6. It must never be reported as real impact.
import { rescueMatch, backupsFor } from "../../core/match.js";

function rng(seed) { let x = seed >>> 0; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export function simulateNight(state, { n = 200, pAccept = 0.6, seed = 42 } = {}) {
  const r = rng(seed);
  const pick = (a) => a[Math.floor(r() * a.length)];
  const out = { n, pAccept, withPlan: 0, withBackup: 0, first: 0, second: 0, later: 0, none: 0, scoreSum: 0 };
  for (let i = 0; i < n; i++) {
    const now = 18 * 60 + 30 + Math.floor(r() * 150); // a listing between 6:30 and 9:00 PM
    const s = { ...state, clock: { base: now, startedAt: Date.now(), skip: 0 }, kitchens: state.kitchens.map((k) => ({ ...k, receivedToday: 0 })) };
    const donor = pick(s.donors);
    const kind = pick(["cooked", "cooked", "bakery", "packaged"]);
    const qty = 10 + Math.floor(r() * 40);
    const from = now + Math.floor(r() * 30);
    const item = kind === "cooked"
      ? { id: "IT-1", name: "Cooked meal", category: "cooked", qty, unit: "portions", holding: "hot", tempC: 62, tempMeasured: true }
      : { id: "IT-1", name: kind === "bakery" ? "Bread" : "Packed food", category: kind, qty, unit: "pieces", holding: "room" };
    const safeBy = kind === "cooked" ? now - Math.floor(r() * 30) + 120 : 23 * 60 + 59;
    const d = { id: "SIM", donorId: donor.id, items: [item], loadKg: Math.max(1, Math.round(qty * 0.25)), safeBy: hhmm(safeBy),
      pickup: { area: donor.area, from: hhmm(from), to: hhmm(from + 45) } };
    const res = rescueMatch(s, d);
    if (!res.best) { out.none++; continue; }
    out.withPlan++;
    out.scoreSum += res.best.points.total;
    const ladder = [res.best.v.id, ...backupsFor(s, d, res, res.best)];
    if (ladder.length > 1) out.withBackup++;
    const at = ladder.findIndex(() => r() < pAccept);
    if (at === 0) out.first++; else if (at === 1) out.second++; else out.later++; // later = crew lead or nobody: kitchen collects / safe cancel
  }
  return out;
}
