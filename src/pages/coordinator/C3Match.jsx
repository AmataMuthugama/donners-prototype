// C3 · Rescue Match: hard-filter summary, recommended plan with score bars + one-sentence reason,
// 2 alternatives, weights panel, Approve / Adjust. "Simulated AI: rules + sample data". No accuracy percentages.
import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { Check, X, Sparkles, SlidersHorizontal, RotateCcw, Send, Bike, Car, Footprints, Bus, ChefHat, ArrowRight, TriangleAlert, Inbox, Info } from "lucide-react";
import { useDB, fmtTime } from "../../core/store.js";
import { rescueMatch, backupsFor, planFor, FACTORS, DEFAULT_WEIGHTS, getWeights } from "../../core/match.js";
import { approvePlan, matchOptions, setWeights, cancelAt } from "../../core/ladder.js";
import { useToast } from "../../components/Shell.jsx";
import { CoordScreen, SafeBy, SimLabel, StatusPill, Empty, donorOf, itemsText, volOf } from "./common.jsx";

const VEH = { bike: Bike, car: Car, walk: Footprints, bus: Bus };

function Scores({ plan, weights, compact }) {
  return (
    <div className={"scores" + (compact ? " compact" : "")}>
      {FACTORS.map((f) => {
        const sumW = Object.values(weights).reduce((a, b) => a + b, 0) || 1;
        const max = Math.round((weights[f.key] / sumW) * 100);
        const pts = plan.points[f.key];
        return (
          <div className="score-row" key={f.key} title={f.help}>
            <span>{f.name}</span>
            <span className="bar" role="meter" aria-label={f.name} aria-valuemin={0} aria-valuemax={max} aria-valuenow={pts}><i style={{ width: max ? `${(pts / max) * 100}%` : 0 }} /></span>
            <span className="pts">{pts}<small> / {max}</small></span>
          </div>
        );
      })}
    </div>
  );
}

function Who({ plan }) {
  const V = VEH[plan.v.vehicle] || Bike;
  return (
    <dl className="facts">
      <div><dt>Kitchen</dt><dd><ChefHat size={16} aria-hidden />{plan.k.name}</dd></div>
      <div><dt>Volunteer</dt><dd><V size={16} aria-hidden />{plan.v.name} · {plan.v.vehicle}{plan.lead ? " · crew lead" : ""}</dd></div>
      <div><dt>Pickup at</dt><dd>{fmtTime(plan.timing.pickupAt)}</dd></div>
      <div><dt>At the kitchen</dt><dd>{fmtTime(plan.timing.arrive)} ({plan.timing.margin} min before safe-by)</dd></div>
    </dl>
  );
}

// Group volunteer reasons into a few plain lines (names listed under each)
function groupOf(w) {
  if (/Can carry/.test(w)) return "Can't carry the load";
  if (/insulated bag/.test(w)) return "No insulated bag for hot food";
  if (/pickup at .* after it closes/.test(w)) return "Can't reach the pickup before it closes";
  if (/safe-by/.test(w)) return "Can't reach the kitchen 15 min before safe-by";
  if (/free/i.test(w)) return "Not free long enough";
  if (/Already offered/.test(w)) return "Already offered (said no or no reply)";
  return w;
}

