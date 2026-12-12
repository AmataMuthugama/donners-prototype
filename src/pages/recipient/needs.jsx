// "My food needs": allergies saved ONLY on this phone (prefs, never in the shared store). Spec: no recipient
// accounts or names; health details never leave the device. Food cards warn, but never hide food: she decides.
import { useState } from "react";
import { TriangleAlert, Lock, Check, HeartPulse } from "lucide-react";
import { Sheet, useToast } from "../../components/Shell.jsx";
import { usePrefs, setPrefs, useT } from "../../core/prefs.js";

export const NEEDS = ["gluten", "milk", "egg", "nuts", "seafood", "soy"];

export function useNeeds() { return usePrefs().needs || []; }

export function clashes(it, needs) { return (it.allergens || []).filter((a) => needs.includes(a)); }

export function NeedsWarning({ it }) {
  const t = useT();
  const needs = useNeeds();
  const c = clashes(it, needs);
  if (!c.length) return null;
  return (
    <span className="warn-line" role="note">
      <TriangleAlert size={16} aria-hidden />{t("r.warn", { list: c.map((a) => t("r.a_" + a)).join(", ") })}
    </span>
  );
}

export function NeedsButton() {
  const t = useT();
  const needs = useNeeds();
  const [open, setOpen] = useState(false);
  return (
    <>
      <button className="hero-btn" onClick={() => setOpen(true)} aria-haspopup="dialog">
        <HeartPulse size={18} aria-hidden />{t("r.needs")}{needs.length ? ` · ${t("r.needs_count", { n: needs.length })}` : ""}
      </button>
      {open && <NeedsSheet onClose={() => setOpen(false)} />}
    </>
  );
}

// Tester K-01 (12 Dec) asked for "a place to add my allergies" and missed the button in the header.
// So the Food list asks once, right where the food is, until needs are set.
export function NeedsHint() {
  const t = useT();
  const needs = useNeeds();
  const [open, setOpen] = useState(false);
  if (needs.length) return null;
  return (
    <div className="note">
      <HeartPulse size={20} aria-hidden />
      <span style={{ display: "grid", gap: 6 }}>
        <span>{t("r2.needs_hint")}</span>
        <button className="btn secondary" style={{ width: "auto", justifySelf: "start", minHeight: 44 }} onClick={() => setOpen(true)} aria-haspopup="dialog">{t("r.needs")}</button>
      </span>
      {open && <NeedsSheet onClose={() => setOpen(false)} />}
    </div>
  );
}

function NeedsSheet({ onClose }) {
  const t = useT();
  const toast = useToast();
  const [sel, setSel] = useState(useNeeds());
  const toggle = (a) => setSel((x) => (x.includes(a) ? x.filter((y) => y !== a) : [...x, a]));
  const save = (e) => { e.preventDefault(); setPrefs({ needs: sel }); toast(t("r.needs_saved"), <Lock size={22} aria-hidden />); onClose(); };
  return (
    <Sheet title={t("r.needs")} sub={t("r.needs_sub")} onClose={onClose}>
      <form onSubmit={save} style={{ display: "grid", gap: 12 }}>
        <fieldset className="radio-list">
          <legend className="visually-hidden">{t("r.needs")}</legend>
          {NEEDS.map((a) => (
            <label className="radio" key={a}><input type="checkbox" checked={sel.includes(a)} onChange={() => toggle(a)} />{t("r.a_" + a)}</label>
          ))}
        </fieldset>
        <div className="note privacy"><Lock size={20} aria-hidden />{t("r.needs_private")}</div>
        <button className="btn" type="submit"><Check size={20} aria-hidden />{t("r.needs_save")}</button>
        <button className="btn secondary" type="button" onClick={onClose}>{t("common.close")}</button>
      </form>
    </Sheet>
  );
}
