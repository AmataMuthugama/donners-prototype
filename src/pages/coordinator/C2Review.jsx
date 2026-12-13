// C2 · Listing review: rule result per item; Mark eligible / Request info / Not eligible; audit trail.
import { useState } from "react";
import { useParams, useNavigate, Link, Navigate } from "react-router-dom";
import { CircleCheck, CircleHelp, CircleX, ShieldAlert, History, Thermometer, ArrowRight } from "lucide-react";
import { useDB, toMin, fmtTime } from "../../core/store.js";
import { markEligible, requestInfo, notEligible } from "../../core/ladder.js";
import { useToast } from "../../components/Shell.jsx";
import { CoordScreen, SafeBy, ResultPill, StatusPill, donorOf, resultOf, ruleText, atText } from "./common.jsx";

const t = (hhmm) => (hhmm ? fmtTime(toMin(hhmm)) : "—");
const HOLD = { hot: "Kept hot", chilled: "Kept chilled", room: "Room temperature", other: "Other" };
const FIELDS = ["Prepared at", "Temperature (measured)", "Kept this way since", "Allergens", "Packaging", "Quantity"];
const BLOCK_REASONS = ["Temperature not safe for a cooked meal", "Kept too long at room temperature", "Packaging damaged", "Home-cooked food (not in the pilot)", "Served to or returned by customers", "Other"];

