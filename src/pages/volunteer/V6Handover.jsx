// V6 · Handover: enter the kitchen's code. Points only after the kitchen also confirms (receipt check, K5).
import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { CircleAlert, CircleCheck, Award, Clock } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { kitchenById, receiptTotals } from "../../core/flow.js";
import { confirmHandover, demoKitchenCheck, POINTS_RULE } from "./logic.js";
import { useMe, VolunteerNav, VolunteerDemo } from "./common.jsx";

export default function V6Handover() {
  const s = useDB();
  const me = useMe();
  const { id } = useParams();
  const [code, setCode] = useState("");
  const [wrong, setWrong] = useState(false);
  const d = s.donations.find((x) => x.id === id);
  const mine = d && d.match.volunteerId === me.id && ["picked_up", "delivered"].includes(d.status);

  if (!mine) return (
    <Screen>
      <TopBar role="Volunteer" back="/volunteer" />
      <Hero title="Handover" />
      <main className="content" id="main">
        <div className="note">Finish the pickup checklist first.</div>
        <Link className="btn secondary" to="/volunteer">Back to missions</Link>
      </main>
    </Screen>
  );

  const k = kitchenById(s, d.match.kitchenId);
  const volDone = !!d.handover?.volunteerAt;
  const kitDone = d.status === "delivered";
  const submit = (e) => {
    e.preventDefault();
    const res = confirmHandover(id, me.id, code);
    setWrong(res === "wrong");
    if (res === "wrong") document.getElementById("code")?.focus();
  };
  const rule = <div className="note privacy"><Award size={18} aria-hidden />{POINTS_RULE}</div>;

  return (
    <Screen>
      <TopBar role="Volunteer" back="/volunteer" />
      <Hero title={`Hand over at ${k?.short || k?.name}`}
        sub={kitDone ? "Handover confirmed by the kitchen" : volDone ? "Waiting for the kitchen's receipt check" : "Ask the kitchen for the 4-digit handover code"} />
      <main className="content" id="main">
        {!volDone && (
          <form className="field" onSubmit={submit} noValidate>
            <label htmlFor="code">Handover code</label>
            <input id="code" className="input" inputMode="numeric" autoComplete="one-time-code" maxLength={4} value={code}
              style={{ fontSize: 24, letterSpacing: 8, textAlign: "center", fontWeight: 700, borderColor: wrong ? "var(--color-error)" : undefined }}
              aria-invalid={wrong} aria-describedby="code-help" onChange={(e) => { setCode(e.target.value.replace(/\D/g, "").slice(0, 4)); setWrong(false); }} />
            {wrong
              ? <span className="error" id="code-help" role="alert"><CircleAlert size={16} aria-hidden /> Wrong code. Ask the kitchen to read it again.</span>
              : <span className="muted small" id="code-help">Shown on the kitchen's screen</span>}
            <button className="btn" type="submit" disabled={code.length !== 4}>Confirm handover</button>
          </form>
        )}

        {volDone && !kitDone && <>
          <span className="pill info"><Clock size={14} aria-hidden /> You confirmed. The kitchen is checking the food.</span>
          <div className="demo-bar">
            <h2>Demo only</h2>
            <p className="small" style={{ margin: 0 }}>The kitchen does this on its own screen (K5). For a one-person demo, act as the kitchen here.</p>
            <button className="btn secondary" onClick={() => demoKitchenCheck(id)}>Act as Hope Kitchen: receipt check</button>
          </div>
        </>}

        {kitDone && <Receipt s={s} d={d} me={me} />}
        {!kitDone && rule}
        {kitDone && <Link className="btn" to="/volunteer/profile">Done</Link>}
        <VolunteerDemo />
      </main>
      <VolunteerNav />
    </Screen>
  );
}

function Receipt({ d }) {
  const byItem = Object.fromEntries(d.items.map((i) => [i.id, i]));
  const rej = (d.receipt || []).filter((r) => r.rejected);
  const { accepted } = receiptTotals(d);
  return <>
    <span className="pill success"><CircleCheck size={14} aria-hidden /> Handover confirmed by the kitchen</span>
    <section className="card" aria-label="Kitchen receipt check">
      <h2>Kitchen checked the food</h2>
      <dl className="kv">
        {(d.receipt || []).map((r) => [<dt key={r.itemId + "t"}>{byItem[r.itemId]?.name}</dt>, <dd key={r.itemId}>{r.accepted} / {r.accepted + r.rejected} accepted</dd>])}
      </dl>
      {rej.map((r) => <p key={r.itemId} className="row small" style={{ margin: 0, color: "var(--color-error)" }}><CircleAlert size={14} aria-hidden />
        {r.rejected} {byItem[r.itemId]?.name.toLowerCase()} rejected: {(r.reason || "").toLowerCase()}. Not counted.</p>)}
    </section>
    <div className="card tinted">
      <span className="row"><Award size={24} color="var(--color-brand-text)" aria-hidden /><strong style={{ fontSize: "var(--fs-title)" }}>{d.pointsAwarded ? "+10 points added" : "No points this time"}</strong></span>
      <span className="small">{d.pointsAwarded ? `Because you and the kitchen both confirmed the handover. ${accepted} items now count for the community mission.` : "You reached today's cap of 50. Thank you!"}</span>
    </div>
  </>;
}
