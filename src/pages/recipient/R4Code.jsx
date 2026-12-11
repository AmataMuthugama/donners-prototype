// R4 · Private pickup code + place/time. "No need to give your name."
import { Link, useNavigate } from "react-router-dom";
import { MapPin, Info } from "lucide-react";
import { Screen, TopBar, ReadAloud } from "../../components/Shell.jsx";
import { useDB, fmtRange } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { myReservation, kitchenById, markCollected } from "../../core/flow.js";
import { foodCount } from "./R2Food.jsx";

export default function R4Code() {
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const r = myReservation(s);
  const share = r && s.shares.find((x) => x.id === r.shareId);
  const it = share && share.items.find((x) => x.itemId === r.itemId);
  const k = r && kitchenById(s, r.kitchenId);

  if (!r || !share) {
    return (
      <Screen>
        <TopBar role={t("r.role")} back="/recipient" />
        <main className="content" id="main">
          <div className="card"><p style={{ margin: 0 }}>{t("r4.none")}</p></div>
          <Link className="btn" to="/recipient">{t("r2.title")}</Link>
        </main>
      </Screen>
    );
  }
  const time = `${t("k1.tonight").replace(/^./, (c) => c.toUpperCase())} ${fmtRange(share.from, share.to)}`;
  const food = foodCount(t, it, r.reserved);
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
        <button className="btn" onClick={() => { markCollected(r.code); nav("/recipient/done"); }}>{t("r4.collected")}</button>
        {t.lang !== "en" && <div className="note"><Info size={20} aria-hidden />{t("common.draft_lang")}</div>}
      </main>
    </Screen>
  );
}
