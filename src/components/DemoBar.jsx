// Demo controls for testing and the video. Clearly labelled; not part of the product.
import { DB, useDB, nowMin, fmtTime } from "../core/store.js";
import { DEMO } from "../core/flow.js";
import { useT } from "../core/prefs.js";
import { useToast } from "./Shell.jsx";

export default function DemoBar() {
  const s = useDB();
  const t = useT();
  const toast = useToast();
  const run = (fn, key) => { fn(); toast(t(key)); };
  const fresh = (fn, key) => { DB.reset(); run(fn, key); };
  return (
    <section className="demo-bar" aria-label={t("demo.title")}>
      <h2>{t("demo.title")} · {t("demo.clock", { time: fmtTime(nowMin(s)) })}</h2>
      <div className="grid">
        <button className="btn secondary" onClick={() => run(DEMO.kitchenOffer, "demo.offer_done")}>1 · {t("demo.offer")}</button>
        <button className="btn secondary" onClick={() => run(DEMO.pickedUp, "demo.picked_done")}>2 · {t("demo.picked")}</button>
        <button className="btn secondary" onClick={() => run(DEMO.volunteerCode, "demo.code_done")}>3 · {t("demo.code")}</button>
        <button className="btn secondary" onClick={() => run(DEMO.skip10, "demo.skip_done")}>{t("demo.skip")}</button>
      </div>
      <h2>{t("demo.setups")}</h2>
      <div className="grid">
        <button className="btn secondary" onClick={() => fresh(() => {}, "demo.t1_done")}>T1/S1 · {t("demo.t1")}</button>
        <button className="btn secondary" onClick={() => fresh(DEMO.readyForRecipients, "demo.t6_done")}>T6 · {t("demo.t6")}</button>
        <button className="btn secondary" onClick={() => fresh(DEMO.kitchenOffer, "demo.t4a_done")}>T4a · {t("demo.t4a")}</button>
        <button className="btn secondary" onClick={() => fresh(DEMO.readyForReceipt, "demo.t4b_done")}>T4b · {t("demo.t4b")}</button>
        <button className="btn secondary" onClick={() => fresh(DEMO.readyForRecipients, "demo.t5_done")}>T5 · {t("demo.t5")}</button>
      </div>
      <label className="switch">
        <input type="checkbox" checked={!!s.offline} onChange={(e) => DB.setOffline(e.target.checked)} />
        {t("demo.offline")}
      </label>
    </section>
  );
}
