// V8 · Crew leaderboard: opt-in, teams only, ranked by % of slots kept. Individual volunteers are never ranked.
import { Link } from "react-router-dom";
import { Info } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { leaderboard, setCrewOptIn } from "./logic.js";
import { useMe, VolunteerNav } from "./common.jsx";
import { useT } from "../../core/prefs.js";

export default function V8Leaderboard() {
  const s = useDB();
  const t = useT();
  const me = useMe();
  const myCrew = s.crews.find((c) => c.id === me.crewId);
  const rows = leaderboard(s);
  return (
    <Screen>
      <TopBar role={t("v.role")} back="/volunteer/profile" />
      <Hero title={t("v7.leaderboard")} sub={t("v8.sub")} />
      <main className="content" id="main">
        {myCrew && (
          <label className="radio"><input type="checkbox" checked={myCrew.optedIn} onChange={(e) => setCrewOptIn(myCrew.id, e.target.checked)} />
            <span>{t("v8.show", { crew: myCrew.name })}<span className="help">{t("v8.optin")}</span></span></label>
        )}
        <ol style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 8 }}>
          {rows.map((c, i) => {
            const mine = myCrew && c.id === myCrew.id;
            return (
              <li key={c.id} className={"card" + (mine ? " highlight" : "")} style={{ gridTemplateColumns: "28px 1fr auto", alignItems: "center" }}>
                <strong style={{ fontSize: "var(--fs-title)" }}>{i + 1}</strong>
                <span>{mine ? <strong>{c.name}</strong> : c.name}{mine && <><br /><span className="small" style={{ color: "var(--color-brand-text)" }}>{t("v8.yours")}</span></>}</span>
                <strong>{c.pct}%</strong>
              </li>
            );
          })}
        </ol>
        {myCrew && !myCrew.optedIn && <div className="note"><Info size={18} aria-hidden />{t("v8.not_shown")}</div>}
        <p className="muted small" style={{ margin: 0 }}>{t("v8.note")}</p>
        <Link className="btn secondary" to="/community">{t("g1.title")}</Link>
      </main>
      <VolunteerNav />
    </Screen>
  );
}
