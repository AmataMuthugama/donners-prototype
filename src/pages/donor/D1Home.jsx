// D1 · Donor home: the donation now, List food, Repeat last donation, impact this month
import { Link, useNavigate } from "react-router-dom";
import { Repeat, ChevronRight, Bike, Info } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB, nowMin, toMin, fmtLeft, timerState } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { volunteerById, acceptedVolunteer } from "../../core/flow.js";
import { DonorNav, SafeBy, STATUS_PILL, foodName, hhmm } from "./common.jsx";
import { storyDonation, donor, levelOf, repeatLast, startNew, useDraft, impactOf, STORY_ID } from "./logic.js";

const BASE_MONTH = 0; // sample data: no earlier confirmed items this month, so the number is only what really happened

export default function D1Home() {
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const draft = useDraft();
  const dn = donor(s);
  const d = storyDonation(s);
  const lvl = levelOf(dn);
  const imp = impactOf(d);
  const running = d && !["delivered", "cancelled_safe", "info_needed", "blocked"].includes(d.status);
  const v = d && volunteerById(s, acceptedVolunteer(d));
  const left = d && d.safeBy ? toMin(d.safeBy) - nowMin(s) : null;
  const lastItems = dn.lastDonation.map((x) => `${x.qty} ${foodName(t, x).toLowerCase()}`).join(" · ");
  const fixPath = d && (d.status === "info_needed" || d.status === "blocked") ? "/donor/result" : null;

  return (
    <Screen>
      <TopBar role={t("d.role")} back="/" />
      <Hero title={dn.business} sub={t("d1.sub", { area: dn.area, level: lvl.level })} />
      <main className="content tight" id="main">
        {d && d.status !== "draft" ? (
          <Link to={fixPath || "/donor/track"} className={"card " + (running ? "highlight" : "")} style={{ textDecoration: "none", color: "inherit" }}>
            <div className="spread">
              <span className={"pill " + (STATUS_PILL[d.status] || "info")}>{d.status === "accepted" || d.status === "picked_up" ? <Bike size={16} aria-hidden /> : null}{t("d.st_" + d.status)}</span>
              <span className="small muted">{d.id}</span>
            </div>
            <h2>{d.items.map((it) => `${it.qty} ${foodName(t, it).toLowerCase()}`).join(" · ")}</h2>
            {v && running && <span className="small muted">{t("d6.vol", { name: v.name })} · {t("d6.arrives", { time: d.match?.arriveAt ? hhmm(d.match.arriveAt) : "" })}</span>}
            {running && d.safeBy && d.safeBy !== "23:59" && <SafeBy safeBy={d.safeBy} left={fmtLeft(left)} state={timerState(left)} />}
            <span className="row small" style={{ color: "var(--color-brand-text)", fontWeight: 700 }}>{fixPath ? t("d7.fix") : t("d1.track")} <ChevronRight size={16} aria-hidden /></span>
          </Link>
        ) : (
          <p className="note"><Info size={18} aria-hidden /><span>{t("d1.none")}</span></p>
        )}

        {draft ? (
          <button className="btn" onClick={() => nav("/donor/list/1")}>{t("d1.continue")}</button>
        ) : (
          <button className="btn" onClick={() => { startNew(); nav("/donor/list/1"); }}>{t("d1.list")}</button>
        )}
        <button className="repeat-card" onClick={() => { repeatLast(); nav("/donor/list/1"); }}>
          <span className="tile"><Repeat size={22} aria-hidden /></span>
          <span className="grow"><strong style={{ color: "var(--color-brand-text)" }}>{t("d.repeat")}</strong><br />
            <span className="small muted">{t("d1.repeat_sub", { items: lastItems })}</span></span>
        </button>
        {running && <p className="small muted" style={{ margin: 0 }}>{t("d1.new_night", { id: STORY_ID })}</p>}

        <Link to="/donor/impact" className="card" style={{ textDecoration: "none", color: "inherit" }}>
          <span className="small muted">{t("d1.month")}</span>
          <span className="row"><span className="big-num">{BASE_MONTH + imp.accepted}</span><strong>{t("d1.confirmed")}</strong></span>
          <span className="small muted">{t("d1.impact_note", { r: imp.rejected })}</span>
        </Link>
      </main>
      <DonorNav />
    </Screen>
  );
}

