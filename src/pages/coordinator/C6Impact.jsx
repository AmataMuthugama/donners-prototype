// C6 · Impact + KPI dashboard. Confirmed = accepted at the kitchen receipt check ONLY (spec 6.5).
// Pending and rejected are shown apart. Simulated numbers are labelled as simulated.
import { useState } from "react";
import { CircleCheck, CircleX, Clock, Ban, Play, FlaskConical, Info } from "lucide-react";
import { useDB } from "../../core/store.js";
import { receiptTotals, receiptMeals, missionProgress } from "../../core/flow.js";
import { unmetNeed } from "../../core/match.js";
import { simulateNight } from "./sim.js";
import { CoordScreen, SimLabel, itemsText, kitchenOf, ACTIVE } from "./common.jsx";

const pct = (a, b) => (b ? Math.round((a / b) * 100) : 0);

export default function C6Impact() {
  const s = useDB();
  const [p, setP] = useState(0.6);
  const [sim, setSim] = useState(null);
  const delivered = s.donations.filter((d) => d.status === "delivered");
  const cancelled = s.donations.filter((d) => d.status === "cancelled_safe");
  const pending = s.donations.filter((d) => ACTIVE.includes(d.status));
  let accepted = 0, rejected = 0, meals = 0;
  const rejectedLines = [];
  delivered.forEach((d) => {
    const t = receiptTotals(d); accepted += t.accepted; rejected += t.rejected; meals += receiptMeals(d).meals;
    (d.receipt || []).filter((r) => r.rejected).forEach((r) => rejectedLines.push({ id: d.id, n: r.rejected, name: d.items.find((i) => i.id === r.itemId)?.name, reason: r.reason }));
  });
  const pendingItems = pending.reduce((a, d) => a + d.items.reduce((x, i) => x + i.qty, 0), 0);
  const m = missionProgress(s, "Dehiwala");
  const ladders = s.donations.filter((d) => (d.ladder || []).some((l) => !l.self));
  const firstOrSecond = ladders.filter((d) => { const i = d.ladder.findIndex((l) => l.reply === "accepted"); return i === 0 || i === 1; }).length;
  const timed = s.donations.filter((d) => d.listingSeconds);
  const avgListing = timed.length ? Math.round(timed.reduce((a, d) => a + d.listingSeconds, 0) / timed.length) : null;
  const points = s.volunteers.filter((v) => v.pointsToday > 0);

  return (
    <CoordScreen title="Impact + KPIs" sub="Only food the kitchen accepted at the receipt check counts. Waiting and turned-away food is shown apart, never added in."
      hero={<span className="pill"><Info size={14} aria-hidden />This session, sample data · not real-world impact</span>}>
      <div className="c-stats">
        <div className="c-stat good"><span className="n">{accepted}</span><span className="l"><CircleCheck size={14} aria-hidden /> Items confirmed delivered ({meals} meals)</span></div>
        <div className="c-stat bad"><span className="n">{rejected}</span><span className="l"><CircleX size={14} aria-hidden /> Turned away at receipt (not counted)</span></div>
        <div className="c-stat warn"><span className="n">{pendingItems}</span><span className="l"><Clock size={14} aria-hidden /> Still on the way (not counted yet)</span></div>
        <div className="c-stat"><span className="n">{cancelled.length}</span><span className="l"><Ban size={14} aria-hidden /> Donations cancelled safely</span></div>
      </div>

      <div className="cols-2">
        <section className="card" aria-labelledby="h-d">
          <h2 id="h-d" className="section-title">Delivered tonight</h2>
          {delivered.length === 0 && <p className="muted small" style={{ margin: 0 }}>Nothing confirmed yet. Impact appears after the kitchen's receipt check (K5).</p>}
          {delivered.map((d) => { const t = receiptTotals(d); return <div key={d.id} className="spread small"><span><strong>{d.id}</strong> · {itemsText(d)} → {kitchenOf(s, d.match.kitchenId)?.short || kitchenOf(s, d.match.kitchenId)?.name}</span><span className="pill success" style={{ whiteSpace: "nowrap", flexShrink: 0 }}>{t.accepted} confirmed</span></div>; })}
          {rejectedLines.length > 0 && <><hr className="divider" /><strong className="small">Turned away (never passed on to anyone, E5)</strong>
            {rejectedLines.map((r, i) => <span key={i} className="small">{r.id}: {r.n} {r.name?.toLowerCase()} · {r.reason}</span>)}</>}
        </section>
        <section className="card" aria-labelledby="h-m">
          <h2 id="h-m" className="section-title">Community mission</h2>
          {m && <><span className="small">{m.title}</span>
            <div className="score"><span className="bar" role="progressbar" aria-valuemin={0} aria-valuemax={m.target} aria-valuenow={m.progress} aria-label={m.title}><i style={{ width: `${Math.min(100, (m.progress / m.target) * 100)}%` }} /></span></div>
            <strong>{m.progress} / {m.target} confirmed</strong><span className="small muted">{m.base} before tonight (sample) + confirmed tonight</span></>}
          <hr className="divider" />
          <strong className="small">Volunteer points tonight (+10 per handover both sides confirmed, cap 50 a day)</strong>
          {points.length ? points.map((v) => <span key={v.id} className="small">{v.name}: +{v.pointsToday} · streak {v.streakWeeks} weeks</span>) : <span className="small muted">None yet.</span>}
        </section>
      </div>

      <section className="card" aria-labelledby="h-f">
        <h2 id="h-f" className="section-title">Kitchens tonight · fairness check</h2>
        <div className="table-wrap" tabIndex={0} role="region" aria-label="Kitchens tonight, fairness check (scrolls sideways)"><table className="ctable"><thead><tr><th>Kitchen</th><th>Meals needed</th><th>Received (accepted)</th><th>Still needed</th><th>Share of food this month (sample)</th><th>Last served (sample)</th></tr></thead>
          <tbody>{s.kitchens.map((k) => <tr key={k.id}><td>{k.name}</td><td>{k.needToday}</td><td>{k.receivedToday || 0}</td><td>{unmetNeed(k)}</td><td>{Math.round((k.shareThisMonth || 0) * 100)}%</td><td>{k.servedLast}</td></tr>)}</tbody></table></div>
        <p className="small muted" style={{ margin: 0 }}>Rescue Match gives up to 15 points for fairness, so nearby kitchens don't take every donation.</p>
      </section>

      <h2 className="section-title">KPIs for the report (spec section 9)</h2>
      <div className="cols-2">
        <section className="card kpi"><strong>1 · Donor listing time</strong>
          <span className="val">{avgListing != null ? `${Math.floor(avgListing / 60)} min ${avgListing % 60} s` : "Measured in tests"}</span>
          <span className="small">Target under 2 min. Baseline: phone calls and WhatsApp today (no timing). {avgListing != null ? `Average of ${timed.length} listing(s) on this device.` : "Timed in usability Test 1 (T1); see testing results."}</span></section>
        <section className="card kpi"><strong>2 · Donations confirmed delivered</strong>
          <span className="val">{delivered.length + cancelled.length ? `${pct(delivered.length, delivered.length + cancelled.length)}% (${delivered.length} of ${delivered.length + cancelled.length})` : "—"}</span>
          <span className="small">Pilot target ≥ 80% (assumption). Baseline: no record today. This number is from demo runs on this device only.</span></section>
        <section className="card kpi"><strong>3 · Matches accepted on 1st or 2nd offer</strong>
          <span className="val">{ladders.length ? `${firstOrSecond} of ${ladders.length} this session` : "—"}</span>
          <span className="small">Target ≥ 70% (label as simulated). See the simulated run below.</span></section>
        <section className="card kpi"><strong>4 · Volunteers active after 30 days</strong>
          <span className="val">Needs a pilot</span>
          <span className="small">Baseline ~30 of 100+ registered in one Colombo group (Aloysius & Ananda, 2023). Target ≥ 50% (assumption). A prototype cannot measure this.</span></section>
      </div>

      <section className="card sim-label" aria-labelledby="h-sim">
        <div className="spread"><h2 id="h-sim" className="section-title row"><FlaskConical size={18} aria-hidden />Simulated run · KPI 3</h2><SimLabel /></div>
        <p className="small" style={{ margin: 0 }}>Runs the real Rescue Match on 200 random listings made from the sample donors, kitchens and volunteers (6:30–9 PM). Whether each volunteer accepts is random, using the chance you set. <strong>This is an assumption, not data.</strong></p>
        <div className="weight" style={{ maxWidth: 420 }}>
          <label htmlFor="p">Chance a volunteer accepts an offer (assumption)</label><output htmlFor="p">{Math.round(p * 100)}%</output>
          <input id="p" type="range" min={0.2} max={0.9} step={0.05} value={p} onChange={(e) => { setP(Number(e.target.value)); setSim(null); }} />
        </div>
        <button className="btn inline" onClick={() => setSim(simulateNight(s, { pAccept: p }))}><Play size={18} aria-hidden />Run the simulated night</button>
        {sim && (
          <div className="c-stats">
            <div className="c-stat"><span className="n">{pct(sim.withPlan, sim.n)}%</span><span className="l">listings with a safe plan ({sim.withPlan} of {sim.n})</span></div>
            <div className="c-stat"><span className="n">{pct(sim.withBackup, sim.withPlan)}%</span><span className="l">of those had a backup volunteer</span></div>
            <div className="c-stat good"><span className="n">{pct(sim.first + sim.second, sim.withPlan)}%</span><span className="l">accepted on the 1st or 2nd offer (simulated)</span></div>
            <div className="c-stat warn"><span className="n">{pct(sim.later, sim.withPlan)}%</span><span className="l">went to the crew lead, kitchen pickup or safe cancel</span></div>
            <div className="c-stat"><span className="n">{sim.withPlan ? Math.round(sim.scoreSum / sim.withPlan) : 0}</span><span className="l">average plan score</span></div>
          </div>
        )}
      </section>
    </CoordScreen>
  );
}
