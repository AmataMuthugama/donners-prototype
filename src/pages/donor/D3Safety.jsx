// D3 · List food 2/4: food safety per item, with the live safety coach (same fixed rules as the food check)
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useDB, fmtTime, fmtLeft } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { HOLDING } from "../../core/rules.js";
import ListShell, { Chips } from "./ListShell.jsx";
import { useDraft, setItem, liveCheck, ALLERGENS, slNowMin, minToHHMM } from "./logic.js";
import { Clock, ShieldCheck } from "lucide-react";
import { RuleLine, Note, itemLine } from "./common.jsx";


function TimeField({ id, label, value, onChange }) {
  const t = useT();
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      <div className="row">
        <input id={id} type="time" className="input grow" value={value} onChange={(e) => onChange(e.target.value)} />
        <button type="button" className="btn secondary" style={{ width: "auto", minWidth: 64 }} onClick={() => onChange(minToHHMM(slNowMin()))}
          aria-label={`${label}: ${t("d3.now")}`}>{t("d3.now")}</button>
      </div>
    </div>
  );
}

export default function D3Safety() {
  const t = useT();
  const s = useDB();
  const nav = useNavigate();
  const draft = useDraft();
  const items = draft?.items || [];
  // Re-check every 30 s so "time left" and the 2-hour limit stay current while the donor types
  const [, tick] = useState(0);
  useEffect(() => { const id = setInterval(() => tick((n) => n + 1), 30000); return () => clearInterval(id); }, []);
  const check = liveCheck(s, items);
  const anyCooked = items.some((it) => it.category === "cooked");
  const holdLabel = { hot: "d3.hot", chilled: "d3.chilled", room: "d3.room", other: "d3.other" };

  return (
    <ListShell step={2} title={t("d3.title")} sub={t("d3.sub")} back="/donor/list/1" next={() => nav("/donor/list/3")} nextLabel={t("d3.next")}>
      <p className="pill info" style={{ margin: 0, width: "fit-content" }}><Clock size={14} aria-hidden /> {t("d3.sl_time", { time: fmtTime(check.nowMin) })}</p>
      {draft?.repeated && <Note>{t("d3.repeat_note")}</Note>}
      {anyCooked && (
        <section className="card safety-rules" aria-labelledby="rules-h">
          <h2 id="rules-h" className="row" style={{ fontSize: "var(--fs-body)", margin: 0 }}><ShieldCheck size={18} aria-hidden /> {t("d3.rules_title")}</h2>
          <ul>
            <li>{t("d3.rule_cooked")}</li>
            <li>{t("d3.rule_2h")}</li>
            <li>{t("d3.rule_room")}</li>
            <li>{t("d3.rule_other")}</li>
          </ul>
        </section>
      )}
      {items.map((it, i) => {
        const r = check.results[i];
        const cooked = it.category === "cooked";
        const needsTemp = cooked && (it.holding === "hot" || it.holding === "chilled");
        return (
          <section key={it.id} className={"card " + (r?.result === "blocked" ? "blocked" : "")} aria-label={itemLine(t, it)}>
            <h2>{itemLine(t, it)}</h2>
            {(cooked || it.category === "bakery") && (
              <div className="stack">
                <TimeField id={`prep-${i}`} label={t("d3.prepared")} value={it.preparedAt}
                  onChange={(v) => setItem(i, { preparedAt: v, holdingSince: it.holdingSince || v })} />
                {cooked && <TimeField id={`since-${i}`} label={t("d3.since")} value={it.holdingSince} onChange={(v) => setItem(i, { holdingSince: v })} />}
              </div>
            )}
            <Chips legend={t("d3.holding")} name={`hold-${i}`} value={it.holding}
              options={HOLDING.map((h) => [h, t(holdLabel[h])])} onChange={(v) => setItem(i, { holding: v })} />
            {needsTemp && (
              <div className="two">
                <div className="field">
                  <label htmlFor={`temp-${i}`}>{t("d3.temp")}</label>
                  <input id={`temp-${i}`} className="input" inputMode="numeric" value={it.tempC}
                    onChange={(e) => setItem(i, { tempC: e.target.value.replace(/[^\d.-]/g, "").slice(0, 5) })} />
                </div>
                <label className="check-row" style={{ alignSelf: "center" }}>
                  <input type="checkbox" checked={!!it.tempMeasured} onChange={(e) => setItem(i, { tempMeasured: e.target.checked })} />
                  {t("d3.measured")}
                </label>
              </div>
            )}
            <Chips legend={t("d3.allergens")} name={`all-${i}`} multi
              value={it.noneDeclared ? ["none"] : it.allergens}
              options={[["none", t("common.none")], ...ALLERGENS.map((a) => [a, t("r.a_" + a)])]}
              onChange={(v) => {
                const pickedNone = v.includes("none") && !it.noneDeclared;
                setItem(i, pickedNone ? { allergens: [], noneDeclared: true } : { allergens: v.filter((x) => x !== "none"), noneDeclared: false });
              }} />
            <RuleLine r={r} />
            {cooked && r && r.safeByMin != null && r.result !== "blocked" && r.result !== "info_needed" && (
              <p className="small" style={{ margin: 0 }}><Clock size={14} aria-hidden style={{ verticalAlign: "-2px" }} /> {t("d3.left", { time: fmtTime(r.safeByMin), since: fmtTime(r.safeByMin - 120), left: fmtLeft(r.safeByMin - check.nowMin) })}</p>
            )}
            {r?.result === "blocked" && (
              <div className="instead">
                <strong>{t("rule.instead_title")}</strong>
                <ul><li>{t("rule.instead1")}</li><li>{r.code === "damaged" ? t("rule.instead_pack") : t("rule.instead2")}</li></ul>
              </div>
            )}
          </section>
        );
      })}
      <Note>{t("common.rule_note")}. {t("d3.ai_note")}</Note>
    </ListShell>
  );
}
