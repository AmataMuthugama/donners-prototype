// D4 · List food 3/4: collection (saved address, pickup window, contact). Exact address is shown to a volunteer only after they accept.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Lock, CircleAlert } from "lucide-react";
import { useDB } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import ListShell, { Chips } from "./ListShell.jsx";
import { useDraft, setDraft, slNowMin } from "./logic.js";

const toHHMM = (min) => `${String(Math.floor(min / 60) % 24).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
const roundUp = (min) => Math.ceil(min / 5) * 5;

export default function D4Collection() {
  const t = useT();
  const s = useDB();
  const nav = useNavigate();
  const draft = useDraft();
  const [tried, setTried] = useState(false);
  const p = draft?.pickup || {};
  const set = (patch) => setDraft({ pickup: { ...p, ...patch } });
  const [ready, setReady] = useState(null);
  const pick = (k) => { setReady(k); const start = roundUp(slNowMin()) + (k === "in30" ? 30 : k === "in60" ? 60 : 0); set({ from: toHHMM(start), to: toHHMM(start + 45) }); };
  const windowBad = p.from && p.to && p.to <= p.from;
  const missing = !p.address?.trim() || !p.from || !p.to || !p.contact?.trim();
  const next = () => { setTried(true); if (!missing && !windowBad) nav("/donor/list/4"); };

  return (
    <ListShell step={3} title={t("d4.title")} sub={t("d4.sub")} back="/donor/list/2" next={next} nextLabel={t("d4.next")}>
      <section className="card" aria-label={t("d4.address")}>
        <div className="field">
          <label htmlFor="addr">{t("d4.address")}</label>
          <div className="row"><MapPin size={20} color="var(--color-brand-text)" aria-hidden />
            <input id="addr" className="input grow" value={p.address || ""} aria-invalid={tried && !p.address?.trim()} onChange={(e) => set({ address: e.target.value })} /></div>
        </div>
        <p className="note privacy"><Lock size={18} aria-hidden /><span>{t("d4.lock", { area: p.area || "Dehiwala" })}</span></p>
      </section>
      <section className="card" aria-label={t("d4.window")}>
        <Chips legend={t("d4.ready")} name="ready" value={ready}
          options={[["now", t("d4.ready_now")], ["in30", t("d4.in30")], ["in60", t("d4.in60")]]} onChange={pick} />
        <div className="two">
          <div className="field"><label htmlFor="from">{t("d4.from")}</label>
            <input id="from" type="time" className="input" value={p.from || ""} aria-invalid={tried && (!p.from || windowBad)} onChange={(e) => set({ from: e.target.value })} /></div>
          <div className="field"><label htmlFor="to">{t("d4.to")}</label>
            <input id="to" type="time" className="input" value={p.to || ""} aria-invalid={tried && (!p.to || windowBad)} onChange={(e) => set({ to: e.target.value })} /></div>
        </div>
        {windowBad && <span className="field"><span className="error"><CircleAlert size={16} aria-hidden />{t("d4.window_err")}</span></span>}
      </section>
      <section className="card" aria-label={t("d4.contact")}>
        <div className="field"><label htmlFor="contact">{t("d4.contact")}</label>
          <input id="contact" className="input" value={p.contact || ""} aria-invalid={tried && !p.contact?.trim()} onChange={(e) => set({ contact: e.target.value })} /></div>
        <Chips legend={t("d4.method")} name="method" value={p.method}
          options={[["call", t("d4.m_call")], ["sms", t("d4.m_sms")], ["whatsapp", t("d4.m_whatsapp")]]} onChange={(v) => set({ method: v })} />
      </section>
      {tried && missing && <p className="field" role="alert" style={{ margin: 0 }}><span className="error"><CircleAlert size={16} aria-hidden />{t("d4.need")}</span></p>}
    </ListShell>
  );
}
