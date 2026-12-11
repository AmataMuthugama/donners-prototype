// R3 · Reserve privately. No name asked.
// Tester R-01 (11 Dec): "it doesn't let me choose rice or bread, and I can't tell which one the count is for".
// Now every food has its own counter, and one code covers everything the family picks.
import { useState } from "react";
import { useNavigate, useSearchParams, Navigate } from "react-router-dom";
import { Minus, Plus, Check, Lock } from "lucide-react";
import { Screen, TopBar, Hero, ReadAloud } from "../../components/Shell.jsx";
import { useDB, fmtRange } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { activeShare, itemLeft, reserveMany } from "../../core/flow.js";
import { foodName } from "./R2Food.jsx";
import { RecipientNav } from "./common.jsx";
import { NeedsWarning } from "./needs.jsx";

export default function R3Reserve() {
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const [params] = useSearchParams();
  const share = activeShare(s);
  const first = params.get("item") || (share && (share.items.find((x) => x.food === "rice") || share.items[0])?.itemId);
  const [want, setWant] = useState(() => ({ [first]: 1 }));
  if (!share) return <Navigate to="/recipient/food" replace />;

  const per = share.perHousehold || 3;
  const items = share.items.filter((it) => itemLeft(it) > 0);
  const maxFor = (it) => Math.max(0, Math.min(per, itemLeft(it)));
  const n = (it) => Math.min(want[it.itemId] || 0, maxFor(it));
  const set = (it, v) => setWant({ ...want, [it.itemId]: Math.max(0, Math.min(maxFor(it), v)) });
  const total = items.reduce((a, it) => a + n(it), 0);
  const time = `${t("k1.tonight")} ${fmtRange(share.from, share.to)}`;

  const doReserve = () => {
    const code = reserveMany(share.id, items.map((it) => ({ itemId: it.itemId, n: n(it) })), "web", t.lang);
    if (code) nav("/recipient/code");
  };

  return (
    <Screen>
      <TopBar role={t("r.role")} back="/recipient/food" />
      <Hero title={t("r3.title")} sub={time}>
        <ReadAloud text={`${t("r3.title")}. ${time}. ${t("r3.choose")} ${t("r3.limit", { n: per })} ${t("r3.privacy")}`} />
      </Hero>
      <main className="content" id="main">
        <div>
          <h2 style={{ margin: 0 }}>{t("r3.choose")}</h2>
          <p className="muted small" style={{ margin: "4px 0 0" }}>{t("r3.limit", { n: per })}</p>
        </div>
        {items.map((it) => {
          const id = "food-" + it.itemId;
          return (
            <section className={"card" + (n(it) > 0 ? " highlight" : "")} key={it.itemId} aria-labelledby={id}>
              <div className="row" style={{ justifyContent: "space-between", alignItems: "baseline", gap: 8 }}>
                <h3 id={id} style={{ margin: 0 }}>{foodName(t, it)}</h3>
                <span className="muted small">{t("r2.left", { n: itemLeft(it) })}</span>
              </div>
              <NeedsWarning it={it} />
              <div className="stepper" role="group" aria-labelledby={id}>
                <span className="label">{t("r3.packets")}</span>
                <button type="button" onClick={() => set(it, n(it) - 1)} disabled={n(it) <= 0} aria-label={`${foodName(t, it)} −1`}><Minus size={20} aria-hidden /></button>
                <output aria-live="polite" aria-label={`${foodName(t, it)}: ${n(it)}`}>{n(it)}</output>
                <button type="button" onClick={() => set(it, n(it) + 1)} disabled={n(it) >= maxFor(it)} aria-label={`${foodName(t, it)} +1`}><Plus size={20} aria-hidden /></button>
              </div>
            </section>
          );
        })}
        <button className="btn" onClick={doReserve} disabled={total < 1}>
          <Check size={20} aria-hidden />{total < 1 ? t("r3.pick_one") : total === 1 ? t("r3.reserve_1") : t("r3.reserve_n", { n: total })}
        </button>
        <div className="note privacy"><Lock size={20} aria-hidden />{t("r3.privacy")}</div>
      </main>
      <RecipientNav />
    </Screen>
  );
}
