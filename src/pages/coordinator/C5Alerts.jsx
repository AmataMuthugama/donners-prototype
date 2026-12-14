// C5 · Exceptions: ladder exhausted (E4), kitchen declined, handover not confirmed, safe-by close, donor notes,
// private recipient reports (codes only, never names).
import { Link, useNavigate } from "react-router-dom";
import { TriangleAlert, CircleCheck, ChefHat, Ban, Sparkles, Info, ShieldCheck, Eye, ArrowRight } from "lucide-react";
import { useDB, fmtTime, nowMin } from "../../core/store.js";
import { kitchenCollects, kitchenCollected, safeCancel, cancelAt, markReportSeen, dismissNote, noteKitchenDecline, DONOR_CANCEL_MESSAGE } from "../../core/ladder.js";
import { useToast } from "../../components/Shell.jsx";
import { CoordScreen, Empty, alertsOf, kitchenOf, atText } from "./common.jsx";

const SEV = { err: ["error", "Act now"], warn: ["warning", "Check"], info: ["info", "For the record"] };

function Actions({ s, a }) {
  const toast = useToast();
  const nav = useNavigate();
  const d = a.d;
  if (a.kind === "ladder_exhausted") {
    const k = kitchenOf(s, d.match?.kitchenId);
    const late = nowMin(s) >= cancelAt(d);
    return (
      <>
        <p className="small" style={{ margin: 0 }}>Safe cancel deadline: <strong>{fmtTime(cancelAt(d))}</strong> (safe-by − 30 min){late ? " · passed, cancel now" : ""}. If cancelled, the donor sees: "{DONOR_CANCEL_MESSAGE}"</p>
        <div className="actions">
          {k && !late && <button className="btn inline" onClick={() => { kitchenCollects(d.id); toast(`${k.short || k.name} will collect it itself (partner pickup).`); }}><ChefHat size={18} aria-hidden />{k.short || k.name} collects it (partner pickup)</button>}
          {!late && <Link className="btn secondary inline" to={`/coordinator/match/${d.id}`}><Sparkles size={18} aria-hidden />Try Rescue Match again</Link>}
          <button className="btn danger inline" onClick={() => { safeCancel(d.id, "Nobody could collect it in time (E4)"); toast("Cancelled safely. The donor was told not to hold the food."); }}><Ban size={18} aria-hidden />Cancel safely</button>
        </div>
      </>
    );
  }
  if (a.kind === "kitchen_declined") return <div className="actions"><button className="btn inline" onClick={() => { noteKitchenDecline(d.id); nav(`/coordinator/match/${d.id}`); }}><Sparkles size={18} aria-hidden />Re-match to another kitchen</button></div>;
  if (a.kind === "safe_by" && a.sev === "err") return <div className="actions"><button className="btn danger inline" onClick={() => { safeCancel(d.id, "Past its safe-by time before delivery"); toast("Cancelled safely. Nobody will serve this food."); }}><Ban size={18} aria-hidden />Cancel safely</button><Link className="btn secondary inline" to={`/coordinator/dispatch/${d.id}`}>Open ladder</Link></div>;
  if (a.kind === "safe_by" || a.kind === "handover") return <div className="actions"><Link className="btn secondary inline" to={`/coordinator/dispatch/${d.id}`}>Open the ladder<ArrowRight size={16} aria-hidden /></Link>{a.kind === "handover" && <Link className="btn secondary inline" to="/kitchen/receipt"><ChefHat size={16} aria-hidden />Kitchen receipt check (K5)</Link>}</div>;
  if (a.kind === "donor_note") return <div className="actions"><button className="btn secondary inline" onClick={() => dismissNote(d.id)}><CircleCheck size={16} aria-hidden />Called the donor · done</button></div>;
  if (a.kind === "report") return <div className="actions"><button className="btn secondary inline" onClick={() => { markReportSeen(a.index); toast("Marked as handled. Only the code is kept."); }}><CircleCheck size={16} aria-hidden />Handled with the kitchen</button></div>;
  return null;
}

export default function C5Alerts() {
  const s = useDB();
  const alerts = alertsOf(s);
  const partner = s.donations.filter((d) => d.match?.collector === "kitchen" && d.status === "accepted");
  const cancelled = s.donations.filter((d) => d.status === "cancelled_safe");
  const handledReports = (s.reports || []).filter((r) => r.handled);
  return (
    <CoordScreen title="Exceptions" sub="Things that need a person: nobody accepts, a kitchen says no, a handover is not confirmed, a private problem report.">
      {alerts.length === 0 && partner.length === 0 && <Empty icon={<ShieldCheck size={32} className="muted" aria-hidden />} text="No exceptions right now." />}
      {alerts.map((a) => {
        const [cls, label] = SEV[a.sev];
        return (
          <section key={a.key} className={"card alert-card " + a.sev} aria-label={a.title}>
            <div className="spread"><h2 style={{ margin: 0, fontSize: "var(--fs-title)" }}>{a.title}</h2>
              <span className={"pill " + cls}>{a.sev === "err" ? <TriangleAlert size={14} aria-hidden /> : a.sev === "warn" ? <Eye size={14} aria-hidden /> : <Info size={14} aria-hidden />}{label}</span></div>
            <p className="small" style={{ margin: 0 }}>{a.text}</p>
            <Actions s={s} a={a} />
          </section>
        );
      })}

      {partner.map((d) => (
        <article key={"pp-" + d.id} className="card alert-card info">
          <h2 style={{ margin: 0, fontSize: "var(--fs-title)" }}>{kitchenOf(s, d.match.kitchenId)?.name} is collecting {d.id} itself</h2>
          <p className="small" style={{ margin: 0 }}>Partner pickup agreed. When the kitchen has the food, mark it collected; the kitchen then does its receipt check as usual (no volunteer points).</p>
          <div className="actions"><button className="btn inline" onClick={() => kitchenCollected(d.id)}><CircleCheck size={18} aria-hidden />Kitchen has collected it</button></div>
        </article>
      ))}

      {(cancelled.length > 0 || handledReports.length > 0) && <>
        <h2 className="section-title">Closed tonight</h2>
        <div className="card">
          <ul className="audit" style={{ maxHeight: "none" }}>
            {cancelled.map((d) => <li key={d.id}><span className="when">{d.id}</span><span>Cancelled safely · {d.cancelReason}. Donor told: please don't hold this food.</span></li>)}
            {handledReports.map((r, i) => <li key={i}><span className="when">Code {r.code}</span><span>Report handled · "{r.reason}" · {atText(s, r)}</span></li>)}
          </ul>
        </div>
      </>}
      <div className="note privacy"><ShieldCheck size={18} aria-hidden /><span>Recipient reports show a pickup code only. DONNERS never stores recipient names, and reports are seen by the coordinator only.</span></div>
    </CoordScreen>
  );
}
