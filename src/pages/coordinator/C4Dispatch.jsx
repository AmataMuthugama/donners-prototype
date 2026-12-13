// C4 · Dispatch ladder live: who was offered, replies, timers, "Skip 10 min" demo button.
import { useParams, Link, useNavigate } from "react-router-dom";
import { FastForward, Smartphone, ChefHat, CircleCheck, Clock, Circle, Inbox, ArrowRight, BellRing, Ban } from "lucide-react";
import { useDB, fmtTime, nowMin } from "../../core/store.js";
import { DEMO } from "../../core/flow.js";
import { cancelAt } from "../../core/ladder.js";
import { currentOffer, offerSecondsLeft, setMe } from "../volunteer/logic.js";
import { useToast } from "../../components/Shell.jsx";
import { CoordScreen, SafeBy, StatusPill, Empty, SimLabel, donorOf, kitchenOf, volOf, itemsText, atText, ACTIVE } from "./common.jsx";

const mmss = (sec) => { const x = Math.max(0, sec); return `${Math.floor(x / 60)}:${String(Math.floor(x % 60)).padStart(2, "0")}`; };
const REPLY = { accepted: ["success", "Accepted"], declined: ["info", "Said no · no penalty"], no_reply: ["info", "No reply in 10 min · no penalty"] };

