// Small pieces shared by the volunteer screens (Member 03)
import { NavLink } from "react-router-dom";
import { ListChecks, Clock, User, Users, TriangleAlert, Play, SkipForward } from "lucide-react";
import { DB, useDB, fmtLeft, timerState, fmtTime, toMin, nowMin } from "../../core/store.js";
import { volunteerById } from "../../core/flow.js";
import { useDevice, setMe, setFast, startVolunteerDemo, passOffer, currentOffer } from "./logic.js";
import { useToast } from "../../components/Shell.jsx";

export const VOLUNTEER_IDS = ["VO-1", "VO-2", "VO-3"]; // Sachini, Ashan, Ravi (sample data)

export function useMe() {
  const s = useDB();
  const { me } = useDevice();
  return volunteerById(s, me) || s.volunteers[0];
}

export function minsLeft(s, d) { return toMin(d.safeBy) - nowMin(s); }

export function Timer({ s, d }) {
  const left = minsLeft(s, d);
  const state = timerState(left);
  return (
    <div className={"timer " + state} role="timer">
      {state === "urgent" ? <TriangleAlert size={20} aria-hidden /> : <Clock size={20} aria-hidden />}
      <span>Safe by {fmtTime(toMin(d.safeBy))}</span>
      <span className="left">{fmtLeft(left)}</span>
    </div>
  );
}

export function VolunteerNav() {
  return (
    <nav className="bottom-nav" aria-label="Volunteer" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
      <NavLink to="/volunteer" end><ListChecks size={22} aria-hidden />Missions</NavLink>
      <NavLink to="/volunteer/availability"><Clock size={22} aria-hidden />Availability</NavLink>
      <NavLink to="/volunteer/profile"><User size={22} aria-hidden />Profile</NavLink>
      <NavLink to="/community"><Users size={22} aria-hidden />Community</NavLink>
    </nav>
  );
}

// Demo controls for testing and the video. Clearly labelled; not part of the product.
export function VolunteerDemo() {
  const s = useDB();
  const { me, fast } = useDevice();
  const toast = useToast();
  const waiting = s.donations.find((d) => currentOffer(d));
  return (
    <section className="demo-bar" aria-label="Volunteer demo controls">
      <h2>Demo controls (testing only) · clock {fmtTime(nowMin(s))}</h2>
      <label className="row small" style={{ fontWeight: 600 }}>
        Viewing as
        <select className="select" style={{ minHeight: 40, width: "auto" }} value={me} onChange={(e) => setMe(e.target.value)}>
          {VOLUNTEER_IDS.map((id) => <option key={id} value={id}>{volunteerById(s, id)?.name}</option>)}
        </select>
      </label>
      <div className="grid">
        <button className="btn secondary" onClick={() => { startVolunteerDemo(); toast("Offer DN-0142 sent to Sachini"); }}>
          <Play size={16} aria-hidden /> Start: offer to Sachini
        </button>
        <button className="btn secondary" disabled={!waiting}
          onClick={() => { const n = passOffer(waiting.id, "no_reply"); toast(n ? `No reply. Offered to ${n}` : "Nobody left. Coordinator alerted (E4)"); }}>
          <SkipForward size={16} aria-hidden /> No reply (next)
        </button>
      </div>
      <label className="switch"><input type="checkbox" checked={fast} onChange={(e) => setFast(e.target.checked)} /> Fast offer timer (10 s, spec demo)</label>
      <label className="switch"><input type="checkbox" checked={!!s.offline} onChange={(e) => DB.setOffline(e.target.checked)} /> Offline (E6): queue changes on this device</label>
    </section>
  );
}
