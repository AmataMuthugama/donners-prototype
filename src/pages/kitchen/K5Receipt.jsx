// K5 · Receipt check: accept or reject each item with a reason. Rejected food never reaches recipients (E5).
import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Check, X, Minus, Plus, Info, Users, CircleAlert } from "lucide-react";
import { Screen, TopBar, Hero, Steps, Sheet, useToast } from "../../components/Shell.jsx";
import { DB, useDB } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { activeFor, confirmReceipt, volunteerById, acceptedVolunteer, missionProgress } from "../../core/flow.js";
import { KITCHEN_ID, KitchenNav, itemName, itemUnit } from "./common.jsx";

const REASONS = ["k5.r_packaging", "k5.r_temp", "k5.r_late", "k5.r_quality", "k5.r_count", "k5.r_other"];
// Tester K-01 (12 Dec): "can there be a customised reason?" -> "Other" with a typed reason

function Stepper({ label, icon, value, onMinus, onPlus, minusOff, plusOff, id }) {
  return (
    <div className="stepper" role="group" aria-labelledby={id}>
      <span className="label" id={id}>{icon}{label}</span>
      <button type="button" onClick={onMinus} disabled={minusOff} aria-label={`${label} −1`}><Minus size={20} aria-hidden /></button>
      <output aria-live="polite">{value}</output>
      <button type="button" onClick={onPlus} disabled={plusOff} aria-label={`${label} +1`}><Plus size={20} aria-hidden /></button>
    </div>
  );
}

export default function K5Receipt() {
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const toast = useToast();
  const d = activeFor(s, KITCHEN_ID);
  const [rows, setRows] = useState(() => (d ? d.items.map((it) => ({ itemId: it.id, accepted: it.qty, rejected: 0, reason: "" })) : []));
  const [confirming, setConfirming] = useState(false);
  const [tried, setTried] = useState(false);
  if (!d) return <Navigate to="/kitchen" replace />;
  if (d.status === "delivered") return <Navigate to="/kitchen/share" replace />;

  const v = volunteerById(s, acceptedVolunteer(d));
  const setRejected = (i, n) => setRows((r) => r.map((x, j) => {
    if (j !== i) return x;
    const qty = d.items[i].qty;
    const rej = Math.max(0, Math.min(qty, n));
    return { ...x, rejected: rej, accepted: qty - rej, reason: rej ? x.reason : "" };
  }));
  const totals = rows.reduce((a, r) => ({ a: a.a + r.accepted, r: a.r + r.rejected }), { a: 0, r: 0 });
  const noReason = (r) => r.rejected > 0 && (!r.reason || (r.reason === "k5.r_other" && !(r.other || "").trim()));
  const reasonText = (r) => (r.reason === "k5.r_other" ? (r.other || "").trim() : r.reason ? t(r.reason) : "");
  const missing = rows.some(noReason);

  const open = () => { setTried(true); if (!missing) setConfirming(true); };
  const confirm = () => {
    const res = confirmReceipt(d.id, rows.map(({ other, ...r }) => ({ ...r, reason: reasonText({ ...r, other }) })));
    const m = missionProgress(DB.get()); // read the state just saved
    // Practice run 12 Dec: offline, the toast claimed points were given. Say it waits for the connection.
    toast(DB.get().offline ? t("k5.saved_offline", { name: v ? v.name : "" })
      : res.points
      ? t("k5.saved_toast", { name: v ? v.name : "", n: m ? m.progress : "", target: m ? m.target : "" })
      : t("k5.saved_pending", { name: v ? v.name : "" }));
    nav("/kitchen/share");
  };

  return (
    <Screen>
      <TopBar role={t("k.role")} back="/kitchen/handover" />
      <Hero title={t("k5.title")} sub={t("k5.summary", { a: totals.a, r: totals.r })}><Steps current={3} /></Hero>

      <main className="content tight" id="main">
        {d.items.map((it, i) => {
          const r = rows[i];
          const err = tried && noReason(r);
          return (
            <section className="card" key={it.id} aria-label={itemName(t, it)}>
              <h2>{itemName(t, it)} · {t("k5.sent", { n: it.qty })}</h2>
              <Stepper id={`acc-${i}`} label={t("k5.accepted")} icon={<Check size={20} color="var(--color-brand-text)" aria-hidden />}
                value={r.accepted} onMinus={() => setRejected(i, r.rejected + 1)} onPlus={() => setRejected(i, r.rejected - 1)}
                minusOff={r.accepted === 0} plusOff={r.rejected === 0} />
              <Stepper id={`rej-${i}`} label={t("k5.rejected")} icon={<X size={20} color="var(--color-error)" aria-hidden />}
                value={r.rejected} onMinus={() => setRejected(i, r.rejected - 1)} onPlus={() => setRejected(i, r.rejected + 1)}
                minusOff={r.rejected === 0} plusOff={r.accepted === 0} />
              {r.rejected > 0 && (
                <div className="field">
                  <label htmlFor={`reason-${i}`}>{t("k5.reason")}</label>
                  <select id={`reason-${i}`} className="select" value={r.reason} aria-invalid={err} aria-describedby={err ? `err-${i}` : undefined}
                    onChange={(e) => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, reason: e.target.value } : x)))}>
                    <option value="">{t("k5.reason_pick")}</option>
                    {REASONS.map((k) => <option key={k} value={k}>{t(k)}</option>)}
                  </select>
                  {r.reason === "k5.r_other" && (
                    <>
                      <label htmlFor={`other-${i}`} className="small">{t("k5.other_label")}</label>
                      <textarea id={`other-${i}`} className="input" rows={2} value={r.other || ""} aria-invalid={err}
                        onChange={(e) => setRows((rs) => rs.map((x, j) => (j === i ? { ...x, other: e.target.value } : x)))} />
                    </>
                  )}
                  {err && <span className="error" id={`err-${i}`}><CircleAlert size={16} aria-hidden />{t("k5.need_reason")}</span>}
                </div>
              )}
            </section>
          );
        })}
        <div className="note"><Info size={20} aria-hidden />{t("k5.note")}</div>
        <button className="btn" onClick={open}><Check size={20} aria-hidden />{t("k5.confirm")}</button>
      </main>
      <KitchenNav />

      {confirming && (
        <Sheet title={t("k5.confirm_q")} sub={t("k5.confirm_note")} onClose={() => setConfirming(false)}>
          <dl className="card" style={{ boxShadow: "none", background: "var(--color-page)" }}>
            <div className="kv"><dt>{t("k5.accepted")}</dt><dd>{totals.a} ({d.items.map((it, i) => `${rows[i].accepted} ${it.category === "cooked" ? itemName(t, it).toLowerCase() : itemUnit(t, it)}`).join(", ")})</dd></div>
            <div className="kv"><dt>{t("k5.rejected")}</dt><dd>{rows.filter((r) => r.rejected).map((r, i) => `${r.rejected} ${itemUnit(t, d.items[rows.indexOf(r)])} · ${reasonText(r)}`).join(", ") || 0}</dd></div>
          </dl>
          {v && <span className="pill info"><Users size={16} aria-hidden />{t("k5.points_note", { name: v.name })}</span>}
          <button className="btn" onClick={confirm}><Check size={20} aria-hidden />{t("k5.yes")}</button>
          <button className="btn secondary" onClick={() => setConfirming(false)}>{t("k5.edit")}</button>
        </Sheet>
      )}
    </Screen>
  );
}
