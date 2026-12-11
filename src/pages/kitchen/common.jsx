// Small pieces shared by the kitchen screens
import { NavLink } from "react-router-dom";
import { House, Package, Users, Clock, TriangleAlert } from "lucide-react";
import { useT } from "../../core/prefs.js";
import { useToast } from "../../components/Shell.jsx";
import { fmtTime, fmtLeft, timerState, toMin } from "../../core/store.js";

export const KITCHEN_ID = "KI-1"; // Hope Community Kitchen (sample data)

export function itemsSummary(d) {
  return d.items.map((it) => `${it.qty} ${it.name.toLowerCase()}`).join(" · ");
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

export function KitchenNav() {
  const t = useT();
  const toast = useToast();
  return (
    <nav className="bottom-nav" aria-label="Kitchen">
      <NavLink to="/kitchen" end><House size={22} aria-hidden />{t("k.nav_home")}</NavLink>
      <NavLink to="/kitchen/handover"><Package size={22} aria-hidden />{t("k.nav_offers")}</NavLink>
      <button type="button" className="nav-btn" onClick={() => toast(t("k.community_soon"), <Users size={22} aria-hidden />)}>
        <Users size={22} aria-hidden />{t("k.nav_community")}
      </button>
    </nav>
  );
}

export function allergenText(t, list) {
  if (!list || !list.length) return t("common.none");
  return list.map((a) => (a === "gluten" ? t("common.gluten") : a)).join(", ");
}
