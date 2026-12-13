// V1 · Availability: free until, vehicle, carrying capacity, insulated bag, area
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Minus, Plus, Check } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB, nowMin, fmtTime, toMin } from "../../core/store.js";
import { saveAvailability } from "./logic.js";
import { useMe, VolunteerNav } from "./common.jsx";
import { useT } from "../../core/prefs.js";

const VEHICLES = ["bike", "car", "walk", "bus"];
const AREAS = ["Dehiwala", "Wellawatte", "Mount Lavinia", "Moratuwa", "Ratmalana"];
const hhmm = (m) => `${String(Math.floor(m / 60) % 24).padStart(2, "0")}:${String(m % 60).padStart(2, "0")}`;

export default function V1Availability() {
  const s = useDB();
  const t = useT();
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
    toast(s.offline ? t("v.saved_offline") : t("v1.saved"));
    nav("/volunteer");
  };

  return (
    <Screen>
      <TopBar role={t("v.role")} back="/" />
      <Hero title={t("v1.title")} sub={t("v1.sub")} />
      <main className="content" id="main">
        <div className="field">
          <label htmlFor="free">{t("v1.free")}</label>
          <select id="free" className="select" value={form.freeUntil} onChange={(e) => set({ freeUntil: e.target.value })}>
            {options.map((o) => <option key={o} value={o}>{t("v1.today", { time: fmtTime(toMin(o)) })}</option>)}
          </select>
        </div>

        <fieldset className="radio-list">
          <legend>{t("v1.travel")}</legend>
          <div className="btn-row" style={{ gridTemplateColumns: "repeat(4, 1fr)" }}>
            {VEHICLES.map((k) => (
              <label key={k} className="radio" style={{ justifyContent: "center", padding: 8 }}>
                <input type="radio" name="vehicle" className="visually-hidden" checked={form.vehicle === k} onChange={() => set({ vehicle: k })} />
                {form.vehicle === k && <Check size={16} aria-hidden />}{t("v.veh_" + k)}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="stepper" role="group" aria-labelledby="cap-label">
          <span className="label" id="cap-label">{t("v1.carry")}<span className="muted small" style={{ fontWeight: 400 }}>{t("v1.guess")}</span></span>
          <button type="button" aria-label={t("v.less")} disabled={form.capacityKg <= 1} onClick={() => set({ capacityKg: form.capacityKg - 1 })}><Minus size={20} aria-hidden /></button>
          <output aria-live="polite">{form.capacityKg}</output>
          <button type="button" aria-label={t("v.more")} onClick={() => set({ capacityKg: form.capacityKg + 1 })}><Plus size={20} aria-hidden /></button>
        </div>

        <label className="radio">
          <input type="checkbox" checked={form.insulatedBag} onChange={(e) => set({ insulatedBag: e.target.checked })} />
          <span>{t("v1.bag")}<span className="help">{t("v1.bag_help")}</span></span>
        </label>

        <div className="field">
          <label htmlFor="area">{t("v1.area")}</label>
          <select id="area" className="select" value={form.area} onChange={(e) => set({ area: e.target.value })}>
            {AREAS.map((a) => <option key={a}>{a}</option>)}
          </select>
        </div>

        <button className="btn" onClick={save}>{t("v1.save")}</button>
      </main>
      <VolunteerNav />
    </Screen>
  );
}
