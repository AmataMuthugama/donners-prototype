// K2 · Offer details: items, allergens, safe-by, "why you" reasons (Simulated AI)
import { useState } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { CircleCheck, Thermometer, Info, Check, TriangleAlert } from "lucide-react";
import { Screen, TopBar, Hero, HeroTimer, Steps, Sheet, useToast } from "../../components/Shell.jsx";
import { useDB, fmtLeft, timerState } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { kitchenById, minsLeft, kitchenAccept, acceptedVolunteer } from "../../core/flow.js";
import { itemsSummary, itemName, itemUnit, safeByLabel, allergenText, KitchenNav } from "./common.jsx";

const FACTORS = [["time", "k2.f_time", 30], ["need", "k2.f_need", 25], ["travel", "k2.f_travel", 20], ["fair", "k2.f_fair", 15], ["fit", "k2.f_fit", 10]];

export default function K2Offer() {
  const { id } = useParams();
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const toast = useToast();
  const [why, setWhy] = useState(false);
  const d = s.donations.find((x) => x.id === id);
  if (!d) return <Navigate to="/kitchen" replace />;
  const k = kitchenById(s, d.match.kitchenId);
  const left = minsLeft(s, d);
  const sc = d.match.scores || {};

  const vName = s.volunteers.find((v) => v.id === acceptedVolunteer(d))?.name || "";
  const accept = () => { kitchenAccept(d.id); toast(t("k4.accepted_toast", { name: vName })); nav("/kitchen/handover"); };

  return (
    <Screen>
      <TopBar role={t("k.role")} back="/kitchen" />
      <Hero title={t("k2.title", { id: d.id })} sub={`${itemsSummary(d, t)} · ${t("k2.min_away", { n: d.match.travelMin || 12 })}`}>
        <HeroTimer safeBy={safeByLabel(d)} left={fmtLeft(left)} state={timerState(left)} />
        <Steps current={0} />
      </Hero>

      <main className="content" id="main">
        {["hot", "chilled"].filter((st) => d.items.some((it) => it.holding === st) && !k.storage.includes(st)).map((st) => (
          <div className="alert" role="alert" key={st}>
            <TriangleAlert size={22} color="var(--color-error)" aria-hidden />
            <span className="small">{t("k2.storage_warn", { type: t("k." + st).toLowerCase() })}</span>
          </div>
        ))}
        <div style={{ display: "grid", gap: 4 }}>
          <span className="pill success"><CircleCheck size={16} aria-hidden />{t("k2.passed")}</span>
          <span className="muted small">{t("common.rule_note")}</span>
        </div>

        <section className="card" aria-label="Items">
          {d.items.map((it, i) => (
            <div key={it.id} style={{ display: "grid", gap: 4 }}>
              {i > 0 && <hr className="divider" />}
              <h2>{itemName(t, it)} · {it.qty} {itemUnit(t, it)}</h2>
              <span className="muted small row">
                {it.holding === "hot" && <Thermometer size={16} aria-hidden />}
                {it.holding === "hot" ? `${t("k.hot")}, ${it.tempC} °C${it.tempMeasured ? " (" + t("k2.measured") + ")" : ""}` : (it.note || it.packaging)}
                {" · "}{t("k2.allergens_as")}: {allergenText(t, it.allergens).toLowerCase()}
              </span>
            </div>
          ))}
        </section>

        <section className="card tinted" aria-label={t("k2.why")}>
          <span className="row small" style={{ fontWeight: 600, color: "var(--color-brand-text)" }}><Info size={16} aria-hidden />{t("k2.why")}</span>
          <p style={{ margin: 0 }}>{d.match.reason}</p>
          <button className="link-btn" onClick={() => setWhy(true)}>{t("k2.see_score")}</button>
        </section>

        <div className="btn-row">
          <button className="btn secondary" onClick={() => nav(`/kitchen/decline/${d.id}`)}>{t("k2.cant")}</button>
          <button className="btn" onClick={accept}><Check size={20} aria-hidden />{t("k2.accept")}</button>
        </div>
      </main>
      <KitchenNav />

      {why && (
        <Sheet title={t("k2.score_title", { kitchen: k.short || k.name })} sub={t("k2.score_sub", { n: sc.total ?? "–" })} onClose={() => setWhy(false)}>
          {FACTORS.map(([key, label, max]) => (
            <div className="score" key={key}>
              <div className="spread small"><span>{t(label)}</span><strong style={{ color: "var(--color-brand-text)" }}>{sc[key] ?? 0} / {max}</strong></div>
              <div className="bar" role="img" aria-label={`${sc[key] ?? 0} of ${max}`}><i style={{ width: `${((sc[key] ?? 0) / max) * 100}%` }} /></div>
            </div>
          ))}
          <p className="muted small" style={{ margin: 0 }}>{t("k2.score_note")}</p>
          <button className="btn secondary" onClick={() => setWhy(false)}>{t("common.close")}</button>
        </Sheet>
      )}
    </Screen>
  );
}
