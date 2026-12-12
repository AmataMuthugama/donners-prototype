// V4 · Offer: accept / decline (optional reason, no penalty), countdown. Decline or timeout moves the backup ladder (E3/E4).
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Clock, ShieldCheck, Info } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { kitchenById } from "../../core/flow.js";
import { acceptOffer, passOffer, currentOffer, offerSecondsLeft, title, itemCount, isHot } from "./logic.js";
import { useMe, ContinueAs } from "./common.jsx";
import { useTick, mmss } from "./tick.js";
import { NotFound } from "./V3Details.jsx";

const REASONS = ["Not available now", "Too far for me", "Can't carry this load"];

export default function V4Offer() {
  useTick();
  const s = useDB();
  const me = useMe();
  const { id } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const [reason, setReason] = useState("");
  const done = useRef(false);
  const d = s.donations.find((x) => x.id === id);
  const offer = d && currentOffer(d);
  const mine = offer?.volunteerId === me.id;
  const left = mine ? offerSecondsLeft(s, offer) : 0;

  useEffect(() => { // E3: no reply in time -> next volunteer, no penalty
    if (mine && left <= 0 && !done.current) {
      done.current = true;
      passOffer(id, "no_reply");
      toast("Time ran out. The mission went to the next volunteer. No penalty.", <Info size={22} aria-hidden />);
      nav("/volunteer");
    }
  }, [mine, left, id, nav, toast]);

  if (!d) return <NotFound />;
  const k = kitchenById(s, d.match.kitchenId);

  if (!mine) {
    const entry = [...d.ladder].reverse().find((l) => l.volunteerId === me.id);
    const msg = !entry ? "This mission was not offered to you."
      : entry.reply === "accepted" ? "You accepted this mission."
      : "This offer went to the next volunteer. No penalty: your points and streak stay the same.";
    return (
      <Screen>
        <TopBar role="Volunteer" back="/volunteer" />
        <Hero title="Mission offer" />
        <main className="content" id="main">
          <div className="note privacy"><ShieldCheck size={18} aria-hidden />{msg}</div>
          {entry?.reply === "accepted"
            ? <Link className="btn" to={`/volunteer/pickup/${id}`}>Go to pickup</Link>
            : <Link className="btn secondary" to="/volunteer">Back to missions</Link>}
          <ContinueAs d={d} />
        </main>
      </Screen>
    );
  }

  const accept = () => {
    if (reason) return; // a reason for saying no was picked: decline only
    done.current = true;
    acceptOffer(id, me.id);
    toast(s.offline ? "Saved on this phone. It will send when you are back online." : "Mission accepted. The pickup address is now shown.");
    nav(`/volunteer/pickup/${id}`);
  };
  const decline = () => {
    done.current = true;
    passOffer(id, "declined", reason);
    toast("Offer passed to the next volunteer. No penalty.", <Info size={22} aria-hidden />);
    nav("/volunteer");
  };

  return (
    <Screen>
      <TopBar role="Volunteer" back="/volunteer" />
      <Hero title="New mission offer" sub={`${title(d)} · ${itemCount(d)} items${isHot(d) ? ", hot food" : ""}`}>
        <span className={"hero-timer " + (left <= 60 ? "urgent" : "soon")} role="timer" aria-live="off">
          <Clock size={18} aria-hidden /> Reply within {mmss(left)} · then we ask the next volunteer
        </span>
      </Hero>
      <main className="content" id="main">
        <section className="card">
          <dl className="kv">
            <dt>From</dt><dd>{d.pickup.area}</dd>
            <dt>To</dt><dd>{k?.name}</dd>
            <dt>Pickup</dt><dd>{fmtTime(toMin(d.pickup.from))} – {fmtTime(toMin(d.pickup.to))}</dd>
          </dl>
          <Link className="link-btn" to={`/volunteer/mission/${id}`}>See all details</Link>
        </section>
        <fieldset className="radio-list">
          <legend>Can't take it? Tell us why (optional)</legend>
          {REASONS.map((r) => (
            <label key={r} className="radio"><input type="radio" name="reason" checked={reason === r} onChange={() => setReason(r)} />{r}</label>
          ))}
        </fieldset>
        <div className="note privacy"><ShieldCheck size={18} aria-hidden />No penalty for saying no. Your points and streak stay the same.</div>
        {reason && (
          <p className="small" role="status" style={{ margin: 0 }}>
            You picked a reason for saying no, so you can only decline.{" "}
            <button type="button" className="link-btn" style={{ padding: 0, minHeight: 0, display: "inline" }} onClick={() => setReason("")}>Changed your mind? Clear the reason</button>
          </p>
        )}
        <div className="btn-row">
          <button className={reason ? "btn" : "btn secondary"} onClick={decline}>Decline</button>
          <button className={reason ? "btn secondary" : "btn"} onClick={accept} disabled={!!reason}
            title={reason ? "Clear the reason first to accept" : undefined}>Accept</button>
        </div>
      </main>
    </Screen>
  );
}
