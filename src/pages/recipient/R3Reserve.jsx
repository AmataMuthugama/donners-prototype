// R3 · Reserve privately (count), or ask the kitchen to reserve for me. No name asked.
import { useState } from "react";
import { useNavigate, useSearchParams, Navigate } from "react-router-dom";
import { Package, Minus, Plus, Check, Lock } from "lucide-react";
import { Screen, TopBar, Hero, ReadAloud, useToast } from "../../components/Shell.jsx";
import { useDB, fmtRange } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { activeShare, kitchenById, itemLeft, reserve } from "../../core/flow.js";
import { foodName } from "./R2Food.jsx";
import { NeedsWarning } from "./needs.jsx";

export default function R3Reserve() {
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const toast = useToast();
  const [params] = useSearchParams();
  const [n, setN] = useState(2);
  const share = activeShare(s);
  if (!share) return <Navigate to="/recipient" replace />;
  const k = kitchenById(s, share.kitchenId);
  const it = share.items.find((x) => x.itemId === params.get("item")) || share.items.find((x) => x.food === "rice") || share.items[0];
  const max = Math.max(0, Math.min(share.perHousehold || 3, itemLeft(it)));
  const count = Math.min(n, max);
  const time = `${t("k1.tonight")} ${fmtRange(share.from, share.to)}`;

  const doReserve = (via) => {
    if (count < 1) return;
    const code = reserve(share.id, it.itemId, count, via, t.lang);
    if (!code) return;
    if (via === "kitchen") toast(t("r3.asked_toast", { n: count, code }));
    nav("/recipient/code");
  };

  return (
    <Screen>
      <TopBar role={t("r.role")} back="/recipient" />
      <Hero title={t("r3.title")} sub={`${foodName(t, it)} · ${time}`}>
        <ReadAloud text={`${t("r3.title")}. ${foodName(t, it)}, ${time}. ${t("r3.how_many")} ${t("r3.privacy")}`} />
      </Hero>
      <main className="content" id="main">
        <section className="card">
          <NeedsWarning it={it} />
          <h2 id="howmany">{t("r3.how_many")}</h2>
          <div className="stepper" role="group" aria-labelledby="howmany">
            <span className="label"><Package size={20} color="var(--color-brand-text)" aria-hidden />{t("r3.packets")}</span>
            <button type="button" onClick={() => setN(Math.max(1, count - 1))} disabled={count <= 1} aria-label={`${t("r3.packets")} −1`}><Minus size={20} aria-hidden /></button>
            <output aria-live="polite">{count}</output>
            <button type="button" onClick={() => setN(Math.min(max, count + 1))} disabled={count >= max} aria-label={`${t("r3.packets")} +1`}><Plus size={20} aria-hidden /></button>
          </div>
        </section>
        <button className="btn" onClick={() => doReserve("web")} disabled={count < 1}><Check size={20} aria-hidden />{t("r3.reserve_n", { n: count })}</button>

        <section className="card">
          <h2>{t("r3.help_q")}</h2>
          <p className="muted small" style={{ margin: 0 }}>{t("r3.help", { kitchen: k.name })}</p>
          <button className="btn secondary" onClick={() => doReserve("kitchen")} disabled={count < 1}>{t("r3.ask_kitchen")}</button>
        </section>

        <div className="note privacy"><Lock size={20} aria-hidden />{t("r3.privacy")}</div>
      </main>
    </Screen>
  );
}
