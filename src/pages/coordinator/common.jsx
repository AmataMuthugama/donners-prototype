// Shared parts of the coordinator console (Member 04): wide layout, side nav, alerts, small helpers.
import { useEffect, useState } from "react";
import { NavLink, Link, useLocation } from "react-router-dom";
import { ListChecks, Sparkles, Route as RouteIcon, TriangleAlert, ChartColumn, Clock, CircleCheck, CircleX, CircleHelp, Eye, Info } from "lucide-react";
import { TopBar, Hero } from "../../components/Shell.jsx";
import { StoryPanel } from "../../components/StoryGuide.jsx";
import { useDB, nowMin, toMin, fmtTime, fmtLeft, timerState } from "../../core/store.js";
import { runTimeouts } from "../../core/ladder.js";
import "./coord.css";
import { usePrefs, useT } from "../../core/prefs.js";

export function useTick(ms = 1000) {
  const [, set] = useState(0);
  useEffect(() => { const t = setInterval(() => set((n) => n + 1), ms); return () => clearInterval(t); }, [ms]);
}

// ---------- reading helpers ----------
export const donorOf = (s, d) => s.donors.find((x) => x.id === d.donorId);
export const kitchenOf = (s, id) => s.kitchens.find((k) => k.id === id);
export const volOf = (s, id) => s.volunteers.find((v) => v.id === id);
export const minsLeft = (s, d) => toMin(d.safeBy) - nowMin(s);
export const itemsText = (d) => d.items.map((i) => `${i.qty} ${i.name.toLowerCase()}`).join(" · ");
export const resultOf = (r) => r.result || r.status || "pass";
export const ruleText = (r) => r.rule || r.reason || r.text || "";
export const needsCheck = (d) => d.status === "submitted";
export const ACTIVE = ["offered", "accepted", "picked_up"];
export const atText = (s, entry) => (entry.atMin != null ? fmtTime(entry.atMin) : new Date(entry.at).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }));

// Everything the coordinator must look at (C5). Severity: err = act now, warn = watch, info = for the record.
export function alertsOf(s) {
  const out = [];
  s.donations.forEach((d) => {
    const left = minsLeft(s, d);
    if (d.alert === "ladder_exhausted") out.push({ key: "e4-" + d.id, sev: "err", kind: "ladder_exhausted", d, title: `Nobody accepted ${d.id} (E4)`, text: "The backup ladder has run out. Ask the kitchen to collect it, or cancel safely before the deadline." });
    if (d.alert === "kitchen_declined") out.push({ key: "kd-" + d.id, sev: "err", kind: "kitchen_declined", d, title: `${kitchenOf(s, d.match?.kitchenId)?.name || "The kitchen"} can't take ${d.id}`, text: `Reason: "${d.match?.kitchenDeclineReason || "not given"}". No penalty. Re-match to another kitchen.` });
    if (ACTIVE.includes(d.status) && left <= 20 && d.alert !== "ladder_exhausted") out.push({ key: "sb-" + d.id, sev: left <= 0 ? "err" : "warn", kind: "safe_by", d, title: left <= 0 ? `${d.id} is past its safe-by time` : `${d.id}: safe-by in ${Math.max(0, left)} min`, text: left <= 0 ? "Not delivered in time. The kitchen must not serve it: cancel safely." : "Check the volunteer is on the way." });
    if (d.handover?.volunteerAt && !d.handover?.kitchenAt && d.status !== "delivered") out.push({ key: "ho-" + d.id, sev: left <= 10 ? "err" : "info", kind: "handover", d, title: `Handover of ${d.id} not confirmed by the kitchen yet`, text: "The volunteer typed the code. The kitchen still has to do the receipt check, then points and impact count." });
    if (d.donorNote && !d.donorNoteSeen) out.push({ key: "dn-" + d.id, sev: "warn", kind: "donor_note", d, title: `${donorOf(s, d)?.business || "Donor"} says something changed (${d.id})`, text: typeof d.donorNote === "string" ? d.donorNote : "Call the donor before the pickup." });
  });
  (s.reports || []).forEach((r, i) => { if (!r.handled) out.push({ key: "rp-" + i, sev: "warn", kind: "report", report: r, index: i, title: `Private problem report from code ${r.code}`, text: `"${r.reason}". Seen by the coordinator only. No name is stored.` }); });
  const order = { err: 0, warn: 1, info: 2 };
  return out.sort((a, b) => order[a.sev] - order[b.sev]);
}

// ---------- small UI parts ----------
export function SafeBy({ s, d, compact }) {
  const left = minsLeft(s, d);
  const st = timerState(left);
  return (
    <span className={"timer " + st} role="timer" style={compact ? undefined : { display: "inline-flex" }}>
      {st === "urgent" ? <TriangleAlert size={16} aria-hidden /> : <Clock size={16} aria-hidden />}
      {fmtTime(toMin(d.safeBy))} · {fmtLeft(left)}
    </span>
  );
}

