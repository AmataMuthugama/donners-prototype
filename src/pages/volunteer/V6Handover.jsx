// V6 · Handover: enter the kitchen's code. Points only after the kitchen also confirms (receipt check, K5).
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CircleAlert, CircleCheck, Award, Clock, ArrowRight } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { kitchenById, receiptTotals, HOPE } from "../../core/flow.js";
import { confirmHandover, pointsRule } from "./logic.js";
import { useMe, VolunteerNav } from "./common.jsx";
import { useT } from "../../core/prefs.js";
import { itemName } from "../kitchen/common.jsx";

export default function V6Handover() {
  const s = useDB();
  const t = useT();
  const me = useMe();
  const { id } = useParams();
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  const d = s.donations.find((x) => x.id === id);
  const mine = d && d.match.volunteerId === me.id && ["picked_up", "delivered"].includes(d.status);

  if (!mine) return (
    <Screen>
      <TopBar role={t("v.role")} back="/volunteer" />
      <Hero title={t("v6.title")} />
      <main className="content" id="main">
        <div className="note">{t("v6.finish_first")}</div>
        <Link className="btn secondary" to="/volunteer">{t("v.back")}</Link>
      </main>
    </Screen>
  );

  const k = kitchenById(s, d.match.kitchenId);
  const volDone = !!d.handover?.volunteerAt;
  const kitDone = d.status === "delivered";
  const kitAccepted = d.match.kitchenReply === "accepted";
  const submit = (e) => {
    e.preventDefault();
    const res = confirmHandover(id, me.id, code);
    setWrong(res === "wrong");
    if (res === "wrong") document.getElementById("code")?.focus();
  };
  const rule = <div className="note privacy"><Award size={18} aria-hidden />{pointsRule()}</div>;

  return (
    <Screen>
      <TopBar role={t("v.role")} back="/volunteer" />
      <Hero title={t("v6.at", { kitchen: k?.short || k?.name })}
        sub={kitDone ? t("v6.confirmed") : volDone ? (kitAccepted ? t("v6.wait_receipt") : t("v6.wait_accept")) : t("v6.ask")} />
      <main className="content" id="main">
        {!volDone && (
          <form className="field" onSubmit={submit} noValidate>
            <label htmlFor="code">{t("v6.code")}</label>
            <input id="code" className="input" inputMode="numeric" autoComplete="one-time-code" maxLength={4} value={code}
              style={{ fontSize: 24, letterSpacing: 8, textAlign: "center", fontWeight: 700, borderColor: wrong ? "var(--color-error)" : undefined }}
              aria-invalid={wrong} aria-describedby="code-help" onChange={(e) => { setCode(e.target.value.replace(/\D/g, "").slice(0, 4)); setWrong(false); }} />
            {wrong
              ? <span className="error" id="code-help" role="alert"><CircleAlert size={16} aria-hidden /> {t("v6.wrong")}</span>
              : <span className="muted small" id="code-help">{t("v6.shown")}</span>}
            <button className="btn" type="submit" disabled={code.length !== 4}>{t("v6.confirm")}</button>
          </form>
        )}

        {volDone && !kitDone && <>
          <span className="pill info"><Clock size={14} aria-hidden /> {t("v6.your_done")}</span>
          <ol className="timeline" aria-label={t("v6.kitchen_does")}>
            <li className={kitAccepted ? "" : "now"}>
              <span className="dot">{kitAccepted ? <CircleCheck size={18} aria-hidden /> : <Clock size={18} aria-hidden />}</span>
              {t("v6.k_accepts", { kitchen: k?.short || k?.name })}<span className="when" style={{ whiteSpace: "nowrap" }}>{kitAccepted ? t("v6.done") : t("v6.waiting")}</span>
            </li>
            <li className={kitAccepted ? "now" : "next"}>
              <span className="dot"><Clock size={18} aria-hidden /></span>
              {t("v6.counts")}<span className="when" style={{ whiteSpace: "nowrap" }}>{kitAccepted ? t("v6.waiting") : t("v6.next")}</span>
            </li>
          </ol>
          <p className="muted small" style={{ margin: 0 }}>{t("v6.auto")}</p>
          {k?.id === HOPE
            ? <Link className="btn secondary" to={kitAccepted ? "/kitchen/receipt" : `/kitchen/offer/${d.id}`}>
                {kitAccepted ? t("v6.open_receipt") : t("v6.open_offer")} <ArrowRight size={18} aria-hidden />
              </Link>
            : <p className="muted small" style={{ margin: 0 }}>{t("v6.only_hope", { kitchen: k?.name })}</p>}
        </>}

        {kitDone && <Receipt s={s} d={d} me={me} />}
        {!kitDone && rule}
        {kitDone && <Link className="btn" to="/volunteer/profile">{t("v6.done")}</Link>}
      </main>
      <VolunteerNav />
    </Screen>
  );
}

function Receipt({ d }) {
  const t = useT();
  const byItem = Object.fromEntries(d.items.map((i) => [i.id, i]));
  const rej = (d.receipt || []).filter((r) => r.rejected);
  const { accepted } = receiptTotals(d);
  return <>
    <span className="pill success"><CircleCheck size={14} aria-hidden /> {t("v6.confirmed")}</span>
    <section className="card" aria-label={t("v6.receipt_aria")}>
      <h2>{t("v6.checked")}</h2>
      <dl className="kv">
        {(d.receipt || []).map((r) => [<dt key={r.itemId + "t"}>{byItem[r.itemId] ? itemName(t, byItem[r.itemId]) : ""}</dt>, <dd key={r.itemId}>{t("v6.n_of", { a: r.accepted, n: r.accepted + r.rejected })}</dd>])}
      </dl>
      {rej.map((r) => <p key={r.itemId} className="row small" style={{ margin: 0, color: "var(--color-error)" }}><CircleAlert size={14} aria-hidden />
        {t("v6.rejected", { n: r.rejected, food: byItem[r.itemId] ? itemName(t, byItem[r.itemId]).toLowerCase() : "", reason: (r.reason || "").toLowerCase() })}</p>)}
    </section>
    <div className="card tinted">
      <span className="row"><Award size={24} color="var(--color-brand-text)" aria-hidden /><strong style={{ fontSize: "var(--fs-title)" }}>{d.pointsAwarded ? t("v6.plus10") : t("v6.nopoints")}</strong></span>
      <span className="small">{d.pointsAwarded ? t("v6.because", { n: accepted }) : t("v6.cap")}</span>
    </div>
  </>;
}
