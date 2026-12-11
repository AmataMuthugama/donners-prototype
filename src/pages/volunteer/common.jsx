// Small pieces shared by the volunteer screens (Member 03)
import { NavLink } from "react-router-dom";
import { ListChecks, Clock, User, Users, TriangleAlert, Smartphone } from "lucide-react";
import { useDB, fmtLeft, timerState, fmtTime, toMin, nowMin } from "../../core/store.js";
import { volunteerById } from "../../core/flow.js";
import { useDevice, setMe, currentOffer } from "./logic.js";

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

// Whose phone this is. In real use each volunteer has their own phone; the prototype runs the story
// (Sachini declines, Ashan accepts) on one screen, so the Missions screen has this one small switch.
export function PhoneSwitch() {
  const s = useDB();
  const { me } = useDevice();
  return (
    <label className="row small muted" style={{ gap: 8 }}>
      Demo · phone of
      <select className="select" style={{ minHeight: 40, width: "auto", padding: "4px 8px" }} value={me} onChange={(e) => setMe(e.target.value)}>
        {VOLUNTEER_IDS.map((id) => <option key={id} value={id}>{volunteerById(s, id)?.name}</option>)}
      </select>
    </label>
  );
}

// After the offer moves on (decline, no reply), offer to carry on the story as the volunteer who now has it.
export function ContinueAs({ d }) {
  const s = useDB();
  const { me } = useDevice();
  const holder = d && (currentOffer(d)?.volunteerId || (["accepted", "picked_up", "delivered"].includes(d.status) ? d.match?.volunteerId : null));
  if (!holder || holder === me) return null;
  const v = volunteerById(s, holder);
  return (
    <button className="btn secondary" onClick={() => setMe(holder)}>
      <Smartphone size={18} aria-hidden /> Continue on {v?.name}'s phone (demo)
    </button>
  );
}