function FilterSummary({ res }) {
  const kOk = res.kitchens.filter((x) => x.ok), vOk = res.volunteers.filter((x) => x.ok);
  const vNo = {};
  res.volunteers.filter((x) => !x.ok).forEach((x) => { const g = groupOf(x.why[0]); (vNo[g] = vNo[g] || []).push(x.v.name); });
  return (
    <section className="card" aria-labelledby="h-filters">
      <h2 id="h-filters" className="section-title">1 · Hard filters (rules, not scores)</h2>
      <div className="cols-2">
        <div>
          <strong className="small">Kitchens: {kOk.length} of {res.kitchens.length} can take it</strong>
          <ul className="filter-list" style={{ marginTop: 6 }}>
            {res.kitchens.map((x) => (
              <li key={x.k.id} className={x.ok ? "ok" : "no"}>{x.ok ? <Check size={16} aria-hidden /> : <X size={16} aria-hidden />}
                <span><strong>{x.k.name}</strong>{x.ok ? ` · open, has the storage, needs ${Math.max(0, x.k.needToday - (x.k.receivedToday || 0))}` : ` · ${x.why.join("; ")}`}</span></li>
            ))}
          </ul>
        </div>
        <div>
          <strong className="small">Volunteers: {vOk.length} of {res.volunteers.length} can do it in time</strong>
          <ul className="filter-list" style={{ marginTop: 6 }}>
            <li className="ok"><Check size={16} aria-hidden /><span>{vOk.map((x) => x.v.name).join(", ") || "None"}</span></li>
            {Object.entries(vNo).map(([why, names]) => <li key={why} className="no"><X size={16} aria-hidden /><span><strong>{names.length}</strong> · {why.trim()}: {names.join(", ")}</span></li>)}
          </ul>
        </div>
      </div>
      <p className="small muted" style={{ margin: 0 }}>Filters: kitchen open on arrival, takes this food, has hot/chilled storage, still needs meals · volunteer free, can carry the load, insulated bag for hot food, reaches the kitchen before safe-by − 15 min.</p>
    </section>
  );
}

function Weights({ weights }) {
  const change = (k, v) => setWeights({ ...weights, [k]: Number(v) });
  const same = FACTORS.every((f) => weights[f.key] === DEFAULT_WEIGHTS[f.key]);
  return (
    <section className="card" aria-labelledby="h-w">
      <h2 id="h-w" className="section-title row"><SlidersHorizontal size={18} aria-hidden />Weights</h2>
      <p className="small muted" style={{ margin: 0 }}>Move a slider and the plans re-rank at once. Scores are scaled so the total stays 0–100.</p>
      {FACTORS.map((f) => (
        <div className="weight" key={f.key}>
          <label htmlFor={"w-" + f.key}>{f.name}</label>
          <output htmlFor={"w-" + f.key}>{weights[f.key]}</output>
          <input id={"w-" + f.key} type="range" min={0} max={50} step={5} value={weights[f.key]} onChange={(e) => change(f.key, e.target.value)} aria-describedby={"wh-" + f.key} />
          <span id={"wh-" + f.key} className="muted" style={{ gridColumn: "1 / -1", marginTop: -4 }}>{f.help}</span>
        </div>
      ))}
      <button className="btn secondary" onClick={() => setWeights({ ...DEFAULT_WEIGHTS })} disabled={same}><RotateCcw size={16} aria-hidden />Back to starting weights (30 · 25 · 20 · 15 · 10)</button>
      <p className="small muted" style={{ margin: 0 }}>Never used: speed records, ratings or past distance. Rules decide food safety, not the score.</p>
    </section>
  );
}

function MatchList() {
  const s = useDB();
  const list = s.donations.filter((d) => d.status === "eligible" || d.alert === "kitchen_declined" || d.alert === "ladder_exhausted");
  return (
    <CoordScreen title="Rescue Match" sub="Listings that passed the food check and need a kitchen and a volunteer." hero={<SimLabel />}>
      {list.length === 0 && <Empty icon={<Inbox size={32} className="muted" aria-hidden />} text="Nothing to match right now. Listings arrive here after the food check (C1)."><Link className="btn secondary inline" to="/coordinator">Open the queue</Link></Empty>}
      {list.map((d) => (
        <article className="card" key={d.id}>
          <div className="spread"><h2 style={{ margin: 0, fontSize: "var(--fs-title)" }}>{d.id} · {donorOf(s, d)?.business}</h2><StatusPill d={d} /></div>
          <span className="small">{itemsText(d)}</span>
          <div className="row wrap"><SafeBy s={s} d={d} /><Link className="btn inline" to={`/coordinator/match/${d.id}`} style={{ marginLeft: "auto" }}>Open Rescue Match<ArrowRight size={16} aria-hidden /></Link></div>
        </article>
      ))}
    </CoordScreen>
  );
}