export function ResultPill({ result }) {
  const map = {
    pass: ["success", <CircleCheck size={14} aria-hidden key="i" />, "Passed rules"],
    eligible: ["success", <CircleCheck size={14} aria-hidden key="i" />, "Eligible"],
    human_check: ["warning", <Eye size={14} aria-hidden key="i" />, "Human check"],
    info_needed: ["info", <CircleHelp size={14} aria-hidden key="i" />, "Information needed"],
    blocked: ["error", <CircleX size={14} aria-hidden key="i" />, "Blocked"],
  };
  const [cls, icon, text] = map[result] || map.pass;
  return <span className={"pill " + cls}>{icon}{text}</span>;
}

const STATUS = {
  submitted: ["warning", "Waiting for human check"], info_needed: ["info", "Waiting for donor"], blocked: ["error", "Blocked"],
  eligible: ["success", "Ready to match"], matched: ["warning", "Needs a volunteer"], offered: ["info", "Offer out"],
  accepted: ["success", "Volunteer accepted"], picked_up: ["success", "Picked up"], delivered: ["success", "Delivered"],
  cancelled_safe: ["info", "Cancelled safely"], draft: ["info", "Draft"],
};
export function StatusPill({ d }) {
  const [cls, text] = d.alert === "ladder_exhausted" ? ["error", "Nobody accepted"] : d.alert === "kitchen_declined" ? ["error", "Kitchen said no"] : STATUS[d.status] || ["info", d.status];
  const Icon = cls === "error" ? CircleX : cls === "success" ? CircleCheck : cls === "warning" ? Eye : Info;
  return <span className={"pill " + cls}><Icon size={14} aria-hidden />{text}</span>;
}

export function SimLabel() {
  return <span className="pill warning"><Sparkles size={14} aria-hidden />Simulated AI: rules + sample data</span>;
}

// ---------- layout ----------
export function CoordScreen({ title, sub, hero, children }) {
  const s = useDB();
  const { lang } = usePrefs();
  const t = useT();
  useTick();
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => { runTimeouts(); }); // an offer with no reply in 10 min (demo clock) moves down the ladder
  const queue = s.donations.filter(needsCheck).length;
  const ready = s.donations.filter((d) => d.status === "eligible" || d.alert === "kitchen_declined").length;
  const active = s.donations.filter((d) => ACTIVE.includes(d.status) && !d.alert).length;
  const alerts = alertsOf(s).filter((a) => a.sev !== "info").length;
  const nav = [
    { to: "/coordinator", end: true, id: "C1", icon: <ListChecks size={18} aria-hidden />, label: "Listings queue", n: queue },
    { to: "/coordinator/match", id: "C3", icon: <Sparkles size={18} aria-hidden />, label: "Rescue Match", n: ready },
    { to: "/coordinator/dispatch", id: "C4", icon: <RouteIcon size={18} aria-hidden />, label: "Dispatch ladder", n: active },
    { to: "/coordinator/alerts", id: "C5", icon: <TriangleAlert size={18} aria-hidden />, label: "Exceptions", n: alerts, alert: alerts > 0 },
    { to: "/coordinator/impact", id: "C6", icon: <ChartColumn size={18} aria-hidden />, label: "Impact + KPIs" },
  ];
  return (
    <div className="app coord-app">
      <div className="console">
        <a className="skip-link" href="#main">Skip to content</a>
        <TopBar role="Coordinator console" />
        {/* Spec: languages are for donor, kitchen and recipient screens. The console is for trained staff, in English (review 14 Dec). */}
        {lang !== "en" && <p className="note" style={{ margin: 0, borderRadius: 0 }} lang={lang}><Info size={18} aria-hidden />{t("c.english_only")}</p>}
        <Hero title={title} sub={sub}>{hero}</Hero>
        <div className="coord-body">
          <nav className="coord-nav" aria-label="Coordinator">
            {nav.map((n) => (
              <NavLink key={n.id} to={n.to} end={n.end}>
                <span className="id">{n.id}</span>{n.icon}<span>{n.label}</span>
                {n.n != null && n.n > 0 && <span className={"count" + (n.alert ? " alert" : "")} aria-label={`${n.n} items`}>{n.n}</span>}
              </NavLink>
            ))}
            <p className="muted small nav-note">Demo clock {fmtTime(nowMin(s))}. Sample data only. All names are fictional.</p>
          </nav>
          <main className="content coord-main" id="main">{children}</main>
        </div>
      </div>
      <StoryPanel />
    </div>
  );
}

export function Empty({ icon, text, children }) {
  return (
    <div className="card" style={{ justifyItems: "center", textAlign: "center", padding: 24 }}>
      {icon}
      <p className="muted" style={{ margin: 0 }}>{text}</p>
      {children}
    </div>
  );
}

export function DonationLink({ d, to }) {
  return <Link to={to} style={{ fontWeight: 700 }}>{d.id}</Link>;
}
