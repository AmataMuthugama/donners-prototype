// Kitchen + recipient actions on the shared store. Follows spec sections 4, 6.4 and 6.5.
// Extra fields (documented in donners/kitchen_recipient_integration.md):
//   donation.match.kitchenReply / kitchenDeclineReason, donation.shareMethod, donation.pointsAwarded,
//   state.shares[], state.recipients[], state.reports[], state.smsLog[]
import { DB, nowMin, toMin, fmtTime } from "./store.js";

export const HOPE = "KI-1";
const MY_CODE_KEY = "donners_my_code_v1"; // this device's pickup code (never a name)

// ---------- reading helpers ----------
export function kitchenById(s, id) { return s.kitchens.find((k) => k.id === id); }
export function volunteerById(s, id) { return s.volunteers.find((v) => v.id === id); }
export function acceptedVolunteer(d) { const a = (d.ladder || []).find((l) => l.reply === "accepted"); return a ? a.volunteerId : null; }

// Offers waiting for this kitchen's answer
export function offersFor(s, kitchenId) {
  return s.donations.filter((d) => d.match && d.match.kitchenId === kitchenId && !d.match.kitchenReply &&
    ["matched", "offered", "accepted", "picked_up"].includes(d.status));
}
// The donation this kitchen accepted and is still handling
export function activeFor(s, kitchenId) {
  return s.donations.find((d) => d.match && d.match.kitchenId === kitchenId && d.match.kitchenReply === "accepted" && d.status !== "cancelled_safe");
}
export function minsLeft(s, d) { return toMin(d.safeBy) - nowMin(s); }

// Meals = accepted cooked portions. Everything else (bread, packets, fruit) is an "extra", shown apart (pilot finding 11 Dec).
export function isMealItem(it) { return it.category === "cooked"; }
export function receiptMeals(d) {
  let meals = 0; const extras = [];
  (d.receipt || []).forEach((r) => {
    const it = d.items.find((x) => x.id === r.itemId);
    if (!it || !r.accepted) return;
    if (isMealItem(it)) meals += r.accepted; else extras.push({ name: it.name, qty: r.accepted, unit: it.unit });
  });
  return { meals, extras };
}
export function kitchenNeed(k) { return (k.peopleTonight ?? k.needToday) + (k.extraPortions || 0); }
export function mealsLeft(k) { return Math.max(0, kitchenNeed(k) - (k.receivedToday || 0)); }
export function doneToday(s, kitchenId) {
  return s.donations.filter((d) => d.match?.kitchenId === kitchenId && d.status === "delivered");
}
export function updateKitchen(id, patch) {
  DB.update((s) => {
    const k = kitchenById(s, id);
    Object.assign(k, patch);
    k.needToday = kitchenNeed(k); // keep the spec field in step for Rescue Match (Member 04)
    s.log.push({ at: Date.now(), atMin: nowMin(s), who: k.name, what: "Updated tonight's details" });
  }, "Kitchen details");
}

export function receiptTotals(d) {
  const acc = (d.receipt || []).reduce((a, r) => a + (r.accepted || 0), 0);
  const rej = (d.receipt || []).reduce((a, r) => a + (r.rejected || 0), 0);
  return { accepted: acc, rejected: rej };
}

// Mission progress counts ONLY quantities accepted at the kitchen receipt check (spec 6.4, 6.5)
export function missionProgress(s, area = "Dehiwala") {
  const m = s.missions.find((x) => x.area === area);
  if (!m) return null;
  const confirmed = s.donations.filter((d) => d.status === "delivered" && kitchenById(s, d.match?.kitchenId)?.area === area)
    .reduce((a, d) => a + receiptTotals(d).accepted, 0);
  return { ...m, progress: m.base + confirmed };
}

// ---------- kitchen actions ----------
export function kitchenAccept(id) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    d.match.kitchenReply = "accepted";
    const k = kitchenById(s, d.match.kitchenId);
    d.handoverCode = d.handoverCode || k.handoverCode || "4729";
    d.log.push({ at: Date.now(), atMin: nowMin(s), who: k.name, what: "Kitchen accepted the offer" });
  }, "Kitchen accepted offer");
}

export function kitchenDecline(id, reason) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    d.match.kitchenReply = "declined";
    d.match.kitchenDeclineReason = reason;
    d.alert = "kitchen_declined"; // coordinator (C5) re-matches; no penalty for the kitchen
    d.log.push({ at: Date.now(), atMin: nowMin(s), who: kitchenById(s, d.match.kitchenId).name, what: "Kitchen declined: " + reason });
  }, "Kitchen declined offer");
}