export default function C3Match() {
  const { id } = useParams();
  if (!id) return <MatchList />;
  return <MatchOne id={id} />;
}

function MatchOne({ id }) {
  const s = useDB();
  const nav = useNavigate();
  const toast = useToast();
  const d = s.donations.find((x) => x.id === id);
  const weights = getWeights(s);
  const opts = d ? matchOptions(d) : {};
  const res = d ? rescueMatch(s, d, { ...opts, weights }) : null; // cheap: 5 kitchens × 15 volunteers
  const [adjust, setAdjust] = useState(false);
  const [kSel, setKSel] = useState("");
  const [vSel, setVSel] = useState("");
  if (!d) return <MatchList />;

  const canApprove = ["eligible", "matched"].includes(d.status) || d.alert === "kitchen_declined" || d.alert === "ladder_exhausted";
  const rematchKitchen = d.alert === "kitchen_declined";
  const locked = opts.lockVolunteerId;
  const okK = res.kitchens.filter((x) => x.ok).map((x) => x.k);
  const okV = [...new Set(res.pairs.map((p) => p.v.id))].map((vid) => volOf(s, vid));
  const adjusted = adjust && (kSel || vSel) ? planFor(s, d, kSel || res.best?.k.id, vSel || res.best?.v.id, weights) : null;
  const plan = adjusted || res.best;
  const backups = plan ? backupsFor(s, d, res, plan).filter((x) => x !== plan.v.id) : [];

  const approve = () => {
    approvePlan(d.id, plan, res.alternatives, adjusted ? "adjusted" : "recommended");
    toast(locked ? `Re-matched: ${plan.k.short || plan.k.name} gets the offer. ${volOf(s, locked)?.name} keeps the pickup.` : `Approved. Offer sent to ${plan.v.name}; ${plan.k.short || plan.k.name} gets the kitchen offer.`);
    nav(`/coordinator/dispatch/${d.id}`);
  };
  const use = (p) => { setAdjust(true); setKSel(p.k.id); setVSel(p.v.id); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <CoordScreen title={`Rescue Match · ${d.id}`} sub={`${donorOf(s, d)?.business} · ${itemsText(d)} · about ${d.loadKg ?? "?"} kg`}
      hero={<div className="row wrap"><SimLabel /><StatusPill d={d} /><SafeBy s={s} d={d} /></div>}>
      {rematchKitchen && <div className="alert" role="alert"><TriangleAlert size={22} color="var(--color-error)" aria-hidden /><div><strong>{s.kitchens.find((k) => k.id === d.match.kitchenId)?.name} said no: "{d.match.kitchenDeclineReason}"</strong><span className="small">No penalty. That kitchen is left out below.{locked ? ` ${volOf(s, locked)?.name} already accepted, so only the kitchen changes.` : ""}</span></div></div>}
      {d.alert === "ladder_exhausted" && <div className="alert" role="alert"><TriangleAlert size={22} color="var(--color-error)" aria-hidden /><div><strong>Everyone offered so far said no or did not reply: {[...new Set((d.ladder || []).map((l) => volOf(s, l.volunteerId)?.name).filter(Boolean))].join(", ")}.</strong><span className="small">They are left out below, so the new plan asks someone else{res.best ? ` (${res.best.v.name})` : ""}. No penalty for them. If no plan is left, use C5: the kitchen collects it, or cancel safely by {fmtTime(cancelAt(d))}.</span></div></div>}
      {!canApprove && <div className="note"><Info size={18} aria-hidden /><span>Already approved ({d.status}). This view shows how the plan was scored. <Link to={`/coordinator/dispatch/${d.id}`}>See the dispatch ladder</Link>.</span></div>}

      <div className="cols">
        <div>
          <FilterSummary res={res} />

          {!plan && <div className="alert" role="alert"><TriangleAlert size={22} color="var(--color-error)" aria-hidden /><div><strong>No safe plan</strong><span className="small">No kitchen and volunteer pair can get this food there before safe-by − 15 min. Go to Exceptions (C5): partner pickup or safe cancel.</span><Link className="btn danger inline" to="/coordinator/alerts" style={{ marginTop: 8 }}>Open exceptions</Link></div></div>}

          {plan && (
            <section className="card highlight" aria-labelledby="h-best">
              <div className="plan-head">
                <span className="total-badge" aria-label={`Score ${plan.points.total} out of 100`}>{plan.points.total}<small>/ 100</small></span>
                <div className="grow">
                  <span className="pill success"><Sparkles size={14} aria-hidden />{adjusted ? "Your adjusted plan" : "2 · Recommended plan"}</span>
                  <h3 id="h-best" style={{ margin: "4px 0 0" }}>{plan.k.name} + {plan.v.name}</h3>
                </div>
              </div>
              <p className="reason" style={{ margin: 0 }}>{plan.reason}</p>
              <Scores plan={plan} weights={weights} />
              <Who plan={plan} />
              {!locked && <div className="small"><strong>Backup ladder if {plan.v.name} says no:</strong> {[...backups.map((b) => volOf(s, b)?.name + (volOf(s, b)?.badges?.includes("crew_founder") ? " (crew lead)" : "")), `${plan.k.short || plan.k.name} collects itself`, `you get an alert; safe cancel by ${fmtTime(cancelAt(d))}`].join(" → ")}</div>}
              {canApprove && (
                <div className="btn-row">
                  <button className="btn" onClick={approve} disabled={!!adjusted && !adjusted.timing.ok}><Send size={18} aria-hidden />{locked ? "Approve re-match" : "Approve the match"}</button>
                  <button className="btn secondary" onClick={() => setAdjust(!adjust)} aria-expanded={adjust}><SlidersHorizontal size={18} aria-hidden />Adjust</button>
                </div>
              )}
              {adjust && canApprove && (
                <div className="cols-2">
                  <div className="field"><label htmlFor="ak">Kitchen (passed the filters)</label>
                    <select id="ak" className="select" value={kSel || res.best?.k.id} onChange={(e) => setKSel(e.target.value)}>{okK.map((k) => <option key={k.id} value={k.id}>{k.name}</option>)}</select></div>
                  <div className="field"><label htmlFor="av">Volunteer (can do it in time)</label>
                    <select id="av" className="select" value={vSel || res.best?.v.id} onChange={(e) => setVSel(e.target.value)} disabled={!!locked}>{okV.map((v) => <option key={v.id} value={v.id}>{v.name} · {v.vehicle}</option>)}</select></div>
                  {adjusted && !adjusted.timing.ok && <p className="warn-line" style={{ gridColumn: "1 / -1" }}><TriangleAlert size={16} aria-hidden />{adjusted.timing.why.join(". ")}</p>}
                  {adjusted && <button className="link-btn" onClick={() => { setKSel(""); setVSel(""); setAdjust(false); }}>Back to the recommended plan</button>}
                </div>
              )}
            </section>
          )}

          {res.alternatives.length > 0 && <h2 className="section-title">3 · Alternatives</h2>}
          <div className="cols-2">
            {res.alternatives.map((a) => (
              <article className="card" key={a.k.id + a.v.id}>
                <div className="plan-head">
                  <span className="total-badge small">{a.points.total}</span>
                  <h3 className="grow" style={{ margin: 0, fontSize: "var(--fs-body)" }}>{a.k.short || a.k.name} + {a.v.name}</h3>
                </div>
                <p className="small" style={{ margin: 0 }}>{a.reason}</p>
                <Scores plan={a} weights={weights} compact />
                {canApprove && <button className="btn secondary" onClick={() => use(a)}>Use this plan instead</button>}
              </article>
            ))}
          </div>
        </div>
        <div>
          <Weights weights={weights} />
          <div className="note"><Info size={18} aria-hidden /><span><strong>How this works.</strong> Rules first remove anyone who can't take the food safely or in time. Each pair that is left gets points for 5 factors. A coordinator approves every plan and can change it. Kitchens and volunteers can say no with no penalty.</span></div>
        </div>
      </div>
    </CoordScreen>
  );
}
