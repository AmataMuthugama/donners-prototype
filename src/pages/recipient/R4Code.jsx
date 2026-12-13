// R4 · Private pickup code + place/time. "No need to give your name."
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Info, Undo2, CircleCheck } from "lucide-react";
import { Screen, TopBar, ReadAloud, Hero } from "../../components/Shell.jsx";
import { useDB, fmtRange } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { myReservation, myRows, kitchenById, markCollected, releaseReservation } from "../../core/flow.js";
import { useToast } from "../../components/Shell.jsx";
import { foodCount } from "./R2Food.jsx";
import { RecipientNav } from "./common.jsx";

export default function R4Code() {
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const toast = useToast();
  const r = myReservation(s);
  const share = r && s.shares.find((x) => x.id === r.shareId);
  const k = r && kitchenById(s, r.kitchenId);

  if (!r || !share || r.released || r.received) {
    return (
      <Screen>
        <TopBar role={t("r.role")} back="/recipient" />
        <Hero title={t("r.nav_code")} />
        <main className="content" id="main">
          <div className="card"><p style={{ margin: 0 }}>{t("r4.none")}</p></div>
          <Link className="btn" to="/recipient/food">{t("r2.title")}</Link>
        </main>
        <RecipientNav />
      </Screen>
    );
  }
  const time = `${t("k1.tonight").replace(/^./, (c) => c.toUpperCase())} ${fmtRange(share.from, share.to)}`;
  // One code can hold more than one food
  const food = myRows(s).filter((x) => !x.released).map((x) => foodCount(t, share.items.find((y) => y.itemId === x.itemId), x.reserved)).join(" + ");
  const spoken = `${t("r4.title")}. ${t("r4.code")}: ${String(r.code).split("").join(" ")}. ${t("r4.show")} ${k.name}. ${time}. ${food}.`;

  return (
    <Screen>
      <TopBar role={t("r.role")} back="/recipient" />
      <section className="hero" aria-labelledby="page-title">
        <span className="eyebrow">{t("common.simulated")}</span>
        <h1 id="page-title">{t("r4.title")}</h1>
        <div className="hero-code" aria-label={`${t("r4.code")}: ${r.code}`}>
          <span className="label">{t("r4.code")}</span>
          <span className="code">{r.code}</span>
        </div>
        <ReadAloud text={spoken} />
      </section>
      <div className="accent" aria-hidden />

      <main className="content" id="main">
        <p style={{ margin: 0, fontWeight: 600 }}>{t("r4.show")}</p>
        <section className="card">
          <h2 className="row"><MapPin size={20} color="var(--color-brand-text)" aria-hidden />{k.name}, {k.area}</h2>
          <dl>
            <div className="kv"><dt>{t("r4.time")}</dt><dd>{time}</dd></div>
            <div className="kv"><dt>{t("r4.food")}</dt><dd>{food}</dd></div>
          </dl>
        </section>
        {r.collected && <span className="pill success"><CircleCheck size={16} aria-hidden />{t("r4.collected_by_kitchen")}</span>}
        <button className="btn" onClick={() => { markCollected(r.code); nav("/recipient/done"); }}>{t("r4.collected")}</button>
        {!r.collected && (
          <div style={{ display: "grid", gap: 4 }}>
            <button className="btn secondary" onClick={() => { releaseReservation(r.code); toast(t("r4.released_toast")); nav("/recipient/food"); }}>
              <Undo2 size={18} aria-hidden />{t("r4.release")}
            </button>
            <span className="muted small">{t("r4.release_help")}</span>
          </div>
        )}
        {t.lang !== "en" && <div className="note"><Info size={20} aria-hidden />{t("common.draft_lang")}</div>}
      </main>
      <RecipientNav />
    </Screen>
  );
}