function Ladder({ s, d }) {
  const nav = useNavigate();
  const off = d.status === "offered" ? currentOffer(d) : null;
  const asked = new Set((d.ladder || []).map((l) => l.volunteerId));
  const next = (d.match?.backups || []).filter((id) => !asked.has(id));
  const k = kitchenOf(s, d.match?.kitchenId);
  const kitchenStep = d.match?.collector === "kitchen";
  const openPhone = (vid) => { setMe(vid); nav(`/volunteer/offer/${d.id}`); };
  return (
    <ol className="ladder" aria-label="Backup ladder">
      {(d.ladder || []).map((l, i) => {
        const v = volOf(s, l.volunteerId);
        const now = off === l;
        const [cls, text] = REPLY[l.reply] || (now ? ["warning", "Waiting for a reply"] : ["info", "Offer closed"]);
        return (
          <li key={i} className={now ? "now" : "done"}>
            <span className="n">{i + 1}</span>
            <span><strong>{v?.name}</strong> <span className="muted small">· {v?.vehicle} · {s.crews.find((c) => c.id === v?.crewId)?.name}{v?.badges?.includes("crew_founder") ? " · crew lead" : ""}</span><br />
              <span className="small muted">{l.self ? "Took the open mission" : `Offered ${l.offeredAtMin != null ? fmtTime(l.offeredAtMin) : ""}`}{l.reason ? ` · "${l.reason}"` : ""}</span></span>
            <span className="row wrap" style={{ justifyContent: "flex-end" }}>
              <span className={"pill " + cls}>{l.reply === "accepted" ? <CircleCheck size={14} aria-hidden /> : now ? <Clock size={14} aria-hidden /> : <Circle size={14} aria-hidden />}{text}</span>
              {now && <span className="countdown" role="timer" aria-label="Time left to reply">{mmss(offerSecondsLeft(s, l))}</span>}
              {now && <button className="btn secondary inline" onClick={() => openPhone(l.volunteerId)}><Smartphone size={16} aria-hidden />Open {v?.name}'s phone</button>}
            </span>
          </li>
        );
      })}
      {d.status === "offered" && next.map((vid, i) => {
        const v = volOf(s, vid);
        return (
          <li key={vid} className="later"><span className="n">{d.ladder.length + i + 1}</span>
            <span>{v?.name} <span className="small">· next if needed{v?.badges?.includes("crew_founder") ? " (crew lead)" : ""}</span></span><span className="small">waiting</span></li>
        );
      })}
      {(d.status === "offered" || d.alert === "ladder_exhausted" || kitchenStep) && (
        <li className={kitchenStep ? "done" : "later"}><span className="n"><ChefHat size={16} aria-hidden /></span>
          <span>{k?.short || k?.name} collects itself <span className="small">· partner pickup{kitchenStep ? " (agreed)" : ", if nobody accepts"}</span></span><span className="small">{kitchenStep ? "agreed" : "later"}</span></li>
      )}
      {(d.status === "offered" || d.alert === "ladder_exhausted") && (
        <li className="later"><span className="n"><BellRing size={16} aria-hidden /></span>
          <span>Coordinator alert, then safe cancel <span className="small">· by {fmtTime(cancelAt(d))} (safe-by − 30 min)</span></span>
          {d.alert === "ladder_exhausted" ? <Link className="btn danger inline" to="/coordinator/alerts"><Ban size={16} aria-hidden />Decide now</Link> : <span className="small">last step</span>}</li>
      )}
    </ol>
  );
}

function Journey({ s, d }) {
  const acc = (d.ladder || []).find((l) => l.reply === "accepted");
  const steps = [
    ["Food check passed", true],
    ["Rescue Match approved", !!d.match?.approvedAt || !!d.match?.kitchenId],
    [acc ? `${volOf(s, acc.volunteerId)?.name} accepted` : d.match?.collector === "kitchen" ? "Kitchen collects itself" : "Volunteer accepts", !!acc || d.match?.collector === "kitchen"],
    [`${kitchenOf(s, d.match?.kitchenId)?.short || "Kitchen"} accepted the offer`, d.match?.kitchenReply === "accepted"],
    [`Picked up${d.pickedUpAt ? " " + d.pickedUpAt : ""} (checklist)`, ["picked_up", "delivered"].includes(d.status)],
    ["Handover code typed", !!d.handover?.volunteerAt],
    ["Receipt check at the kitchen", d.status === "delivered"],
  ];
  const nowI = steps.findIndex((x) => !x[1]);
  return (
    <ol className="timeline">
      {steps.map(([label, done], i) => (
        <li key={label} className={done ? "" : i === nowI ? "now" : "next"}>
          <span className="dot">{done ? <CircleCheck size={18} aria-hidden /> : <Circle size={18} aria-hidden />}</span>{label}
        </li>
      ))}
    </ol>
  );
}

export default function C4Dispatch() {
  const { id } = useParams();
  const s = useDB();
  const toast = useToast();
  const list = s.donations.filter((d) => ACTIVE.includes(d.status) || d.alert === "ladder_exhausted" || (d.status === "delivered" && d.match?.approvedAt));
  const d = (id && s.donations.find((x) => x.id === id)) || list.find((x) => ACTIVE.includes(x.status)) || list[0];
  const skip = () => { DEMO.skip10(); toast("Clock moved 10 minutes. An offer with no reply moves to the next person."); };

  return (
    <CoordScreen title={d ? `Dispatch ladder · ${d.id}` : "Dispatch ladder"} sub={d ? `${donorOf(s, d)?.business} → ${kitchenOf(s, d.match?.kitchenId)?.name || "kitchen"} · ${itemsText(d)}` : "Offers that are out now, with replies and timers."}
      hero={d && <div className="row wrap"><StatusPill d={d} /><SafeBy s={s} d={d} /></div>}>
      {!d && <Empty icon={<Inbox size={32} className="muted" aria-hidden />} text="No offers out yet. Approve a plan in Rescue Match (C3)."><Link className="btn secondary inline" to="/coordinator/match">Open Rescue Match</Link></Empty>}
      {d && (
        <div className="cols">
          <div>
            <section className="card" aria-labelledby="h-l">
              <div className="spread"><h2 id="h-l" className="section-title">Backup ladder</h2><SimLabel /></div>
              <p className="small muted" style={{ margin: 0 }}>Each person gets 10 minutes to reply. Saying no has no penalty: the offer moves on by itself.</p>
              <Ladder s={s} d={d} />
              <div className="demo-bar"><h2>Demo (testing only)</h2>
                <div className="actions"><button className="btn secondary inline" onClick={skip}><FastForward size={16} aria-hidden />Skip 10 min</button>
                  <span className="small">Clock {fmtTime(nowMin(s))}. Press Skip 3 times with nobody replying to see E4.</span></div>
              </div>
            </section>
            <section className="card" aria-labelledby="h-log">
              <h2 id="h-log" className="section-title">What happened</h2>
              <ol className="audit" tabIndex={0} aria-label="Log">{(d.log || []).slice().reverse().map((l, i) => <li key={i}><span className="when">{atText(s, l)}</span><span><strong>{l.who}</strong> · {l.what}</span></li>)}</ol>
            </section>
          </div>
          <div>
            <section className="card"><h2 className="section-title">Journey</h2><Journey s={s} d={d} />
              {d.match?.kitchenReply !== "accepted" && d.status !== "cancelled_safe" && <Link className="btn secondary" to={`/kitchen/offer/${d.id}`}><ChefHat size={18} aria-hidden />Open the kitchen's offer (K2)</Link>}
            </section>
            {d.match?.reason && <section className="card"><h2 className="section-title">Why this plan</h2><p className="reason" style={{ margin: 0 }}>{d.match.reason}</p>
              <span className="small muted">Score {d.match.scores?.total} / 100 · {d.match.how === "adjusted" ? "adjusted by the coordinator" : "recommended plan"}</span>
              <Link className="link-btn" to={`/coordinator/match/${d.id}`}>See the scores <ArrowRight size={14} aria-hidden /></Link></section>}
            {list.length > 1 && <section className="card"><h2 className="section-title">Other donations</h2>
              {list.filter((x) => x !== d).map((x) => <Link key={x.id} className="row" to={`/coordinator/dispatch/${x.id}`} style={{ minHeight: 44 }}><strong>{x.id}</strong><StatusPill d={x} /></Link>)}</section>}
          </div>
        </div>
      )}
    </CoordScreen>
  );
}
