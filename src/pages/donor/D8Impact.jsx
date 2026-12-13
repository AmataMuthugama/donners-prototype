// D8 · Impact and partner level. Counts only what the kitchen accepted at the receipt check (spec 6.5).
// Partner level comes from complete listings and ready-on-time, never from amount (spec 6.4).
import { useState } from "react";
import { Link } from "react-router-dom";
import { Check, X, Clock, Lightbulb, MessageSquare, Lock, Award, Users, ChevronRight, CalendarClock } from "lucide-react";
import { Screen, TopBar, Hero, Sheet, useToast } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { kitchenById, missionProgress } from "../../core/flow.js";
import { DonorNav, foodName, Note } from "./common.jsx";
import { storyDonation, donor, impactOf, tipFor, levelOf, getRegular, setRegular, clockOf } from "./logic.js";
import ListShellChips from "./RegularChips.jsx";

export default function D8Impact() {
  const s = useDB();
  const t = useT();
  const toast = useToast();
  const d = storyDonation(s);
  const dn = donor(s);
  const imp = impactOf(d);
  const delivered = d && d.status === "delivered";
  const kitchen = d?.match && kitchenById(s, d.match.kitchenId);
  const rec = d && (d.log || []).find((x) => /Receipt check/i.test(x.what));
  const lvl = levelOf(dn);
  const m = missionProgress(s);
  const [regular, setReg] = useState(getRegular());
  const [open, setOpen] = useState(false);
  const tips = [...new Set(imp.rows.filter((x) => x.r.rejected).map((x) => tipFor(x.r.reason)).filter(Boolean))];
  const pct = (a, b) => `${Math.min(100, Math.round((a / b) * 100))}%`;

  return (
    <Screen>
      <TopBar role={t("d.role")} back="/donor" />
      <Hero title={delivered ? t("d8.title", { n: imp.accepted }) : t("d8.title_wait")}
        sub={delivered ? t("d8.sub", { kitchen: kitchen?.name || "", time: rec ? clockOf(s, rec) : "" }) : t("d8.sub_wait")} />
      <main className="content tight" id="main">
        <div className="stats" role="group" aria-label={t("d.nav_impact")}>
          <div className="stat ok"><b>{imp.accepted}</b><span><Check size={14} aria-hidden />{t("d8.confirmed")}</span></div>
          <div className="stat no"><b>{imp.rejected}</b><span><X size={14} aria-hidden />{t("d8.turned")}</span></div>
          <div className="stat wait"><b>{imp.waiting}</b><span><Clock size={14} aria-hidden />{t("d8.waiting")}</span></div>
        </div>

        {delivered ? (
          <>
            <section className="card" aria-label={t("d8.receipt")}>
              <span className="small muted" style={{ fontWeight: 600 }}>{t("d8.receipt")}</span>
              {imp.rows.map(({ it, r }) => (
                <span key={it.id}>{t("d8.row", { a: r.accepted, n: it.qty, name: foodName(t, it).toLowerCase() })}
                  {r.rejected ? <> · {t("d8.row_rej", { r: r.rejected, reason: r.reason || "" })}</> : null}</span>
              ))}
              {tips.map((k) => <p key={k} className="note privacy"><Lightbulb size={18} aria-hidden /><span>{t(k)}</span></p>)}
            </section>
            <section className="card" aria-label={t("d8.note_from", { kitchen: kitchen?.name || "" })}>
              <span className="row small muted" style={{ fontWeight: 600 }}><MessageSquare size={16} aria-hidden />{t("d8.note_from", { kitchen: kitchen?.name || "" })}</span>
              <p className="quote">{t("d8.note", { donor: dn.business })}</p>
              <span className="row small muted"><Lock size={14} aria-hidden />{t("d8.privacy")}</span>
            </section>
          </>
        ) : d && d.status !== "cancelled_safe" ? (
          // Tester D-01, 13 Dec: "the reasons for turning away are not shown". Say what is waiting and where the reasons will appear.
          <section className="card" aria-label={t("d8.waiting_title")}>
            <span className="small muted" style={{ fontWeight: 600 }}>{t("d8.waiting_title")}</span>
            {d.items.map((it) => <span key={it.id}>{it.qty} {foodName(t, it).toLowerCase()}</span>)}
            <p className="note"><Clock size={18} aria-hidden /><span>{t("d8.waiting_note")}</span></p>
            <Link className="link-btn row" to="/donor/track">{t("d1.track")} <ChevronRight size={16} aria-hidden /></Link>
          </section>
        ) : (
          <Note>{t("d8.none")}</Note>
        )}

        <section className="card" aria-label={t("d8.level", { level: lvl.level })}>
          <div className="row" style={{ gap: 12 }}>
            <span className="tile"><Award size={22} aria-hidden /></span>
            <span className="grow"><strong>{t("d8.level", { level: lvl.level })}</strong><br />
              <span className="small muted">{lvl.next ? t("d8.level_next", { n: Math.max(0, lvl.next.listings - dn.completeListings), level: lvl.next.level }) : t("d8.level_top")}</span></span>
          </div>
          {lvl.next && (
            <>
              <div className="spread small"><span>{t("d8.listings")}</span><b>{dn.completeListings} / {lvl.next.listings}</b></div>
              <div className="bar" role="img" aria-label={`${dn.completeListings} / ${lvl.next.listings}`}><i style={{ width: pct(dn.completeListings, lvl.next.listings) }} /></div>
              <div className="spread small"><span>{t("d8.ontime")}</span><b>{dn.readyOnTimePct}%</b></div>
              <div className="bar" role="img" aria-label={`${dn.readyOnTimePct}%`}><i style={{ width: `${dn.readyOnTimePct}%` }} /></div>
            </>
          )}
          <span className="small muted">{t("d8.level_rule")}</span>
        </section>

        {m && (
          <section className="card" aria-label={t("d8.mission")}>
            <span className="row"><Users size={20} color="var(--color-brand-text)" aria-hidden /><strong>{t("d8.mission")}</strong></span>
            <span className="small">{t("d8.mission_sub", { n: m.progress, target: m.target })}</span>
            <div className="bar" role="img" aria-label={`${m.progress} / ${m.target}`}><i style={{ width: pct(m.progress, m.target) }} /></div>
            <Link className="link-btn row" to="/community?from=donor">{t("d8.mission_link")} <ChevronRight size={16} aria-hidden /></Link>
          </section>
        )}

        <section className="card highlight" aria-label={t("d8.regular_title")}>
          <div className="row" style={{ gap: 12 }}>
            <span className="tile"><CalendarClock size={22} aria-hidden /></span>
            <span className="grow"><strong>{t("d8.regular_title")}</strong><br />
              <span className="small muted">{regular ? t("d8.regular_set", { days: t("d8.days_" + regular.days), time: regular.time }) : t("d8.regular_sub")}</span></span>
          </div>
          <button className="btn secondary" onClick={() => setOpen(true)}>{regular ? t("d4.change") : t("d8.regular_btn")}</button>
        </section>
        <Note>{t("d8.foot")}</Note>
      </main>
      <DonorNav />
      {open && (
        <Sheet title={t("d8.regular_title")} sub={t("d8.regular_note")} onClose={() => setOpen(false)}>
          <ListShellChips initial={regular} onSave={(v) => { setRegular(v); setReg(v); setOpen(false); toast(t("d8.regular_toast")); }} />
        </Sheet>
      )}
    </Screen>
  );
}
