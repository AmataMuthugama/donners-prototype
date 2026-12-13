// G1 · Community missions + milestones. Shared screen (also linked from donor and kitchen).
// Progress counts only food the kitchen ACCEPTED at the receipt check; pending and rejected are shown apart.
import { CircleCheck, Clock } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { missionView } from "./logic.js";
import { useSearchParams } from "react-router-dom";
import { VolunteerNav } from "./common.jsx";
import { useT } from "../../core/prefs.js";
import { KitchenNav } from "../kitchen/common.jsx";
import { DonorNav } from "../donor/common.jsx"; // ?from=donor (Member 01, 12 Dec)

export default function G1Missions() {
  const s = useDB();
  const t = useT();
  // Shared screen: show the bottom bar and back of the portal you came from (?from=kitchen). Change by Member 02, 11 Dec.
  const [params] = useSearchParams();
  const fromKitchen = params.get("from") === "kitchen";
  const fromDonor = params.get("from") === "donor"; // Member 01, 12 Dec
  const m = missionView(s);
  if (!m) return null;
  const next = m.milestones.find((x) => m.progress < x);
  // The goal counts every accepted food item (rice packets and bread rolls), so it says "food items", not "meals" (review 13 Dec)
  const mTitle = t("g1.mission", { target: m.target, area: m.area || "Dehiwala" });
  return (
    <Screen>
      <TopBar role={t("k.nav_community")} back={fromKitchen ? "/kitchen" : fromDonor ? "/donor" : "/volunteer"} />
      <Hero title={t("g1.title")} sub={mTitle}>
        <div className="hero-progress" role="progressbar" aria-label={mTitle} aria-valuemin={0} aria-valuemax={m.target} aria-valuenow={m.progress}>
          <i style={{ width: `${m.pct}%` }} />
        </div>
        <span className="small" style={{ fontWeight: 700 }}>{t("g1.progress", { n: m.progress, target: m.target })}</span>
      </Hero>
      <main className="content" id="main">
        <p className="muted small" style={{ margin: 0 }}>{t("g1.counts")}</p>
        <section className="card" aria-labelledby="h-ms">
          <h2 id="h-ms">{t("g1.milestones")}</h2>
          <ol className="timeline">
            {m.milestones.map((x) => {
              const ok = m.progress >= x;
              return (
                <li key={x} className={ok ? "" : x === next ? "now" : "next"}>
                  <span className="dot">{ok ? <CircleCheck size={18} aria-hidden /> : <Clock size={18} aria-hidden />}</span>
                  {t("g1.ms", { n: x })}<span className="when">{ok ? t("g1.reached") : x === next ? t("v6.next") : x === m.target ? t("g1.goal") : ""}</span>
                </li>
              );
            })}
          </ol>
        </section>
        <section className="card tinted" aria-labelledby="h-tonight">
          <h2 id="h-tonight">{t("g1.tonight")}</h2>
          {m.tonight.length
            ? m.tonight.map((x) => <span key={x.id} className="small">{t("g1.tonight_line", { n: x.accepted, kitchen: x.kitchen, donor: x.donor })}</span>)
            : <span className="small">{t("g1.nothing")}</span>}
        </section>
        <dl className="kv">
          <dt>{t("g1.pending")}</dt><dd>{m.pending}</dd>
          <dt>{t("g1.rejected")}</dt><dd>{m.rejected}</dd>
        </dl>
        <p className="muted small" style={{ margin: 0 }}>{t("g1.shared")}</p>
      </main>
      {fromKitchen ? <KitchenNav /> : fromDonor ? <DonorNav /> : <VolunteerNav />}
    </Screen>
  );
}
