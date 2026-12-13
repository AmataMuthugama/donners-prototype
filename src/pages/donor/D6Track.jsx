// D6 · Live tracker: safe-by ring, who is coming and when, and a timeline that updates when the other portals act
import { Navigate, Link } from "react-router-dom";
import { Check, Bike, Clock, Lock, Info, ChevronRight, Flame } from "lucide-react";
import { Screen, TopBar, useToast } from "../../components/Shell.jsx";
import { DB, useDB, nowMin, toMin, fmtLeft, fmtTime, timerState } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { volunteerById, acceptedVolunteer } from "../../core/flow.js";
import { DonorNav, hhmm, Note } from "./common.jsx";
import { storyDonation, trackerSteps } from "./logic.js";

function Ring({ left, total, state }) {
  const t = useT();
  const r = 50, c = 2 * Math.PI * r;
  const frac = Math.max(0, Math.min(1, left / total));
  return (
    <div className={"ring " + state} role="timer" aria-label={fmtLeft(left)}>
      <svg viewBox="0 0 112 112" aria-hidden>
        <circle className="track" cx="56" cy="56" r={r} fill="none" strokeWidth="9" />
        <circle className="fill" cx="56" cy="56" r={r} fill="none" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - frac)} />
      </svg>
      <div className="mid" aria-hidden><b>{left > 0 ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, "0")}` : "0:00"}</b><span>{t("d6.left")}</span></div>
    </div>
  );
}

export default function D6Track() {
  const s = useDB();
  const t = useT();
  const toast = useToast();
  const d = storyDonation(s);
  if (!d) {
    return (
      <Screen><TopBar role={t("d.role")} back="/donor" />
        <main className="content" id="main"><Note>{t("d6.none")}</Note><Link className="btn" to="/donor">{t("d.nav_home")}</Link></main>
        <DonorNav /></Screen>
    );
  }
  if (d.status === "info_needed" || d.status === "blocked") return <Navigate to="/donor/result" replace />;

  const left = toMin(d.safeBy) - nowMin(s);
  const hasClock = d.safeBy !== "23:59" && !["delivered", "cancelled_safe"].includes(d.status);
  const v = volunteerById(s, acceptedVolunteer(d));
  const crew = v && s.crews.find((c) => c.id === v.crewId);
  const steps = trackerSteps(s, d);
  const coming = v && ["accepted", "offered", "matched"].includes(d.status) ? true : v && d.status === "picked_up" ? false : null;
  const tell = () => {
    DB.update((st) => { const x = st.donations.find((y) => y.id === d.id); x.donorNote = true; x.log.push({ at: Date.now(), atMin: nowMin(st), who: "Imesh (donor)", what: "Donor says something changed" }); }, "Donor note");
    toast(t("d6.problem_toast"));
  };
  const sub = (st) => {
    switch (st.key) {
      case "check": return st.done ? t("tr.check_sub") : null;
      case "check_wait": return t("tr.check_wait_sub");
      case "matched": return st.done ? st.vars.reason : null;
      case "volunteer": return st.vars.declined ? t("tr.volunteer_sub2", st.vars) : t("tr.volunteer_sub", st.vars);
      case "volunteer_wait": return st.now ? t("tr.volunteer_wait_sub") : null;
      case "picked": return st.done ? null : t("tr.picked_sub");
      case "delivered": return st.done ? t("tr.delivered_done", st.vars) : t("tr.delivered_sub");
      default: return null;
    }
  };
  const title = (st) => (st.key === "matched" && !st.done ? t("tr.matched_wait") : t("tr." + st.key, st.vars));

  return (
    <Screen>
      <TopBar role={t("d.role")} back="/donor" />
      <section className="hero" aria-labelledby="page-title">
        <span className="eyebrow">{t("d6.eyebrow", { id: d.id })} · {t("d6.demo_time", { time: fmtTime(nowMin(s)) })}</span>
        {hasClock ? (
          <div className="ring-row">
            <Ring left={left} total={120} state={timerState(left)} />
            <div className="ring-text">
              <h1 id="page-title" style={{ margin: 0, fontSize: "var(--fs-title)" }}>{t("common.safe_by", { time: hhmm(d.safeBy) })}</h1>
              <span>{t("d.st_" + d.status)}</span>
            </div>
          </div>
        ) : (
          <h1 id="page-title">{t("d.st_" + d.status)}</h1>
        )}
      </section>
      <div className="accent" aria-hidden />
      <main className="content tight" id="main">
        {d.status === "cancelled_safe" && <p className="alert" role="alert"><Info size={20} aria-hidden /><span>{d.donorMessage || t("d6.cancelled")}</span></p>}
        {v && (
          <section className="card highlight who" aria-label={t("d6.who")}>
            <span className="avatar" aria-hidden>{v.name[0]}</span>
            <span className="grow" style={{ display: "grid", gap: 2 }}>
              <strong>{t("d6.vol", { name: v.name })}</strong>
              <span className="small muted">{t("d6.crew", { crew: crew?.name || "", vehicle: v.vehicle === "car" ? t("d6.car") : t("d6.bike") })}</span>
              {coming && d.match?.arriveAt && <span className="small" style={{ fontWeight: 700, color: "var(--color-brand-text)" }}>{t("d6.arrives", { time: hhmm(d.match.arriveAt) })}</span>}
            </span>
          </section>
        )}
        {v && coming && <p className="note privacy"><Lock size={18} aria-hidden /><span>{t("d6.privacy", { name: v.name })}</span></p>}
        <section className="card" aria-label="Timeline">
          <ol className="track-list">
            {steps.map((st) => (
              <li key={st.key} className={st.done ? "done" : st.now ? "now" : ""} aria-current={st.now ? "step" : undefined}>
                <span className="rail" aria-hidden><span className="dot">{st.done ? <Check size={14} /> : st.now ? (st.key.startsWith("volunteer") || st.key === "picked" ? <Bike size={14} /> : <Clock size={14} />) : null}</span><span className="line" /></span>
                <span className="body">
                  <span className="top"><b>{title(st)}</b>{st.when && <span className="when">{st.when}</span>}</span>
                  {sub(st) && <span className="small muted">{sub(st)}</span>}
                </span>
              </li>
            ))}
          </ol>
        </section>
        {hasClock && d.items.some((it) => it.holding === "hot") && <p className="note warning"><Flame size={18} aria-hidden /><span>{t("d6.keep_hot")}</span></p>}
        {d.status === "delivered"
          ? <Link className="btn" to="/donor/impact">{t("d6.impact")} <ChevronRight size={18} aria-hidden /></Link>
          : d.status !== "cancelled_safe" && <button className="btn secondary" onClick={tell}>{t("d6.problem")}</button>}
      </main>
      <DonorNav />
    </Screen>
  );
}
