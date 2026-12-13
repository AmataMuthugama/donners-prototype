// DONNERS sample data (spec section 5). ALL names, places and numbers are FICTIONAL sample data.
// Shown in the UI as "Sample data". Grid is in km for simple travel times.

export const SPEEDS_KMH = { bike: 15, car: 20, walk: 4, bus: 12 };

export const CREWS = [
  { id: "CR-1", name: "Dehiwala Riders", area: "Dehiwala", slotsKept: 46, slotsTotal: 50, optedIn: true },
  { id: "CR-2", name: "Moratuwa Movers", area: "Moratuwa", slotsKept: 38, slotsTotal: 44, optedIn: true },
  { id: "CR-3", name: "Wellawatte Wheels", area: "Wellawatte", slotsKept: 21, slotsTotal: 26, optedIn: false },
];

export const DONORS = [
  { id: "DO-1", name: "Imesh Perera", business: "Lotus Family Restaurant", area: "Dehiwala", xy: [2, 2], usualQty: 40, level: "Silver", completeListings: 18, readyOnTimePct: 94,
    savedPickup: { address: "12 Station Road, Dehiwala (sample)", area: "Dehiwala", from: "19:00", to: "19:45", contact: "Imesh", method: "call" },
    lastDonation: [
      { name: "Rice and curry", category: "cooked", qty: 25, unit: "portions", packaging: "Sealed food boxes", holding: "hot", tempC: 62, allergens: [] },
      { name: "Bread rolls", category: "bakery", qty: 20, unit: "rolls", packaging: "Paper bags", holding: "room", allergens: ["gluten"] },
    ] },
  { id: "DO-2", name: "Nadeesha Silva", business: "Sunrise Bakery", area: "Mount Lavinia", xy: [3, 6], usualQty: 30, level: "Gold", completeListings: 31, readyOnTimePct: 97 },
  { id: "DO-3", name: "Farook Ahamed", business: "Galle Road Grocers", area: "Wellawatte", xy: [1, -2], usualQty: 25, level: "Bronze", completeListings: 6, readyOnTimePct: 88 },
  { id: "DO-4", name: "Chamari Jayasinghe", business: "Seaside Hotel Kitchen", area: "Mount Lavinia", xy: [4, 7], usualQty: 60, level: "Silver", completeListings: 14, readyOnTimePct: 91 },
  { id: "DO-5", name: "Ruwan Fernando", business: "Ruwan's Canteen", area: "Ratmalana", xy: [4, 10], usualQty: 20, level: "Bronze", completeListings: 4, readyOnTimePct: 80 },
  { id: "DO-6", name: "Priya Raman", business: "Spice Leaf Caterers", area: "Wellawatte", xy: [0, -1], usualQty: 50, level: "Gold", completeListings: 27, readyOnTimePct: 96 },
  { id: "DO-7", name: "Kasun Wickrama", business: "Fresh Mart", area: "Dehiwala", xy: [3, 3], usualQty: 35, level: "Silver", completeListings: 12, readyOnTimePct: 92 },
  { id: "DO-8", name: "Anusha De Mel", business: "Golden Crust Bakery", area: "Moratuwa", xy: [5, 14], usualQty: 25, level: "Bronze", completeListings: 7, readyOnTimePct: 86 },
];

// open: [from, to] in "HH:MM"
export const KITCHENS = [
  { id: "KI-1", name: "Hope Community Kitchen", short: "Hope Kitchen", area: "Dehiwala", xy: [3, 4], needToday: 40, receivedToday: 0, storage: ["hot", "chilled"],
    open: ["16:00", "21:00"], acceptsCategories: ["cooked", "bakery", "packaged", "dry", "fruit"], servedLast: "2026-12-04", shareThisMonth: 0.18,
    handoverCode: "4729", pickupWindow: ["19:30", "20:00"] },
  { id: "KI-2", name: "St. Mary's Elders' Home", area: "Mount Lavinia", xy: [4, 8], needToday: 15, receivedToday: 0, storage: ["chilled"],
    open: ["08:00", "20:00"], acceptsCategories: ["bakery", "packaged", "dry", "fruit"], servedLast: "2026-12-09", shareThisMonth: 0.22 },
  { id: "KI-3", name: "Wellawatte Community Kitchen", area: "Wellawatte", xy: [0, -3], needToday: 30, receivedToday: 0, storage: ["hot"],
    open: ["20:00", "22:30"], acceptsCategories: ["cooked", "bakery"], servedLast: "2026-12-08", shareThisMonth: 0.25 },
  { id: "KI-4", name: "Mount Lavinia Night Shelter", area: "Mount Lavinia", xy: [5, 7], needToday: 20, receivedToday: 0, storage: ["hot"],
    open: ["18:00", "22:00"], acceptsCategories: ["cooked", "bakery", "packaged"], servedLast: "2026-12-10", shareThisMonth: 0.2 },
  { id: "KI-5", name: "Ratmalana Children's Home", area: "Ratmalana", xy: [5, 11], needToday: 25, receivedToday: 0, storage: ["hot", "chilled"],
    open: ["07:00", "19:30"], acceptsCategories: ["cooked", "bakery", "packaged", "dry", "fruit"], servedLast: "2026-12-07", shareThisMonth: 0.15 },
];

