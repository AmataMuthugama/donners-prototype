// Food check (spec 6.1). Fixed rules, never AI. Shown in the UI as
// "Starting rule, to be reviewed by a food-safety expert".
// Owner: Member 04 (written by Member 01, who is covering Member 04's part).
//
// checkItem(item, ctx)     -> { itemId, result, code, vars, fields, safeByMin }
// checkDonation(items, ctx) -> { status, results, safeBy }
//   result: "pass" | "human_check" | "blocked" | "info_needed"
//   status: "info_needed" | "blocked" | "submitted" (waits for the coordinator's check, C1/C2) | "eligible"
//   ctx:    { nowMin, usualQty }   nowMin = demo clock in minutes after midnight
import { toMin } from "./store.js";

export const CATEGORIES = ["cooked", "bakery", "packaged", "dry", "fruit"];
export const HOLDING = ["hot", "chilled", "room", "other"];
export const HOT_MIN_C = 60;
export const CHILLED_MAX_C = 5;
export const COOKED_HOURS = 2; // safe-by = holding start + 2 h; also the room-temperature limit

const empty = (v) => v === undefined || v === null || v === "";

// Which fields this item needs before it can be checked (E2 "Information needed")
export function requiredFields(it) {
  const f = ["name", "category", "qty", "unit", "packaging", "holding"];
  if (it.category === "cooked" || it.category === "bakery") f.push("preparedAt");
  if (it.category === "cooked") f.push("holdingSince");
  if (it.category === "cooked" && (it.holding === "hot" || it.holding === "chilled")) f.push("tempC");
  return f;
}
export function missingFields(it) {
  return requiredFields(it).filter((k) => (k === "qty" ? !(Number(it.qty) > 0) : empty(it[k])));
}

function hoursSince(hhmm, nowMin) {
  let d = nowMin - toMin(hhmm);
  if (d < -12 * 60) d += 24 * 60; // made yesterday evening, checked after midnight
  return Math.max(0, d) / 60;
}

export function checkItem(it, ctx = {}) {
  const out = { itemId: it.id, result: "pass", code: it.category || "pass", vars: {}, fields: [], safeByMin: null };
  const now = ctx.nowMin ?? 19 * 60;

  if (it.category === "home") return { ...out, result: "blocked", code: "home" };
  if (it.packaging === "damaged") return { ...out, result: "blocked", code: "damaged" };

  const miss = missingFields(it);
  if (miss.length) return { ...out, result: "info_needed", code: "missing", fields: miss };

  if (it.category === "cooked") {
    if (it.holding === "room" || it.holding === "other") {
      const h = hoursSince(it.holdingSince, now);
      if (h > COOKED_HOURS) return { ...out, result: "blocked", code: "cooked_room_long", vars: { h: Math.round(h * 10) / 10 } };
      return { ...out, result: "blocked", code: "cooked_room" };
    }
    const t = Number(it.tempC);
    if (it.holding === "hot" && t < HOT_MIN_C) return { ...out, result: "blocked", code: "not_hot", vars: { t } };
    if (it.holding === "chilled" && t > CHILLED_MAX_C) return { ...out, result: "blocked", code: "not_cold", vars: { t } };
    if (!it.tempMeasured) return { ...out, result: "info_needed", code: "measure", fields: ["tempMeasured"] };
    const safeByMin = toMin(it.holdingSince) + COOKED_HOURS * 60;
    if (safeByMin <= now) return { ...out, result: "blocked", code: "too_late", safeByMin };
    // All cooked meals get a human check (spec 6.1)
    return { ...out, result: "human_check", code: "cooked", safeByMin };
  }

  // Allowed without conditions: sealed packaged food, dry rations, same-day bakery, whole fruit and veg
  if (ctx.usualQty && Number(it.qty) > 3 * ctx.usualQty) return { ...out, result: "human_check", code: "big_qty" };
  return out;
}

export function checkDonation(items, ctx = {}) {
  const total = items.reduce((a, it) => a + (Number(it.qty) || 0), 0);
  const results = items.map((it) => {
    const r = checkItem(it, ctx);
    // A donation much bigger than usual gets a human check too (spec 6.1)
    if (r.result === "pass" && ctx.usualQty && total > 3 * ctx.usualQty) return { ...r, result: "human_check", code: "big_qty" };
    return r;
  });
  let status = "eligible";
  if (results.some((r) => r.result === "info_needed")) status = "info_needed";
  else if (results.some((r) => r.result === "blocked")) status = "blocked";
  else if (results.some((r) => r.result === "human_check")) status = "submitted";
  const cooked = results.map((r) => r.safeByMin).filter((x) => x !== null);
  const safeByMin = cooked.length ? Math.min(...cooked) : 23 * 60 + 59; // non-cooked food: end of the day
  const hh = String(Math.floor(safeByMin / 60) % 24).padStart(2, "0"), mm = String(safeByMin % 60).padStart(2, "0");
  return { status, results, safeBy: `${hh}:${mm}` };
}

// The rule text shown with each result (string keys live in docs/i18n_strings.md, prefix "rule.")
export function ruleKey(r) { return "rule." + r.code; }
