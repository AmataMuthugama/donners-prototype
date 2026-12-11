// V8 · Crew leaderboard: opt-in, teams only, ranked by % of slots kept. Individual volunteers are never ranked.
import { Link } from "react-router-dom";
import { Info } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { leaderboard, setCrewOptIn } from "./logic.js";
import { useMe, VolunteerNav } from "./common.jsx";

export default function V8Leaderboard() {
  const s = useDB();
  const me = useMe();
  const myCrew = s.crews.find((c) => c.id === me.crewId);
  const rows = leaderboard(s);
  return (
    <Screen>
      <TopBar role="Volunteer" back="/volunteer/profile" />
      <Hero title="Crew leaderboard" sub="Teams only. Ranked by % of slots kept this month, never by speed, distance or amount." />
      <main className="content" id="main">
        {myCrew && (
          <label className="radio"><input type="checkbox" checked={myCrew.optedIn} onChange={(e) => setCrewOptIn(myCrew.id, e.target.checked)} />
            <span>Show {myCrew.name} here<span className="help">Opt-in. Your crew decides together.</span></span></label>
        )}
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
          {rows.map((c, i) => {
            const mine = myCrew && c.id === myCrew.id;
            return (
              <li key={c.id} className={"card" + (mine ? " highlight" : "")} style={{ gridTemplateColumns: "28px 1fr auto", alignItems: "center" }}>
                <strong style={{ fontSize: "var(--fs-title)" }}>{i + 1}</strong>
                <span>{mine ? <strong>{c.name}</strong> : c.name}{mine && <><br /><span className="small" style={{ color: "var(--color-brand-text)" }}>Your crew</span></>}</span>
                <strong>{c.pct}%</strong>
              </li>
            );
          })}
        </ol>
        {myCrew && !myCrew.optedIn && <div className="note"><Info size={18} aria-hidden />Your crew is not shown. Tick the box above to join.</div>}
        <p className="muted small" style={{ margin: 0 }}>Crews that have not opted in are not shown. Sample data.</p>
        <Link className="btn secondary" to="/community">Community missions</Link>
      </main>
      <VolunteerNav />
    </Screen>
  );
}