const v = (id, name, crewId, area, xy, vehicle, capacityKg, insulatedBag, freeUntil, points, streakWeeks, verified, badges) =>
  ({ id, name, crewId, area, xy, vehicle, capacityKg, insulatedBag, freeUntil, points, pointsToday: 0, streakWeeks,
     verifiedHandovers: verified, trainingDone: true, keptThisWeek: 1, badges });

export const VOLUNTEERS = [
  v("VO-1", "Sachini", "CR-1", "Dehiwala", [2, 3], "bike", 12, true, "21:30", 90, 5, 9, ["first_handover", "safe_handling"]),
  v("VO-2", "Ashan", "CR-1", "Dehiwala", [2, 4], "bike", 12, true, "21:00", 130, 7, 13, ["first_handover", "ten_handovers", "safe_handling"]),
  v("VO-3", "Ravi", "CR-1", "Dehiwala", [3, 2], "car", 60, true, "22:00", 210, 9, 21, ["first_handover", "ten_handovers", "crew_founder"]),
  v("VO-4", "Dilani", "CR-1", "Dehiwala", [1, 3], "walk", 6, false, "20:00", 40, 2, 4, ["first_handover"]),
  v("VO-5", "Tharindu", "CR-1", "Dehiwala", [3, 5], "bike", 10, false, "21:00", 70, 3, 7, ["first_handover"]),
  v("VO-6", "Kavindi", "CR-2", "Moratuwa", [5, 13], "bike", 12, true, "22:00", 110, 6, 11, ["first_handover", "ten_handovers"]),
  v("VO-7", "Nimal", "CR-2", "Moratuwa", [6, 14], "car", 50, true, "21:00", 160, 8, 16, ["first_handover", "ten_handovers", "crew_founder"]),
  v("VO-8", "Shehani", "CR-2", "Ratmalana", [4, 11], "bike", 10, true, "20:30", 60, 2, 6, ["first_handover"]),
  v("VO-9", "Isuru", "CR-2", "Moratuwa", [6, 15], "bus", 8, false, "21:00", 30, 1, 3, ["first_handover"]),
  v("VO-10", "Malsha", "CR-2", "Ratmalana", [5, 10], "walk", 5, false, "19:30", 20, 1, 2, ["first_handover"]),
  v("VO-11", "Hasini", "CR-3", "Wellawatte", [0, -2], "bike", 12, true, "22:30", 100, 4, 10, ["first_handover", "ten_handovers"]),
  v("VO-12", "Arjun", "CR-3", "Wellawatte", [1, -1], "car", 55, true, "21:30", 140, 6, 14, ["first_handover", "ten_handovers", "crew_founder"]),
  v("VO-13", "Fathima", "CR-3", "Wellawatte", [0, -4], "walk", 6, false, "20:30", 30, 2, 3, ["first_handover"]),
  v("VO-14", "Pradeep", "CR-3", "Wellawatte", [-1, -2], "bike", 10, false, "21:00", 50, 2, 5, ["first_handover"]),
  v("VO-15", "Yasodha", "CR-3", "Dehiwala", [2, 1], "bus", 8, false, "20:00", 10, 0, 1, []),
];

export const MISSIONS = [
  { id: "MI-1", area: "Dehiwala", title: "300 confirmed food items in Dehiwala this month", target: 300, base: 77,
    milestones: [100, 200, 300] },
];

// Demo clock starts at 7:00 PM (minutes after midnight). "Skip 10 min" moves it forward.
export const DEMO_START_MIN = 19 * 60;

export function initialState() {
  return {
    version: 1,
    clock: { base: DEMO_START_MIN, startedAt: Date.now(), skip: 0 },
    donors: JSON.parse(JSON.stringify(DONORS)),
    kitchens: JSON.parse(JSON.stringify(KITCHENS)).map((k) => ({ ...k, peopleTonight: k.needToday, extraPortions: 0, receivedToday: 0, extrasToday: [], smsListSize: 50 })),
    volunteers: JSON.parse(JSON.stringify(VOLUNTEERS)),
    crews: JSON.parse(JSON.stringify(CREWS)),
    missions: JSON.parse(JSON.stringify(MISSIONS)),
    speedsKmh: SPEEDS_KMH,
    donations: [],
    shares: [],          // food a kitchen shares privately with individuals (accepted items only)
    recipients: [],      // { code, kitchenId, shareId, reserved, language, via, collected } — no names, ever
    reports: [],         // private problem reports, seen only by the coordinator
    smsLog: [],          // what the SMS simulator shows
    nextCode: 58,
    offline: false,
    queued: [],
    log: [],
  };
}
