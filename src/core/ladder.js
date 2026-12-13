// Coordinator actions + backup ladder (spec 6.3) · OWNER: Member 04.
// Offer to volunteer 1 → wait 10 min (demo clock, "Skip 10 min") → next feasible volunteer → crew lead
// → kitchen collects itself → coordinator alert → safe cancel at safe-by − 30 min. Declining has no penalty.
// The step "offer → next volunteer" is Member 03's passOffer() (volunteer/logic.js), so V4 and C4 share one rule.
import { DB, nowMin, toMin, fmtTime } from "./store.js";
import { rescueMatch, backupsFor } from "./match.js";
import { kitchenById, volunteerById, newNight } from "./flow.js";
import { currentOffer, offerSecondsLeft, passOffer } from "../pages/volunteer/logic.js";

export const CANCEL_BEFORE = 30; // safe cancel at safe-by − 30 min
export const cancelAt = (d) => toMin(d.safeBy) - CANCEL_BEFORE;
const hhmm = (min) => `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const push = (d, who, what, s) => { d.log = d.log || []; d.log.push({ at: Date.now(), atMin: nowMin(s), who, what }); };

// ---------- C2: human check ----------
export function markEligible(id, note) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    d.status = "eligible";
    (d.ruleResults || []).forEach((r) => { if (r.result === "human_check") { r.reviewer = "Coordinator"; r.decision = "eligible"; } });
    delete d.infoRequest; delete d.blockReason;
    push(d, "Coordinator", `Human check: marked eligible${note ? " (" + note + ")" : ""}`, s);
  }, "Coordinator: eligible");
}
export function requestInfo(id, itemId, field, note) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    d.status = "info_needed";
    d.infoRequest = { itemId, field, note, at: Date.now(), by: "Coordinator" };
    (d.ruleResults || []).forEach((r) => { if (r.itemId === itemId) { r.result = "info_needed"; r.decision = "info_needed"; r.reviewer = "Coordinator"; r.note = note; } });
    push(d, "Coordinator", `Asked the donor for information: ${note}`, s);
  }, "Coordinator: info needed");
}
export function notEligible(id, reason) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    d.status = "blocked";
    d.blockReason = reason;
    (d.ruleResults || []).forEach((r) => { if (r.result === "human_check") { r.reviewer = "Coordinator"; r.decision = "blocked"; r.note = reason; } });
    push(d, "Coordinator", `Human check: not eligible (${reason})`, s);
  }, "Coordinator: not eligible");
}

// ---------- C3: approve a plan, start the ladder ----------
// plan = { k, v, timing, points, reason } from rescueMatch / planFor
export function approvePlan(id, plan, alternatives = [], how = "recommended") {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    const res = rescueMatch(s, d, matchOptions(d));
    const prevKitchens = d.match?.declinedKitchens || [];
    const lockedVolunteer = ["accepted", "picked_up"].includes(d.status) ? d.match?.volunteerId : null;
    d.match = {
      ...(d.match || {}),
      kitchenId: plan.k.id,
      volunteerId: lockedVolunteer || plan.v.id,
      travelMin: plan.timing.toKitchen,
      arriveAt: hhmm(plan.timing.arrive),
      scores: plan.points,
      reason: plan.reason,
      alternatives: alternatives.map((a) => ({ kitchenId: a.k.id, volunteerId: a.v.id, total: a.points.total })),
      weights: res.weights,
      approvedBy: "Coordinator", approvedAt: Date.now(), how,
      kitchenReply: null, kitchenDeclineReason: undefined,
      declinedKitchens: prevKitchens,
    };
    delete d.alert;
    if (lockedVolunteer) {
      push(d, "Coordinator", `Re-matched to ${plan.k.name} (${volunteerById(s, lockedVolunteer).name} keeps the pickup)`, s);
      return;
    }
    d.match.backups = backupsFor(s, d, res, plan).filter((vid) => vid !== plan.v.id && !(d.ladder || []).some((l) => l.volunteerId === vid));
    d.ladder = [...(d.ladder || []), { volunteerId: plan.v.id, offeredAt: Date.now(), offeredAtMin: nowMin(s), reply: null }];
    d.status = "offered";
    push(d, "Coordinator", `Approved Rescue Match${how === "adjusted" ? " (adjusted by coordinator)" : ""}: ${plan.k.short || plan.k.name} + ${plan.v.name}, score ${plan.points.total}`, s);
    push(d, "Backup ladder", `Offered to ${plan.v.name} (10 min to reply)`, s);
  }, "Coordinator: approved match");
}

// What the match must leave out for this donation right now
export function matchOptions(d) {
  const locked = ["accepted", "picked_up"].includes(d.status) ? d.match?.volunteerId : null;
  const declined = [...(d.match?.declinedKitchens || []), ...(d.match?.kitchenReply === "declined" ? [d.match.kitchenId] : [])];
  return {
    excludeKitchens: [...new Set(declined)],
    excludeVolunteers: (d.ladder || []).map((l) => l.volunteerId),
    lockVolunteerId: locked || undefined,
  };
}
// Remember which kitchen said no before re-matching
export function noteKitchenDecline(id) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    if (d.match?.kitchenReply === "declined") d.match.declinedKitchens = [...new Set([...(d.match.declinedKitchens || []), d.match.kitchenId])];
  }, "Note kitchen decline");
}

// ---------- C4: timeouts (offer not answered in 10 min on the demo clock) ----------
export function runTimeouts() {
  const s = DB.get();
  s.donations.forEach((d) => {
    if (d.status !== "offered") return; // never move an offer on a donation that is already accepted, delivered or cancelled
    const off = currentOffer(d);
    if (off && offerSecondsLeft(s, off) <= 0) passOffer(d.id, "no_reply");
  });
}

// ---------- C5: E4 nobody accepts ----------
export function kitchenCollects(id) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    const k = kitchenById(s, d.match.kitchenId);
    d.match.collector = "kitchen";
    d.match.volunteerId = null;
    d.match.kitchenReply = "accepted";
    d.handoverCode = d.handoverCode || k.handoverCode || "4729";
    d.status = "accepted";
    delete d.alert;
    push(d, "Coordinator", `Partner pickup: ${k.name} agreed to collect the food itself`, s);
  }, "Coordinator: kitchen collects");
}
export function kitchenCollected(id) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    d.status = "picked_up";
    d.pickedUpAt = fmtTime(nowMin(s));
    d.handover = { ...(d.handover || {}), volunteerAt: Date.now(), byKitchen: true };
    push(d, kitchenById(s, d.match.kitchenId).name, "Collected the food from the donor itself", s);
  }, "Kitchen collected");
}
export const DONOR_CANCEL_MESSAGE = "Please don't hold this food any longer. Nobody could collect it safely in time. Thank you for listing it; this does not affect your partner level.";
export function safeCancel(id, why) {
  DB.update((s) => {
    const d = s.donations.find((x) => x.id === id);
    const off = currentOffer(d);
    if (off) { off.reply = "no_reply"; off.repliedAt = Date.now(); }
    d.status = "cancelled_safe";
    d.cancelReason = why || "Nobody could collect it in time";
    d.donorMessage = DONOR_CANCEL_MESSAGE;
    delete d.alert;
    push(d, "Coordinator", `Safe cancel: ${d.cancelReason}. Donor told: "please don't hold this food"`, s);
  }, "Coordinator: safe cancel");
}

// ---------- C5: other alerts ----------
export function markReportSeen(index) {
  DB.update((s) => { if (s.reports[index]) { s.reports[index].handled = true; s.reports[index].handledAt = Date.now(); } }, "Report handled");
}
export function dismissNote(id) {
  DB.update((s) => { const d = s.donations.find((x) => x.id === id); d.donorNoteSeen = true; }, "Donor note seen");
}
export function setWeights(w) { DB.update((s) => { s.matchWeights = w; }, "Match weights"); }

// ---------- demo seed: tonight's listings arrive at the coordinator (sample data) ----------
// DN-0142 is the story donation (spec section 1), waiting for the human check of its cooked meal.
// The others give C1 something to sort and show E1/E2 and a "more than 3× usual" check. All fictional.
const SEED_IDS = ["DN-0138", "DN-0139", "DN-0140", "DN-0141", "DN-0142", "DN-0143", "DN-0144", "DN-0145", "DN-0146", "DN-0147"];
function base(s, id, donorId, extra) {
  const dn = s.donors.find((x) => x.id === donorId);
  return {
    id, donorId, createdAt: Date.now(), createdMin: nowMin(s),
    pickup: dn.savedPickup ? { ...dn.savedPickup } : { address: `${dn.business}, ${dn.area} (sample address)`, area: dn.area, from: "19:30", to: "20:30", contact: dn.name.split(" ")[0], method: "call" },
    ladder: [], handover: {}, pickupCheck: {}, receipt: [], log: [{ at: Date.now(), atMin: nowMin(s), who: dn.business, what: "Listing submitted for the food check" }],
    ...extra,
  };
}
export function storyDonation(s) {
  return base(s, "DN-0142", "DO-1", {
    items: [
      { id: "IT-1", name: "Rice and curry", category: "cooked", qty: 25, unit: "portions", packaging: "Sealed food boxes",
        preparedAt: "18:15", holding: "hot", tempC: 62, tempMeasured: true, holdingSince: "18:15", allergens: [] },
      { id: "IT-2", name: "Bread rolls", category: "bakery", qty: 20, unit: "rolls", packaging: "Paper bags",
        preparedAt: "16:00", holding: "room", note: "Same-day bakery", tempC: null, tempMeasured: false, holdingSince: "16:00", allergens: ["gluten"] },
    ],
    loadKg: 9, status: "submitted", safeBy: "20:15",
    ruleResults: [
      { itemId: "IT-1", result: "human_check", rule: "Cooked meal: kept hot ≥ 60 °C (62 °C, measured). Registered kitchens only. Every cooked meal gets a human check." },
      { itemId: "IT-2", result: "pass", rule: "Same-day bakery item: allowed" },
    ],
  });
}
export function seedTonight({ keepStory = false } = {}) {
  DB.update((s) => {
    const story = keepStory ? s.donations.find((d) => d.id === "DN-0142") : null;
    s.donations = s.donations.filter((d) => !SEED_IDS.includes(d.id));
    s.clock = { base: 19 * 60, startedAt: Date.now(), skip: 0 };
    s.shares = []; s.recipients = []; s.smsLog = []; s.nextCode = 58;
    newNight(s);
    s.donations.push(story || storyDonation(s));
    s.donations.push(base(s, "DN-0138", "DO-8", {
      items: [{ id: "IT-1", name: "Butter buns", category: "bakery", qty: 90, unit: "buns", packaging: "Sealed bags", preparedAt: "14:00", holding: "room", holdingSince: "14:00", allergens: ["gluten", "milk"] }],
      pickup: { address: "Golden Crust Bakery, Moratuwa (sample address)", area: "Moratuwa", from: "19:30", to: "20:30", contact: "Anusha", method: "call" },
      loadKg: 6, status: "submitted", safeBy: "23:30",
      ruleResults: [{ itemId: "IT-1", result: "human_check", rule: "90 buns is more than 3× this donor's usual amount (25): human check" }],
    }));
    s.donations.push(base(s, "DN-0139", "DO-6", {
      items: [{ id: "IT-1", name: "Chicken curry", category: "cooked", qty: 30, unit: "portions", packaging: "Trays with lids", preparedAt: "15:00", holding: "room", tempC: null, tempMeasured: false, holdingSince: "15:15", allergens: [] }],
      pickup: { address: "Spice Leaf Caterers, Wellawatte (sample address)", area: "Wellawatte", from: "19:15", to: "20:00", contact: "Priya", method: "call" },
      loadKg: 8, status: "blocked", safeBy: "17:15",
      ruleResults: [{ itemId: "IT-1", result: "blocked", rule: "Cooked food at room temperature for more than 2 hours (since 3:15 PM) is blocked (E1). Donor told: use it for staff today only if your own rules allow, otherwise discard; next time keep it hot ≥ 60 °C." }],
    }));
    s.donations.push(base(s, "DN-0140", "DO-2", {
      items: [{ id: "IT-1", name: "Bread loaves", category: "bakery", qty: 12, unit: "loaves", packaging: "Paper bags", preparedAt: "", holding: "room", holdingSince: "", allergens: ["gluten"] }],
      pickup: { address: "Sunrise Bakery, Mount Lavinia (sample address)", area: "Mount Lavinia", from: "19:45", to: "20:30", contact: "Nadeesha", method: "sms" },
      loadKg: 4, status: "info_needed", safeBy: "23:59",
      ruleResults: [{ itemId: "IT-1", result: "info_needed", rule: "Required field empty: when was it baked? (E2). Waiting for the donor to fix it." }],
    }));
    s.donations.push(base(s, "DN-0141", "DO-3", {
      items: [{ id: "IT-1", name: "Packed biscuits", category: "packaged", qty: 40, unit: "packs", packaging: "Sealed, within date", holding: "room", allergens: ["gluten", "milk"] }],
      pickup: { address: "Galle Road Grocers, Wellawatte (sample address)", area: "Wellawatte", from: "19:30", to: "21:00", contact: "Farook", method: "call" },
      loadKg: 5, status: "eligible", safeBy: "23:59",
      ruleResults: [{ itemId: "IT-1", result: "pass", rule: "Sealed packaged food within date: allowed" }],
      log: [{ at: Date.now(), atMin: nowMin(s), who: "Food check", what: "Passed the rules automatically (no human check needed)" }],
    }));
  }, "Demo: tonight's listings");
}
