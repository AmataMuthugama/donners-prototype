// Small pieces shared by the donor screens (Member 01)
import { NavLink, useLocation } from "react-router-dom";
import { House, Plus, Heart, Users, ShieldCheck, CircleAlert, Clock, Info } from "lucide-react";
import { useT } from "../../core/prefs.js";
import { fmtTime, toMin } from "../../core/store.js";
import { ruleKey } from "../../core/rules.js";
import "./donor.css";

// Bottom bar on the donor home, tracker and impact screens (not during the 4 listing steps)
export function DonorNav() {
  const t = useT();
  const loc = useLocation();
  const inList = loc.pathname.startsWith("/donor/list");
  return (
    <nav className="bottom-nav four" aria-label={t("d.role")}>
      <NavLink to="/donor" end><House size={22} aria-hidden />{t("d.nav_home")}</NavLink>
      <NavLink to="/donor/list/1" className={inList ? "active" : undefined} aria-current={inList ? "page" : undefined}><Plus size={22} aria-hidden />{t("d.nav_list")}</NavLink>
      <NavLink to="/donor/impact"><Heart size={22} aria-hidden />{t("d.nav_impact")}</NavLink>
      <NavLink to="/community?from=donor"><Users size={22} aria-hidden />{t("d.nav_community")}</NavLink>
    </nav>
  );
}

// The 4-part bar under the hero title on D2–D5
export function ListSteps({ n }) {
  const t = useT();
  return (
    <ol className="list-steps" aria-label={t("d.step_eyebrow", { n })}>
      {[1, 2, 3, 4].map((i) => <li key={i} className={i <= n ? "on" : ""} aria-current={i === n ? "step" : undefined}><span className="visually-hidden">{i}</span></li>)}
    </ol>
  );
}

// Food names: the two demo foods have translations; anything the donor types stays as typed
export function foodName(t, it) {
  if (/^rice/i.test(it.name)) return t("food.rice");
  if (/^bread/i.test(it.name)) return t("food.bread");
  return it.name || t("d2.item", { n: it.id?.replace("IT-", "") || "" });
}
export function unitName(t, u) { const v = t("unit." + u); return v === "unit." + u ? u : v; }
export function itemLine(t, it) { return `${foodName(t, it)} · ${it.qty} ${unitName(t, it.unit)}`; }
export function allergenList(t, list) { return (list || []).map((a) => t("r.a_" + a)).join(", "); }
export function hhmm(v) { return v ? fmtTime(toMin(v)) : ""; }

// One line from the food check: what the rule found, in plain words (icon + text, never colour alone)
export function RuleLine({ r, item }) {
  const t = useT();
  if (!r) return null;
  const vars = { ...r.vars, time: r.safeByMin != null ? fmtTime(r.safeByMin) : "" };
  if (r.result === "info_needed") {
    const list = (r.fields || []).map((f) => t("f." + f.toLowerCase())).join(", ");
    return (
      <div className="coach warning" role="status">
        <CircleAlert size={20} aria-hidden />
        <div><strong>{t("coach.missing")}</strong><span>{r.code === "measure" ? t("rule.measure") : r.code === "future" ? t("rule.future", { list, now: r.vars.now }) : t("rule.missing", { list })}</span></div>
      </div>
    );
  }
  if (r.result === "blocked") {
    return (
      <div className="coach error" role="alert">
        <CircleAlert size={20} aria-hidden />
        <div><strong>{t("coach.blocked")}</strong><span>{t(ruleKey(r), vars)}</span></div>
      </div>
    );
  }
  const wait = r.result === "human_check";
  return (
    <div className="coach success" role="status">
      <ShieldCheck size={20} aria-hidden />
      <div><strong>{wait ? t("coach.wait") : t("coach.ok")}</strong><span>{t(ruleKey(r), vars)}</span>{item && null}</div>
    </div>
  );
}

export function Note({ children, icon }) {
  return <p className="note">{icon || <Info size={18} aria-hidden />}<span>{children}</span></p>;
}

export function SafeBy({ safeBy, left, state = "normal" }) {
  const t = useT();
  return (
    <div className={"timer " + state} role="timer">
      <Clock size={20} aria-hidden /><span>{t("common.safe_by", { time: hhmm(safeBy) })}</span>
      {left ? <span className="left">{left}</span> : null}
    </div>
  );
}

export const STATUS_PILL = {
  submitted: "info", eligible: "success", matched: "success", offered: "info", accepted: "success",
  picked_up: "success", delivered: "success", info_needed: "warning", blocked: "error", cancelled_safe: "info",
};