export default function C2Review() {
  const { id } = useParams();
  const s = useDB();
  const nav = useNavigate();
  const toast = useToast();
  const [mode, setMode] = useState(null);
  const [itemId, setItemId] = useState("");
  const [field, setField] = useState(FIELDS[0]);
  const [note, setNote] = useState("");
  const [reason, setReason] = useState(BLOCK_REASONS[0]);
  const [other, setOther] = useState("");
  const d = s.donations.find((x) => x.id === id);
  if (!d) return <Navigate to="/coordinator" replace />;
  const dn = donorOf(s, d);
  const open = d.status === "submitted";
  const results = d.ruleResults || [];
  const resFor = (it) => results.find((r) => r.itemId === it.id) || {};

  const eligible = () => { markEligible(d.id); toast(`${d.id} is eligible. Rescue Match is ready.`); nav(`/coordinator/match/${d.id}`); };
  const ask = (e) => {
    e.preventDefault();
    const it = d.items.find((x) => x.id === (itemId || d.items[0].id));
    requestInfo(d.id, it.id, field, note || `Please add: ${field.toLowerCase()} for ${it.name.toLowerCase()}`);
    toast(`Donor asked for "${field}". The listing waits for them (E2).`); nav("/coordinator");
  };
  const block = (e) => {
    e.preventDefault();
    notEligible(d.id, reason === "Other" ? other : reason);
    toast(`${d.id} marked not eligible. The donor sees the reason and what to do instead.`); nav("/coordinator");
  };

  return (
    <CoordScreen title={`Review ${d.id}`} sub={`${dn?.business} · ${dn?.name} · ${d.pickup?.area || dn?.area}`}
      hero={<div className="row wrap"><StatusPill d={d} />{d.safeBy && <SafeBy s={s} d={d} />}</div>}>
      <div className="cols">
        <div>
          <section className="card" aria-labelledby="h-items">
            <h2 id="h-items" className="section-title">Food check, item by item</h2>
            {d.items.map((it) => {
              const r = resFor(it);
              return (
                <article className="item-card" key={it.id}>
                  <div className="spread">
                    <h3 style={{ margin: 0 }}>{it.qty} {it.unit} · {it.name}</h3>
                    <ResultPill result={resultOf(r)} />
                  </div>
                  <p className="small" style={{ margin: 0 }}>{ruleText(r) || "No rule result stored"}</p>
                  <dl className="facts">
                    <div><dt>Category</dt><dd>{it.category}</dd></div>
                    <div><dt>Prepared at</dt><dd>{t(it.preparedAt)}</dd></div>
                    <div><dt>Holding</dt><dd>{HOLD[it.holding] || it.holding || "—"}</dd></div>
                    <div><dt>Temperature</dt><dd>{it.tempC != null ? <span className="row" style={{ gap: 4 }}><Thermometer size={14} aria-hidden />{it.tempC} °C {it.tempMeasured ? "(measured)" : "(not measured)"}</span> : "—"}</dd></div>
                    <div><dt>Kept this way since</dt><dd>{t(it.holdingSince)}</dd></div>
                    <div><dt>Packaging</dt><dd>{it.packaging || "—"}</dd></div>
                    <div><dt>Allergens (as declared)</dt><dd>{it.allergens?.length ? it.allergens.join(", ") : "None declared"}</dd></div>
                  </dl>
                  {r.decision && <span className="small muted">Coordinator decision: {r.decision}{r.note ? ` · ${r.note}` : ""}</span>}
                </article>
              );
            })}
            <div className="note warning"><ShieldAlert size={18} aria-hidden /><span><strong>Starting rule, to be reviewed by a food-safety expert.</strong> Cooked meals: hot ≥ 60 °C or chilled ≤ 5 °C with a measured temperature, delivered within 2 hours of leaving hot or cold holding. AI never decides that food is safe.</span></div>
          </section>

          <section className="card" aria-labelledby="h-audit">
            <h2 id="h-audit" className="section-title row"><History size={18} aria-hidden />Audit trail</h2>
            <ol className="audit" tabIndex={0} aria-label="Audit trail">
              {(d.log || []).map((l, i) => <li key={i}><span className="when">{atText(s, l)}</span><span><strong>{l.who}</strong> · {l.what}</span></li>)}
            </ol>
          </section>
        </div>

        <div>
          <section className="card highlight" aria-labelledby="h-dec">
            <h2 id="h-dec" className="section-title">Your decision</h2>
            {!open && <p className="small" style={{ margin: 0 }}>This listing is not waiting for a check ({d.status}).{d.blockReason ? ` Reason: ${d.blockReason}.` : ""}{d.infoRequest ? ` Asked: ${d.infoRequest.note}.` : ""}</p>}
            {open && <>
              <p className="small muted" style={{ margin: 0 }}>Pickup {t(d.pickup?.from)} – {t(d.pickup?.to)}. The exact address goes to the volunteer only after they accept.</p>
              <button className="btn" onClick={eligible}><CircleCheck size={20} aria-hidden />Mark eligible</button>
              <button className="btn secondary" onClick={() => setMode(mode === "info" ? null : "info")} aria-expanded={mode === "info"}><CircleHelp size={20} aria-hidden />Request info</button>
              {mode === "info" && (
                <form onSubmit={ask} style={{ display: "grid", gap: 10 }}>
                  <div className="field"><label htmlFor="it">Item</label>
                    <select id="it" className="select" value={itemId} onChange={(e) => setItemId(e.target.value)}>{d.items.map((it) => <option key={it.id} value={it.id}>{it.name}</option>)}</select></div>
                  <div className="field"><label htmlFor="fd">What is missing</label>
                    <select id="fd" className="select" value={field} onChange={(e) => setField(e.target.value)}>{FIELDS.map((f) => <option key={f}>{f}</option>)}</select></div>
                  <div className="field"><label htmlFor="nt">Message to the donor (optional)</label>
                    <textarea id="nt" className="input" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Please measure the temperature again and type it in." /></div>
                  <button className="btn secondary" type="submit">Send to donor</button>
                </form>
              )}
              <button className="btn danger" onClick={() => setMode(mode === "block" ? null : "block")} aria-expanded={mode === "block"}><CircleX size={20} aria-hidden />Not eligible</button>
              {mode === "block" && (
                <form onSubmit={block} style={{ display: "grid", gap: 10 }}>
                  <fieldset className="radio-list"><legend className="small">Reason (the donor sees it, with what to do instead)</legend>
                    {BLOCK_REASONS.map((r) => <label className="radio" key={r}><input type="radio" name="br" checked={reason === r} onChange={() => setReason(r)} />{r}</label>)}
                  </fieldset>
                  {reason === "Other" && <div className="field"><label htmlFor="ot">Reason</label><input id="ot" className="input" value={other} onChange={(e) => setOther(e.target.value)} required /></div>}
                  <button className="btn danger" type="submit">Confirm: not eligible</button>
                </form>
              )}
            </>}
            {d.status === "eligible" && <Link className="btn" to={`/coordinator/match/${d.id}`}>Open Rescue Match<ArrowRight size={18} aria-hidden /></Link>}
          </section>
          <div className="note"><ShieldAlert size={18} aria-hidden /><span>Why a human check: every cooked meal, and any amount more than 3× the donor's usual ({dn?.usualQty ?? "?"}). Rules block unsafe food on their own; people check only the borderline cases.</span></div>
        </div>
      </div>
    </CoordScreen>
  );
}