export function setShareMethod(id, method) {
  DB.update((s) => { s.donations.find((x) => x.id === id).shareMethod = method; }, "Share method");
}

// rows: [{ itemId, accepted, rejected, reason }]
export function confirmReceipt(id, rows) {
  let result = {};
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    const k = kitchenById(s, d.match.kitchenId);
    d.receipt = rows;
    d.handover = d.handover || {};
    d.handover.kitchenAt = Date.now();
    d.status = "delivered";
    const { accepted, rejected } = receiptTotals(d);
    const rm = receiptMeals(d);
    k.receivedToday = (k.receivedToday || 0) + rm.meals; // meals only
    // Same food twice in one night = one line with the total (found in test 11 Dec)
    const ex = (k.extrasToday || []).map((x) => ({ ...x }));
    rm.extras.forEach((e) => { const f = ex.find((x) => x.name === e.name); if (f) f.qty += e.qty; else ex.push({ ...e }); });
    k.extrasToday = ex;
    d.log.push({ at: Date.now(), atMin: nowMin(s), who: k.name, what: `Receipt check: ${accepted} accepted, ${rejected} rejected` });
    result = { accepted, rejected, points: awardIfBoth(s, d) };
  }, "Receipt check");
  return result;
}

// +10 when BOTH volunteer and kitchen confirmed the handover, daily cap 50 (spec 6.4). Same rule as Member 03's vol.js.
export function awardIfBoth(s, d) {
  if (d.pointsAwarded || !d.handover?.volunteerAt || !d.handover?.kitchenAt) return false;
  const v = volunteerById(s, acceptedVolunteer(d));
  if (!v) return false;
  const add = Math.max(0, Math.min(10, 50 - (v.pointsToday || 0)));
  v.points += add; v.pointsToday = (v.pointsToday || 0) + add; v.verifiedHandovers = (v.verifiedHandovers || 0) + 1;
  if (v.verifiedHandovers >= 10 && !v.badges.includes("ten_handovers")) v.badges.push("ten_handovers");
  d.pointsAwarded = true;
  return true;
}

// Share accepted food only. Rejected items never reach recipients (E5).
export function shareFood(id, method) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    const k = kitchenById(s, d.match.kitchenId);
    const items = d.items.map((it) => {
      const r = (d.receipt || []).find((x) => x.itemId === it.id);
      return { itemId: it.id, food: it.category === "cooked" ? "rice" : "bread", name: it.name, allergens: it.allergens || [],
               total: r ? r.accepted : 0, reserved: 0 };
    }).filter((x) => x.total > 0);
    const [from, to] = k.pickupWindow || ["19:30", "20:00"];
    s.shares = s.shares.filter((x) => x.donationId !== id);
    s.shares.push({ id: "SH-" + id.slice(3), donationId: id, kitchenId: k.id, method, from, to, items, sentAt: Date.now(), perHousehold: 3 });
    d.shareMethod = method;
    if (method === "sms") s.smsLog = [{ at: Date.now(), kind: "offer", shareId: "SH-" + id.slice(3) }];
    d.log.push({ at: Date.now(), atMin: nowMin(s), who: k.name, what: method === "sms" ? "Shared privately by SMS" : "Serving tonight at the kitchen" });
  }, "Share food");
}

// ---------- recipient actions (no names stored, ever) ----------
export function activeShare(s) { return s.shares.find((x) => x.method === "sms"); }
// Recipient portal: only food from the kitchens this person chose (choice saved on their phone)
export function sharesFor(s, kitchenIds) { return s.shares.filter((x) => x.method === "sms" && (kitchenIds || []).includes(x.kitchenId)); }
export function itemLeft(it) { return it.total - it.reserved; }

