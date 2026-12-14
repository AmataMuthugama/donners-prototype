// D5 · List food 4/4: check and submit. Submit runs the food check (core/rules.js).
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Check, X, CircleAlert } from "lucide-react";
import { useDB, fmtRange } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { useToast } from "../../components/Shell.jsx";
import ListShell from "./ListShell.jsx";
import { useDraft, setDraft, liveCheck, submitListing } from "./logic.js";
import { itemLine, allergenList, SafeBy, Note } from "./common.jsx";

export default function D5Review() {
  const t = useT();
  const s = useDB();
  const nav = useNavigate();
  const toast = useToast();
  const draft = useDraft();
  const [tried, setTried] = useState(false);
  const items = draft?.items || [];
  const check = liveCheck(s, items);
  const p = draft?.pickup || {};
  const cooked = items.some((it) => it.category === "cooked");
  const kept = (it) => it.holding === "hot" || it.holding === "chilled" ? t("d5.kept_" + it.holding, { t: it.tempC || "?" }) : it.holding ? t("d5.kept_" + it.holding) : "";
  const method = p.method ? t("d4.m_" + p.method) : "";

  const submit = () => {
    setTried(true);
    if (!draft.declared) return;
    const status = submitListing();
    if (status === "info_needed" || status === "blocked") { nav("/donor/result"); return; }
    toast(status === "submitted" ? t("d5.sent_wait") : t("d5.sent_ok"));
    nav("/donor/track");
  };

  return (
    <ListShell step={4} title={t("d5.title")} sub={t("d5.sub")} back="/donor/list/3" next={submit} nextLabel={t("d5.submit")}>
      <section className="card" aria-label={t("d5.food")}>
        <div className="spread"><span className="small muted" style={{ fontWeight: 600 }}>{t("d5.food")}</span><Link className="link-btn" to="/donor/list/1">{t("d5.edit")}</Link></div>
        {items.map((it, i) => {
          const r = check.results[i];
          const ok = r.result === "pass" || r.result === "human_check";
          return (
            <div className="spread" key={it.id}>
              <span className="grow"><strong>{itemLine(t, it)}</strong><br />
                <span className="small muted">{[kept(it), it.allergens?.length ? t("d5.contains", { list: allergenList(t, it.allergens) }) : ""].filter(Boolean).join(" · ")}</span></span>
              <span className={"pill " + (ok ? "success" : r.result === "blocked" ? "error" : "warning")}>
                {ok ? <Check size={14} aria-hidden /> : r.result === "blocked" ? <X size={14} aria-hidden /> : <CircleAlert size={14} aria-hidden />}
                {ok ? t("d5.safe") : r.result === "blocked" ? t("d5.no") : t("d5.fix")}
              </span>
            </div>
          );
        })}
      </section>
      <section className="card" aria-label={t("d5.pickup")}>
        <div className="spread"><span className="small muted" style={{ fontWeight: 600 }}>{t("d5.pickup")}</span><Link className="link-btn" to="/donor/list/3">{t("d5.edit")}</Link></div>
        <strong>{p.address}</strong>
        <span className="small muted">{p.from && p.to ? t("d5.window", { range: fmtRange(p.from, p.to), contact: p.contact || "", method }) : ""}</span>
      </section>
      {cooked && check.safeBy !== "23:59" && (
        <div className="card" style={{ gap: 6 }}>
          <SafeBy safeBy={check.safeBy} />
          <span className="small muted">{t("d5.safeby_note")}</span>
          <span className="small muted">{t("d5.demo_clock")}</span>
        </div>
      )}
      {cooked && <Note>{t("d5.human")}</Note>}
      <section className="card">
        <label className="check-row">
          <input type="checkbox" checked={!!draft?.declared} aria-invalid={tried && !draft?.declared} aria-describedby={tried && !draft?.declared ? "declare-err" : undefined}
            onChange={(e) => setDraft({ declared: e.target.checked })} />
          {t("d5.declare")}
        </label>
        {tried && !draft?.declared && <span className="field" id="declare-err"><span className="error"><CircleAlert size={16} aria-hidden />{t("d5.declare_err")}</span></span>}
      </section>
    </ListShell>
  );
}
