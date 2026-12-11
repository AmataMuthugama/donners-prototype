// V1 · Availability: free until, vehicle, carrying capacity, insulated bag, area
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Minus, Plus, Check } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB, nowMin, fmtTime, toMin } from "../../core/store.js";
import { saveAvailability } from "./logic.js";
import { useMe, VolunteerNav } from "./common.jsx";

const VEHICLES = [["bike", "Bike"], ["car", "Car"], ["walk", "Walk"], ["bus", "Bus"]];
const AREAS = ["Dehiwala", "Wellawatte", "Mount Lavinia", "Moratuwa", "Ratmalana"];
const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export default function V1Availability() {
  const s = useDB();
  const me = useMe();
  const nav = useNavigate();
  const toast = useToast();
  const [f, setF] = useState(null);
  const form = f && f.id === me.id ? f : { id: me.id, freeUntil: me.freeUntil, vehicle: me.vehicle, capacityKg: me.capacityKg, insulatedBag: me.insulatedBag, area: me.area };
  const set = (patch) => setF({ ...form, ...patch });

  const start = Math.ceil((nowMin(s) + 30) / 30) * 30;
  // Same evening only (up to 11:30 PM): times after midnight would read as early morning
  const options = Array.from({ length: 10 }, (_, i) => start + i * 30).filter((m) => m <= 23 * 60 + 30).map(hhmm);
  if (!options.includes(form.freeUntil)) options.unshift(form.freeUntil);

  const save = () => {
    const { id, ...fields } = form;
    saveAvailability(id, fields);
    toast(s.offline ? "Saved on this phone. It will send when you are back online." : "Availability saved");
    nav("/volunteer");
  };

  return (
    <Screen>
      <TopBar role="Volunteer" back="/" />
      <Hero title="When can you help?" sub="We only show missions that fit you. Change this any time." />
      <main className="content" id="main">
        <div className="field">
          <label htmlFor="free">Free until</label>
          <select id="free" className="select" value={form.freeUntil} onChange={(e) => set({ freeUntil: e.target.value })}>
            {options.map((o) => <option key={o} value={o}>{fmtTime(toMin(o))} today</option>)}
          </select>
        </div>

        <fieldset className="radio-list">
          <legend>How will you travel?</legend>
          <div className="btn-row" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
            {VEHICLES.map(([k, label]) => (
              <label key={k} className="radio" style={{ justifyContent: "center", padding: 8 }}>
                <input type="radio" name="vehicle" className="visually-hidden" checked={form.vehicle === k} onChange={() => set({ vehicle: k })} />
                {form.vehicle === k && <Check size={16} aria-hidden />}{label}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="stepper" role="group" aria-labelledby="cap-label">
          <span className="label" id="cap-label">I can carry (kg)<span className="muted small" style={{ fontWeight: 400 }}>A guess is fine</span></span>
          <button type="button" aria-label="Less" disabled={form.capacityKg <= 1} onClick={() => set({ capacityKg: form.capacityKg - 1 })}><Minus size={20} aria-hidden /></button>
          <output aria-live="polite">{form.capacityKg}</output>
          <button type="button" aria-label="More" onClick={() => set({ capacityKg: form.capacityKg + 1 })}><Plus size={20} aria-hidden /></button>
        </div>

        <label className="radio">
          <input type="checkbox" checked={form.insulatedBag} onChange={(e) => set({ insulatedBag: e.target.checked })} />
          <span>I have an insulated bag<span className="help">Needed for hot cooked food.</span></span>
        </label>

        <div className="field">
          <label htmlFor="area">Area</label>
          <select id="area" className="select" value={form.area} onChange={(e) => set({ area: e.target.value })}>
            {AREAS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>

        <button className="btn" onClick={save}>Save and see missions</button>
      </main>
      <VolunteerNav />
    </Screen>
  );
}