export function reserve(shareId, itemId, n, via, language, saveAsMine = true) {
  return reserveMany(shareId, [{ itemId, n }], via, language, saveAsMine);
}
// One family can take more than one food (tester R-01, 11 Dec): one code, one row per food.
export function reserveMany(shareId, picks, via, language, saveAsMine = true) {
  let code = null;
  const wanted = picks.filter((p) => p.n > 0);
  if (!wanted.length) return null;
  DB.update((s) => {
    const sh = s.shares.find((x) => x.id === shareId);
    if (!sh) return;
    const items = wanted.map((p) => ({ p, it: sh.items.find((x) => x.itemId === p.itemId) }));
    if (items.some(({ p, it }) => !it || itemLeft(it) < p.n)) return;
    code = s.nextCode++;
    items.forEach(({ p, it }) => {
      it.reserved += p.n;
      s.recipients.push({ code, kitchenId: sh.kitchenId, shareId, itemId: it.itemId, reserved: p.n, language, via, collected: false, at: Date.now() });
    });
  }, "Reservation");
  if (code && saveAsMine) { try { localStorage.setItem(MY_CODE_KEY, String(code)); } catch { /* ignore */ } }
  return code;
}
export function myCode() { try { return Number(localStorage.getItem(MY_CODE_KEY)) || null; } catch { return null; } }
export function myReservation(s) { const c = myCode(); return c ? s.recipients.find((r) => r.code === c) : null; }
export function myRows(s) { const c = myCode(); return c ? s.recipients.filter((r) => r.code === c) : []; }

export function markCollected(code) {
  DB.update((s) => {
    const rows = s.recipients.filter((x) => x.code === code);
    rows.forEach((r) => { r.collected = true; });
    // Tester K-01: people with a basic phone get a short thank-you SMS (no app to show it)
    if (rows[0] && rows[0].via === "sms") (s.smsLog = s.smsLog || []).push({ code, key: "sms.collected", language: rows[0].language, at: Date.now() });
  }, "Collected");
}
// R5 "Yes, I got it": the pickup is finished, so the code leaves this phone (tester R-01, 11 Dec)
export function confirmReceived(code) {
  DB.update((s) => { s.recipients.filter((x) => x.code === code).forEach((r) => { r.collected = true; r.received = true; }); }, "Recipient confirmed");
  try { if (Number(localStorage.getItem(MY_CODE_KEY)) === code) localStorage.removeItem(MY_CODE_KEY); } catch { /* ignore */ }
}
export function reportProblem(code, reason) {
  DB.update((s) => { s.reports.push({ at: Date.now(), code, reason, seenBy: "coordinator only" }); }, "Private report");
}

// ---------- demo shortcuts (testing and video only; clearly labelled in the UI) ----------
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
    status: "accepted",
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
    ladder: [
      { volunteerId: "VO-1", offeredAt: now - 15 * 60000, reply: "declined" },
      { volunteerId: "VO-2", offeredAt: now - 12 * 60000, reply: "accepted" },
    ],
    handover: { volunteerAt: null, kitchenAt: null },
    pickupCheck: {}, receipt: [],
    log: [{ at: now, who: "Demo", what: "Demo shortcut: offer sent to Hope Kitchen" }],
  };
}

// Restarting the demo story starts a new night for the kitchens (found in test 11 Dec: meals piled up to "125 of 40")
export function newNight(s) {
  s.kitchens.forEach((k) => { k.receivedToday = 0; k.extrasToday = []; });
}

export const DEMO = {
  kitchenOffer() {
    DB.update((s) => {
      newNight(s);
      s.donations = s.donations.filter((d) => d.id !== "DN-0142");
      s.donations.push(demoDonation(s));
      s.shares = []; s.recipients = []; s.smsLog = []; s.nextCode = 58;
      s.clock = { base: 19 * 60, startedAt: Date.now(), skip: 0 };
    }, "Demo: kitchen offer");
  },
  pickedUp() {
    DB.update((s) => {
      let d = s.donations.find((x) => x.id === "DN-0142");
      if (!d) { d = demoDonation(s); s.donations.push(d); }
      d.status = "picked_up";
      d.pickedUpAt = fmtTime(nowMin(s));
      d.pickupCheck = { sealed: true, labelled: true, hotStillHot: true, countCorrect: true };
    }, "Demo: picked up");
  },
  volunteerCode() {
    DB.update((s) => {
      const d = s.donations.find((x) => x.id === "DN-0142");
      if (!d) return;
      d.handover = d.handover || {};
      d.handover.volunteerAt = Date.now(); // Ashan typed the kitchen code on V6
      if (d.status === "accepted") d.status = "picked_up";
      awardIfBoth(s, d);
    }, "Demo: volunteer entered code");
  },
  skip10() { DB.update((s) => { s.clock.skip = (s.clock.skip || 0) + 10; }, "Demo: skip 10 min"); },
  // Test set-ups (usability sessions): jump straight to the start of a task
  readyForReceipt() {
    DEMO.kitchenOffer(); kitchenAccept("DN-0142"); DEMO.pickedUp(); DEMO.volunteerCode();
  },
  readyForRecipients() {
    DEMO.readyForReceipt();
    const d = DB.get().donations.find((x) => x.id === "DN-0142");
    confirmReceipt(d.id, d.items.map((it, i) => (i === 1
      ? { itemId: it.id, accepted: it.qty - 2, rejected: 2, reason: "Packaging damaged (bag torn)" }
      : { itemId: it.id, accepted: it.qty, rejected: 0, reason: "" })));
    setShareMethod(d.id, "sms"); shareFood(d.id, "sms");
    try { localStorage.removeItem("donners_my_code_v1"); } catch { /* ignore */ }
  },
};

