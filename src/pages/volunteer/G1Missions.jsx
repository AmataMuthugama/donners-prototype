// G1 · Community missions + milestones. Shared screen (also linked from donor and kitchen).
// Progress counts only food the kitchen ACCEPTED at the receipt check; pending and rejected are shown apart.
import { CircleCheck, Clock } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { missionView } from "./logic.js";
import { useSearchParams } from "react-router-dom";
import { VolunteerNav } from "./common.jsx";
import { KitchenNav } from "../kitchen/common.jsx";
import { DonorNav } from "../donor/common.jsx"; // ?from=donor (Member 01, 12 Dec)

export default function G1Missions() {
  const s = useDB();
  // Shared screen: show the bottom bar and back of the portal you came from (?from=kitchen). Change by Member 02, 11 Dec.
  const [params] = useSearchParams();
  const fromKitchen = params.get("from") === "kitchen";
  const fromDonor = params.get("from") === "donor"; // Member 01, 12 Dec
  const m = missionView(s);
  if (!m) return null;
  const next = m.milestones.find((x) => m.progress < x);
  return (
    <Screen>
      <TopBar role="Community" back={fromKitchen ? "/kitchen" : fromDonor ? "/donor" : "/volunteer"} />
      <Hero title="Community missions" sub={m.title}>
        <div className="hero-progress" role="progressbar" aria-label={m.title} aria-valuemin={0} aria-valuemax={m.target} aria-valuenow={m.progress}>
          <i style={{ width: `${m.pct}%` }} />
        </div>
        <span className="small" style={{ fontWeight: 700 }}>{m.progress} / {m.target} meals confirmed</span>
      </Hero>
      <main className="content" id="main">
        <p className="muted small" style={{ margin: 0 }}>Counts only food the kitchen accepted at the receipt check.</p>
        <section className="card" aria-labelledby="h-ms">
          <h2 id="h-ms">Milestones</h2>
          <ol className="timeline">
            {m.milestones.map((x) => {
              const ok = m.progress >= x;
              return (
                <li key={x} className={ok ? "" : x === next ? "now" : "next"}>
                  <span className="dot">{ok ? <CircleCheck size={18} aria-hidden /> : <Clock size={18} aria-hidden />}</span>
                  {x} meals<span className="when">{ok ? "Reached" : x === next ? "Next" : x === m.target ? "Goal" : ""}</span>
                </li>
              );
            })}
          </ol>
        </section>
        <section className="card tinted" aria-labelledby="h-tonight">
          <h2 id="h-tonight">Tonight</h2>
          {m.tonight.length
            ? m.tonight.map((t) => <span key={t.id} className="small">+{t.accepted} items confirmed at {t.kitchen} from {t.donor}.</span>)
            : <span className="small">Nothing confirmed yet tonight.</span>}
        </section>
        <dl className="kv">
          <dt>On the way to a kitchen (counted once the kitchen checks it)</dt><dd>{m.pending}</dd>
          <dt>Turned away by the kitchen (never counted)</dt><dd>{m.rejected}</dd>
        </dl>
        <p className="muted small" style={{ margin: 0 }}>Shared screen: also linked from the donor and kitchen pages. Sample data.</p>
      </main>
      {fromKitchen ? <KitchenNav /> : fromDonor ? <DonorNav /> : <VolunteerNav />}
    </Screen>
  );
}
