// V7 · My profile: streak, points, badges, crew progress. Every reward shows the rule behind it.
import { Link } from "react-router-dom";
import { Award, Lock, Users } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { badgesFor, pointsRule } from "./logic.js";
import { useT } from "../../core/prefs.js";
import { useMe, VolunteerNav } from "./common.jsx";

export default function V7Profile() {
  const s = useDB();
  const t = useT();
  const me = useMe();
  const crew = s.crews.find((c) => c.id === me.crewId);
  return (
    <Screen>
      <TopBar role={t("v.role")} back="/volunteer" />
      <Hero title={me.name} sub={crew ? t("v7.sub_crew", { crew: crew.name }) : t("v7.sample")} />
      <main className="content" id="main">
        <div className="btn-row" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          <Tile big={me.points} small={t("v7.points")} />
          <Tile big={t("v7.wks", { n: me.streakWeeks })} small={t("v7.slots")} />
          <Tile big={me.verifiedHandovers} small={t("v7.handovers")} />
        </div>
        <p className="muted small" style={{ margin: 0 }}>
          {pointsRule()} {t("v7.rule_extra", { n: me.pointsToday || 0 })}
        </p>
        <section aria-labelledby="h-badges" style={{ display: "grid", gap: 8 }}>
          <h2 id="h-badges" className="section-title">{t("v7.badges")}</h2>
          <div className="btn-row" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            {badgesFor(me).map((b) => (
              <div key={b.id} className={"card" + (b.earned ? " tinted" : "")} style={{ justifyItems: "center", textAlign: "center", padding: 12 }}>
                {b.earned ? <Award size={28} color="var(--color-brand-text)" aria-hidden /> : <Lock size={28} color="var(--color-muted)" aria-hidden />}
                <strong className="small">{b.name}</strong>
                <span className="muted small">{b.earned ? t("v7.earned") : b.rule}</span>
              </div>
            ))}
          </div>
        </section>
        {crew && (
          <section className="card" aria-labelledby="h-crew">
            <div className="spread"><h2 id="h-crew"><Users size={16} aria-hidden /> {t("v7.crew_slots")}</h2><strong>{crew.slotsKept} / {crew.slotsTotal}</strong></div>
            <div className="score"><div className="bar" role="progressbar" aria-labelledby="h-crew" aria-valuemin={0} aria-valuemax={crew.slotsTotal} aria-valuenow={crew.slotsKept}>
              <i style={{ width: `${(crew.slotsKept / crew.slotsTotal) * 100}%` }} /></div></div>
            <span className="muted small">{t("v7.never_speed")}</span>
          </section>
        )}
        <Link className="btn secondary" to="/volunteer/crews">{t("v7.leaderboard")}</Link>
      </main>
      <VolunteerNav />
    </Screen>
  );
}

function Tile({ big, small }) {
  return <div className="card tinted" style={{ padding: 12, gap: 0 }}><span className="big" style={{ fontSize: "var(--fs-title)" }}>{big}</span><span className="small">{small}</span></div>;
}