// ---------- added 11 Dec evening ----------

// R4: "Can't come? Release my packets" - the food goes back to the list for someone else
export function releaseReservation(code) {
  DB.update((s) => {
    s.recipients.filter((x) => x.code === code && !x.collected && !x.released).forEach((r) => {
      const sh = s.shares.find((x) => x.id === r.shareId);
      const it = sh && sh.items.find((x) => x.itemId === r.itemId);
      if (it) it.reserved = Math.max(0, it.reserved - r.reserved);
      r.released = true;
    });
  }, "Released reservation");
  try { if (Number(localStorage.getItem("donners_my_code_v1")) === code) localStorage.removeItem("donners_my_code_v1"); } catch { /* ignore */ }
}

// Kitchen side of the pickup: codes only, never names
// One entry per code; a code can hold more than one food
export function pickupsFor(s, shareId) {
  const out = [];
  s.recipients.filter((r) => r.shareId === shareId && !r.released).forEach((r) => {
    let p = out.find((x) => x.code === r.code);
    if (!p) { p = { code: r.code, via: r.via, collected: true, reserved: 0, items: [] }; out.push(p); }
    p.items.push({ itemId: r.itemId, n: r.reserved });
    p.reserved += r.reserved;
    p.collected = p.collected && r.collected;
  });
  return out;
}

// Story guide: where the demo story (spec section 1) has got to, read from the shared data
export function storySteps(s) {
  const d = s.donations.find((x) => x.id === "DN-0142");
  const share = d && s.shares.find((x) => x.donationId === d.id);
  const accepted = d && (d.ladder || []).find((l) => l.reply === "accepted");
  const declined = d && (d.ladder || []).some((l) => l.reply === "declined" || l.reply === "no_reply");
  const v = accepted && volunteerById(s, accepted.volunteerId);
  const codes = share ? s.recipients.filter((r) => r.shareId === share.id && !r.released) : [];
  const after = (...st) => d && st.includes(d.status);
  // Text comes from strings.json (story.*) so the guide follows the chosen language
  return [
    // Step 1 (Member 01, 12 Dec): the donor really lists the food; "Skip" starts at the coordinator with sample data
    { id: 1, who: "donor", key: "story.s1", done: !!(d && !["info_needed", "blocked"].includes(d.status)), to: "/donor", demo: "skip" },
    // Member 04 (12 Dec): step 2 is done in the real coordinator console once the match is approved and the first offer is out
    { id: 2, who: "coordinator", key: "story.s2", done: !!(d && d.match && d.match.kitchenId && (d.ladder || []).length), to: d ? (d.status === "submitted" ? `/coordinator/review/${d.id}` : `/coordinator/match/${d.id}`) : "/coordinator" },
    { id: 3, who: "volunteer", key: declined ? "story.s3_done" : "story.s3", done: !!accepted, to: d ? `/volunteer/offer/${d.id}` : "/volunteer" },
    { id: 4, who: "kitchen", key: "story.s4", done: !!(d && d.match && d.match.kitchenReply === "accepted"), to: d ? `/kitchen/offer/${d.id}` : "/kitchen" },
    { id: 5, who: "volunteer", key: "story.s5", done: !!(d && d.handover && d.handover.volunteerAt), to: d ? `/volunteer/pickup/${d.id}` : "/volunteer" },
    { id: 6, who: "kitchen", key: "story.s6", done: after("delivered"), to: "/kitchen/receipt" },
    { id: 7, who: "kitchen", key: "story.s7", done: !!share, to: "/kitchen/share" },
    { id: 8, who: "recipient", key: "story.s8", done: codes.length > 0, to: "/recipient/sms" },
    { id: 9, who: "impact", key: "story.s9", vars: { name: v ? v.name : "Ashan" }, done: !!(d && d.pointsAwarded) && codes.length > 0, to: "/community?from=kitchen" },
  ];
}
