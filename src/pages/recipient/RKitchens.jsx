// My kitchens and area: choose which kitchens' food to see. Saved only on this phone.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Lock, MapPin } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { useT, usePrefs, setPrefs } from "../../core/prefs.js";
import { RecipientNav } from "./common.jsx";

export default function RKitchens() {
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const toast = useToast();
  const prefs = usePrefs();
  const areas = [...new Set(s.kitchens.map((k) => k.area))];
  const [area, setArea] = useState(prefs.area);
  const [sel, setSel] = useState(prefs.kitchens);
  const list = [...s.kitchens].sort((a, b) => (a.area === area ? -1 : 0) - (b.area === area ? -1 : 0));
  const toggle = (id) => setSel((x) => (x.includes(id) ? x.filter((y) => y !== id) : [...x, id]));
  const save = (e) => { e.preventDefault(); setPrefs({ area, kitchens: sel }); toast(t("r.needs_saved"), <Lock size={22} aria-hidden />); nav("/recipient"); };
  return (
    <Screen>
      <TopBar role={t("r.role")} back="/recipient" />
      <Hero title={t("r0.kitchens")} sub={t("rk.sub")} />
      <main className="content" id="main">
        <form onSubmit={save} style={{ display: "grid", gap: 16 }}>
          <div className="field">
            <label htmlFor="area">{t("rk.area")}</label>
            <select id="area" className="select" value={area} onChange={(e) => setArea(e.target.value)}>
              {areas.map((a) => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
          <fieldset className="radio-list">
            <legend>{t("rk.which")}</legend>
            {list.map((k) => (
              <label className="radio" key={k.id}>
                <input type="checkbox" checked={sel.includes(k.id)} onChange={() => toggle(k.id)} />
                <span>{k.name}<span className="help"><MapPin size={12} aria-hidden /> {k.area}{k.area === area ? ` · ${t("rk.near")}` : ""} · {fmtTime(toMin(k.open[0]))} – {fmtTime(toMin(k.open[1]))}</span></span>
              </label>
            ))}
          </fieldset>
          <div className="note privacy"><Lock size={20} aria-hidden />{t("r.needs_private")}</div>
          <button className="btn" type="submit"><Check size={20} aria-hidden />{t("k1.save")}</button>
        </form>
      </main>
      <RecipientNav />
    </Screen>
  );
}
