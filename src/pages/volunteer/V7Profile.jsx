// V7 · My profile: streak, points, badges, crew progress. Every reward shows the rule behind it.
import { Link } from "react-router-dom";
import { Award, Lock, Users } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { badgesFor, POINTS_RULE } from "./logic.js";
import { useMe, VolunteerNav, VolunteerDemo } from "./common.jsx";

export default function V7Profile() {
  const s = useDB();
  const me = useMe();
  const crew = s.crews.find((c) => c.id === me.crewId);
  return (
    <Screen>
      <TopBar role="Volunteer" back="/volunteer" />
      <Hero title={me.name} sub={`${crew ? crew.name + " crew · " : ""}sample data`} />
      <main className="content" id="main">
        <div className="btn-row" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
          <Tile big={me.points} small="points" />
          <Tile big={`${me.streakWeeks} wks`} small="slots kept" />
          <Tile big={me.verifiedHandovers} small="handovers" />
        </div>
        <p className="muted small" style={{ margin: 0 }}>
          {POINTS_RULE} Today: {me.pointsToday || 0} / 50. Streak = weeks with every slot kept; giving a slot back 3+ hours early does not break it.
        </p>
        <section aria-labelledby="h-badges" style={{ display: "grid", gap: 8 }}>
          <h2 id="h-badges" className="section-title">Badges</h2>
          <div className="btn-row" style={{ gridTemplateColumns: "repeat(2, 1fr)" }}>
            {badgesFor(me).map((b) => (
              <div key={b.id} className={"card" + (b.earned ? " tinted" : "")} style={{ justifyItems: "center", textAlign: "center", padding: 12 }}>
                {b.earned ? <Award size={28} color="var(--color-brand-text)" aria-hidden /> : <Lock size={28} color="var(--color-muted)" aria-hidden />}
                <strong className="small">{b.name}</strong>
                <span className="muted small">{b.earned ? "Earned" : b.rule}</span>
              </div>
            ))}
          </div>
        </section>
        {crew && (
          <section className="card" aria-labelledby="h-crew">
            <div className="spread"><h2 id="h-crew"><Users size={16} aria-hidden /> Crew: slots kept this month</h2><strong>{crew.slotsKept} / {crew.slotsTotal}</strong></div>
            <div className="score"><div className="bar" role="progressbar" aria-labelledby="h-crew" aria-valuemin={0} aria-valuemax={crew.slotsTotal} aria-valuenow={crew.slotsKept}>
              <i style={{ width: `${(crew.slotsKept / crew.slotsTotal) * 100}%` }} /></div></div>
            <span className="muted small">Counts slots kept, never speed or distance.</span>
          </section>
        )}
        <Link className="btn secondary" to="/volunteer/crews">Crew leaderboard</Link>
        <VolunteerDemo />
      </main>
      <VolunteerNav />
    </Screen>
  );
}

function Tile({ big, small }) {
  return <div className="card tinted" style={{ padding: 12, gap: 0 }}><span className="big" style={{ fontSize: "var(--fs-title)" }}>{big}</span><span className="small">{small}</span></div>;
}
