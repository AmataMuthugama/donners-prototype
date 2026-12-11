// Small pieces shared by the kitchen screens
import { NavLink, Navigate, useLocation } from "react-router-dom";
import { House, Package, Users, Clock, TriangleAlert } from "lucide-react";
import { useT } from "../../core/prefs.js";
import { useDB, fmtTime, fmtLeft, timerState, toMin } from "../../core/store.js";
import { activeFor } from "../../core/flow.js";

export const KITCHEN_ID = "KI-1"; // Hope Community Kitchen (sample data)

// Food names from the sample data are English; the two demo foods have translations.
function foodOf(it) { return /rice/i.test(it.name) ? "rice" : /bread/i.test(it.name) ? "bread" : null; }
export function itemName(t, it) { const f = foodOf(it); return f ? t("food." + f) : it.name; }
export function itemUnit(t, it) { return ["portions", "rolls"].includes(it.unit) ? t("unit." + it.unit) : it.unit; }
export function itemsSummary(d, t) {
  return d.items.map((it) => { const f = foodOf(it); return t && f ? t(`food.${f}_qty`, { n: it.qty }) : `${it.qty} ${it.name.toLowerCase()}`; }).join(" · ");
}
export function donorArea(s, d) { return s.donors.find((x) => x.id === d.donorId)?.area || d.pickup?.area || ""; }
export function safeByLabel(d) { return fmtTime(toMin(d.safeBy)); }

export function Timer({ d, left }) {
  const t = useT();
  const state = timerState(left);
  return (
    <div className={"timer " + state} role="timer">
      {state === "urgent" ? <TriangleAlert size={20} aria-hidden /> : <Clock size={20} aria-hidden />}
      <span>{t("common.safe_by", { time: safeByLabel(d) })}</span>
      <span className="left">{fmtLeft(left)}</span>
    </div>
  );
}

// Where the kitchen's current donation is up to (used by the "Today" tab and the home screen)
export function todayPath(s) {
  const d = activeFor(s, KITCHEN_ID);
  if (!d) return null;
  if (d.status !== "delivered") return "/kitchen/handover";
  if (!s.shares.find((x) => x.donationId === d.id) && !d.served) return "/kitchen/share";
  return null;
}

// Bottom bar on every kitchen screen (pilot finding: it was missing on some screens)
export function KitchenNav() {
  const t = useT();
  const s = useDB();
  const loc = useLocation();
  const flow = ["/kitchen/handover", "/kitchen/receipt", "/kitchen/share", "/kitchen/today"].some((p) => loc.pathname.startsWith(p));
  return (
    <nav className="bottom-nav" aria-label="Kitchen">
      <NavLink to="/kitchen" end><House size={22} aria-hidden />{t("k.nav_home")}</NavLink>
      <NavLink to="/kitchen/today" className={flow ? "active" : undefined} aria-current={flow ? "page" : undefined}>
        <Package size={22} aria-hidden />{t("k.nav_today")}{todayPath(s) ? <span className="dot-badge" aria-hidden /> : null}
      </NavLink>
      <NavLink to="/community?from=kitchen"><Users size={22} aria-hidden />{t("k.nav_community")}</NavLink>
    </nav>
  );
}

// "Today" tab: jump to whatever is in progress, or home if nothing is
export function KitchenToday() {
  const s = useDB();
  const path = todayPath(s);
  return <Navigate to={path || "/kitchen?none=1"} replace />;
}

export function allergenText(t, list) {
  if (!list || !list.length) return t("common.none");
  return list.map((a) => (a === "gluten" ? t("common.gluten") : a)).join(", ");
}

export const STORAGE_FOR = { hot: "hot", chilled: "chilled" };
