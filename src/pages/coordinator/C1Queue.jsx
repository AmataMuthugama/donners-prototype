// C1 · Queue: listings that need a human check, sorted by time left; counts passed/blocked by the rules.
import { Link } from "react-router-dom";
import { Inbox, ArrowRight, Play, RotateCcw, Clock } from "lucide-react";
import { useDB, DB } from "../../core/store.js";
import { DEMO } from "../../core/flow.js";
import { seedTonight } from "../../core/ladder.js";
import { useToast } from "../../components/Shell.jsx";
import { CoordScreen, SafeBy, StatusPill, ResultPill, Empty, donorOf, minsLeft, itemsText, resultOf, ruleText, needsCheck, ACTIVE } from "./common.jsx";

function Row({ s, d, to, action }) {
  const dn = donorOf(s, d);
  const checks = (d.ruleResults || []).filter((r) => ["human_check", "blocked", "info_needed"].includes(resultOf(r)));
  return (
    <tr>
      <td><strong>{d.id}</strong></td>
      <td>{dn?.business}<br /><span className="muted">{d.pickup?.area || dn?.area}</span></td>
      <td>{itemsText(d)}</td>
      <td>{checks.length ? checks.map((r, i) => <div key={i} style={{ display: "grid", gap: 4, marginBottom: 4 }}><ResultPill result={resultOf(r)} /><span className="muted">{ruleText(r)}</span></div>) : <ResultPill result="pass" />}</td>
      <td>{d.safeBy && <SafeBy s={s} d={d} compact />}</td>
      <td>{to && <Link className="btn" to={to}>{action}<ArrowRight size={16} aria-hidden /></Link>}</td>
    </tr>
  );
}

function Table({ s, list, to, action, label }) {
  return (
    <div className="card table-wrap" style={{ padding: 8 }}>
      <table className="ctable c-cards" aria-label={label}>
        <thead><tr><th>Listing</th><th>Donor</th><th>Food</th><th>Food check</th><th>Safe by</th><th><span className="visually-hidden">Action</span></th></tr></thead>
        <tbody>{list.map((d) => <Row key={d.id} s={s} d={d} to={to && to(d)} action={action} />)}</tbody>
      </table>
    </div>
  );
}

export default function C1Queue() {
  const s = useDB();
  const toast = useToast();
  const byTime = (a, b) => minsLeft(s, a) - minsLeft(s, b);
  const queue = s.donations.filter(needsCheck).sort(byTime);
  const ready = s.donations.filter((d) => d.status === "eligible").sort(byTime);
  const waiting = s.donations.filter((d) => d.status === "info_needed");
  const blocked = s.donations.filter((d) => d.status === "blocked");
  const active = s.donations.filter((d) => ACTIVE.includes(d.status));
  // Tester S-04 (14 Dec): after "nobody accepted", DN-0142 vanished from this screen. Listings that need a decision now come first.
  const decide = s.donations.filter((d) => d.alert === "ladder_exhausted" || d.alert === "kitchen_declined");
  const all = s.donations.filter((d) => d.ruleResults);
  const autoPass = all.filter((d) => d.ruleResults.every((r) => resultOf(r) === "pass")).length;
  const seed = () => { seedTonight({ keepStory: !!s.donations.find((d) => d.id === "DN-0142" && d.status === "submitted") }); toast("Tonight's sample listings arrived. DN-0142 (Imesh) waits for your check."); };

  return (
    <CoordScreen title="Listings queue" sub="Cooked meals and unusual amounts wait here for a human check. The fixed food rules have already run on every listing.">
      <div className="c-stats">
        <div className="c-stat warn"><span className="n">{queue.length}</span><span className="l">Need a human check</span></div>
        <div className="c-stat good"><span className="n">{autoPass}</span><span className="l">Passed the rules on their own</span></div>
        <div className="c-stat bad"><span className="n">{blocked.length}</span><span className="l">Blocked by the rules</span></div>
        <div className="c-stat"><span className="n">{waiting.length}</span><span className="l">Waiting for the donor</span></div>
        <div className="c-stat"><span className="n">{active.length}</span><span className="l">On the way now</span></div>
      </div>

      <h2 className="section-title row"><Clock size={20} aria-hidden />Needs a human check · most urgent first</h2>
      {decide.length > 0 && <>
        <h2 className="section-title" style={{ color: "var(--color-error)" }}>Needs your decision now</h2>
        <Table s={s} list={decide} to={(d) => (d.alert === "kitchen_declined" ? `/coordinator/match/${d.id}` : "/coordinator/alerts")} action="Decide" label="Needs your decision now" />
      </>}

      {queue.length ? <Table s={s} list={queue} to={(d) => `/coordinator/review/${d.id}`} action="Review" label="Needs a human check" /> : (
        <Empty icon={<Inbox size={32} className="muted" aria-hidden />} text={s.donations.length ? "Nothing waits for a check right now." : "No listings yet tonight."}>
          {!s.donations.find((d) => d.id === "DN-0142") && <button className="btn inline" onClick={seed}><Play size={18} aria-hidden />Demo: tonight's listings arrive (sample data)</button>}
        </Empty>
      )}

      {ready.length > 0 && <>
        <h2 className="section-title">Ready for Rescue Match</h2>
        <Table s={s} list={ready} to={(d) => `/coordinator/match/${d.id}`} action="Match" label="Ready for Rescue Match" />
      </>}

      {active.length > 0 && <>
        <h2 className="section-title">On the way</h2>
        <div className="card table-wrap" style={{ padding: 8 }}>
          <table className="ctable c-cards" aria-label="On the way">
            <thead><tr><th>Listing</th><th>Food</th><th>Status</th><th>Safe by</th><th><span className="visually-hidden">Action</span></th></tr></thead>
            <tbody>{active.map((d) => (
              <tr key={d.id}><td><strong>{d.id}</strong></td><td>{itemsText(d)}</td><td><StatusPill d={d} /></td><td><SafeBy s={s} d={d} compact /></td>
                <td><Link className="btn secondary" to={`/coordinator/dispatch/${d.id}`}>Ladder<ArrowRight size={16} aria-hidden /></Link></td></tr>
            ))}</tbody>
          </table>
        </div>
      </>}

      {(waiting.length > 0 || blocked.length > 0) && <>
        <h2 className="section-title">Stopped by the rules (for the record)</h2>
        <Table s={s} list={[...blocked, ...waiting]} to={(d) => `/coordinator/review/${d.id}`} action="Open" label="Stopped by the rules" />
      </>}

      <section className="demo-bar" aria-label="Demo controls">
        <h2>Demo controls (testing only)</h2>
        <div className="actions">
          <button className="btn secondary inline" onClick={seed}><RotateCcw size={16} aria-hidden />Restart tonight's listings (starts DN-0142 again from the beginning; keeps a listing Imesh just sent)</button>
          <button className="btn secondary inline" onClick={() => { DEMO.skip10(); toast("Clock moved 10 minutes"); }}>Skip 10 min</button>
          <label className="switch"><input type="checkbox" checked={!!s.offline} onChange={(e) => DB.setOffline(e.target.checked)} />Offline (E6)</label>
        </div>
      </section>
    </CoordScreen>
  );
}
