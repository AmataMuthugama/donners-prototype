// Frame shared by the 4 listing steps (D2–D5): top bar, hero with step bar, sticky Back / Next buttons
import { useNavigate } from "react-router-dom";
import { Repeat, Plus } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useT } from "../../core/prefs.js";
import { ListSteps } from "./common.jsx";
import { useDraft, startNew, repeatLast } from "./logic.js";

export default function ListShell({ step, title, sub, back, next, nextLabel, children }) {
  const t = useT();
  const nav = useNavigate();
  const draft = useDraft();
  return (
    <Screen>
      <TopBar role={t("d.role")} back="/donor" />
      <Hero title={title} sub={`${t("d.step_eyebrow", { n: step })} · ${sub}`}><ListSteps n={step} /></Hero>
      {!draft ? (
        <main className="content" id="main">
          <button className="btn" onClick={() => { startNew(); nav("/donor/list/1"); }}><Plus size={18} aria-hidden />{t("d1.list")}</button>
          <button className="btn secondary" onClick={() => { repeatLast(); nav("/donor/list/1"); }}><Repeat size={18} aria-hidden />{t("d.repeat")}</button>
        </main>
      ) : (
        <>
          <main className="content tight" id="main">{children}</main>
          <div className="action-bar">
            {back && <button className="btn secondary" onClick={() => nav(back)}>{t("common.back")}</button>}
            <button className="btn" onClick={next}>{nextLabel}</button>
          </div>
        </>
      )}
    </Screen>
  );
}

// Group of chips backed by real radio buttons or checkboxes
export function Chips({ legend, name, options, value, onChange, multi, invalid, describedBy }) {
  const sel = multi ? value || [] : [value];
  return (
    <fieldset className="chips" aria-invalid={invalid || undefined} aria-describedby={describedBy}>
      <legend>{legend}</legend>
      {options.map(([v, label]) => (
        <label className="chip" key={v}>
          <input type={multi ? "checkbox" : "radio"} name={name} checked={sel.includes(v)}
            onChange={() => onChange(multi ? (sel.includes(v) ? sel.filter((x) => x !== v) : [...sel, v]) : v)} />
          {label}
        </label>
      ))}
    </fieldset>
  );
}
