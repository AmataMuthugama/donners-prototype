// V5 · Pickup checklist. The exact address is shown only now, after accepting.
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MapPin, Lock, Phone } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { confirmPickup, isHot, donorOf } from "./logic.js";
import { useMe, Timer, VolunteerDemo } from "./common.jsx";

function checklist(d) {
  const list = d.items.map((i) => [`count-${i.id}`, `${i.qty} ${i.name.toLowerCase()} counted`]);
  if (isHot(d)) list.push(["hot", "Hot food is 60 °C or more"]);
  list.push(["bag", isHot(d) ? "In the insulated bag, lids closed" : "Packed, nothing torn or leaking"]);
  return list;
}

export default function V5Pickup() {
  const s = useDB();
  const me = useMe();
  const { id } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const [ticked, setTicked] = useState([]);
  const d = s.donations.find((x) => x.id === id);
  const mine = d && d.match.volunteerId === me.id && ["accepted", "picked_up", "delivered"].includes(d.status);

  if (!mine) return (
    <Screen>
      <TopBar role="Volunteer" back="/volunteer" />
      <Hero title="Pickup" />
      <main className="content" id="main">
        <div className="note"><Lock size={18} aria-hidden />The exact pickup address shows here only after you accept a mission.</div>
        <Link className="btn secondary" to="/volunteer">Back to missions</Link>
      </main>
    </Screen>
  );

  const donor = donorOf(s, d);
  const list = checklist(d);
  const done = d.status !== "accepted";
  const all = list.every(([k]) => ticked.includes(k));
  const toggle = (k) => setTicked((t) => (t.includes(k) ? t.filter((x) => x !== k) : [...t, k]));
  const go = () => {
    confirmPickup(id, me.id, { items: ticked });
    toast(s.offline ? "Saved on this phone. It will send when you are back online." : "Picked up. Head to the kitchen.");
    nav(`/volunteer/handover/${id}`);
  };

  return (
    <Screen>
      <TopBar role="Volunteer" back="/volunteer" />
      <Hero title={`Pickup at ${donor?.business || "the donor"}`} sub={done ? "Picked up" : "Accepted · on your way"} />
      <main className="content" id="main">
        <section className="card">
          <p className="row" style={{ margin: 0, alignItems: "flex-start" }}><MapPin size={20} color="var(--color-brand-text)" aria-hidden /><strong>{d.pickup.address}</strong></p>
          <p className="row muted small" style={{ margin: 0 }}><Phone size={14} aria-hidden /> {d.pickup.contact}, {d.pickup.method === "call" ? "phone call" : d.pickup.method} · window {fmtTime(toMin(d.pickup.from))} – {fmtTime(toMin(d.pickup.to))}</p>
        </section>
        <Timer s={s} d={d} />
        <fieldset className="radio-list" disabled={done}>
          <legend>Before you leave</legend>
          {list.map(([k, label]) => (
            <label key={k} className="radio"><input type="checkbox" checked={done || ticked.includes(k)} onChange={() => toggle(k)} />{label}</label>
          ))}
        </fieldset>
        {done ? <Link className="btn" to={`/volunteer/handover/${id}`}>Go to handover</Link> : <>
          <p className="muted small" style={{ margin: 0 }} aria-live="polite">{all ? "All checked." : `Tick all ${list.length} to continue.`}</p>
          <button className="btn" disabled={!all} onClick={go}>Picked up, go to the kitchen</button>
        </>}
        <VolunteerDemo />
      </main>
    </Screen>
  );
}
