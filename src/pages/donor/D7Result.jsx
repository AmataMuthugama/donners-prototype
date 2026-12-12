// D7 · Food check result when it did not pass: Blocked (E1, with the reason and what to do instead)
// or Information needed (E2, the empty field shown here so the donor fixes it and checks again)
import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { X, Check, CircleAlert, Lightbulb } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { ruleKey } from "../../core/rules.js";
import { storyDonation, reopenDraft, useDraft, setItem, submitListing, dropBlockedAndResubmit } from "./logic.js";
import { itemLine, Note } from "./common.jsx";

const TIME_FIELDS = ["preparedAt", "holdingSince"];

export default function D7Result() {
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const toast = useToast();
  const d = storyDonation(s);
  const draft = useDraft();
  const [tried, setTried] = useState(false);
  useEffect(() => { if (d && (d.status === "blocked" || d.status === "info_needed")) reopenDraft(d); }, [d]);
  if (!d || !(d.status === "blocked" || d.status === "info_needed")) return <Navigate to="/donor" replace />;

  const results = d.ruleResults || [];
  // The coordinator's human check (C2) can also say "not eligible" or ask for information, in their own words
  const isBlocked = (r) => r.result === "blocked" || r.decision === "blocked";
  const blocked = results.filter(isBlocked);
  const info = results.filter((r) => r.result === "info_needed" && !isBlocked(r));
  const others = results.filter((r) => (r.result === "pass" || r.result === "human_check") && !isBlocked(r));
  const fieldsOf = (r) => (r.fields?.length ? r.fields : d.infoRequest?.itemId === r.itemId && d.infoRequest.field ? [d.infoRequest.field] : []);
  const itemOf = (id) => d.items.find((x) => x.id === id);
  const draftIdx = (id) => (draft?.items || []).findIndex((x) => x.id === id);
  const after = (status) => {
    if (status === "info_needed" || status === "blocked") { setTried(true); return; }
    toast(status === "submitted" ? t("d5.sent_wait") : t("d5.sent_ok"));
    nav("/donor/track");
  };
  const fixAgain = () => after(submitListing());

  if (d.status === "blocked") {
    return (
      <Screen>
        <TopBar role={t("d.role")} back="/donor" />
        <Hero title={blocked.length === 1 ? t("d7.blocked_1") : t("d7.blocked_n", { n: blocked.length })}
          sub={`${t("d7.eyebrow")} · ${others.length ? t("d7.blocked_sub") : t("d7.blocked_sub_none")}`} />
        <main className="content tight" id="main">
          {blocked.map((r) => (
            <section key={r.itemId} className="card blocked" aria-label={itemLine(t, itemOf(r.itemId))}>
              <span className="pill error"><X size={14} aria-hidden />{t("d.st_blocked")}</span>
              <h2>{itemLine(t, itemOf(r.itemId))}</h2>
              <p style={{ margin: 0 }}>{r.decision === "blocked" ? t("d7.coord_said", { note: r.note || d.blockReason || "" }) : t(ruleKey(r), r.vars)}</p>
              {itemOf(r.itemId)?.category === "cooked" && <Note>{t("d7.rule")}</Note>}
              <div className="instead">
                <strong><Lightbulb size={18} aria-hidden />{t("rule.instead_title")}</strong>
                <ul><li>{t("rule.instead1")}</li><li>{r.code === "damaged" ? t("rule.instead_pack") : t("rule.instead2")}</li></ul>
              </div>
            </section>
          ))}
          {others.map((r) => (
            <section key={r.itemId} className="card spread" style={{ display: "flex" }}>
              <strong className="grow">{itemLine(t, itemOf(r.itemId))}</strong>
              <span className="pill success"><Check size={14} aria-hidden />{t("d7.can_share")}</span>
            </section>
          ))}
          {others.length > 0 && <button className="btn" onClick={() => after(dropBlockedAndResubmit(results))}>{t("d7.send_others")}</button>}
          <button className="btn secondary" onClick={() => nav("/donor/list/2")}>{t("d7.change")}</button>
          <Note>{t("d7.thanks")}</Note>
        </main>
      </Screen>
    );
  }

  // Information needed (E2)
  const nMissing = Math.max(1, info.reduce((a, r) => a + fieldsOf(r).length, 0));
  return (
    <Screen>
      <TopBar role={t("d.role")} back="/donor" />
      <Hero title={nMissing === 1 ? t("d7.info_1") : t("d7.info_n", { n: nMissing })} sub={`${t("d7.eyebrow")} · ${t("d7.info_sub")}`} />
      <main className="content tight" id="main">
        {info.map((r) => {
          const i = draftIdx(r.itemId);
          const it = draft?.items?.[i];
          if (!it) return null;
          return (
            <section key={r.itemId} className="card warn" aria-label={itemLine(t, it)}>
              <span className="pill warning"><CircleAlert size={14} aria-hidden />{t("d.st_info_needed")}</span>
              <h2>{itemLine(t, it)}</h2>
              {r.reviewer === "Coordinator" && r.note && <p style={{ margin: 0 }}>{t("d7.coord_asks", { note: r.note })}</p>}
              {r.reviewer === "Coordinator" && !fieldsOf(r).some((f) => TIME_FIELDS.includes(f) || f === "tempC" || f === "tempMeasured") &&
                <button className="link-btn" onClick={() => nav("/donor/list/2")}>{t("d7.change")}</button>}
              {fieldsOf(r).map((f) => {
                const empty = f === "tempMeasured" ? !it.tempMeasured : !it[f];
                const errId = `err-${r.itemId}-${f}`;
                if (TIME_FIELDS.includes(f)) {
                  return (
                    <div className="field" key={f}>
                      <label htmlFor={`fix-${r.itemId}-${f}`}>{f === "preparedAt" ? t("d3.prepared") : t("d3.since")}</label>
                      <input id={`fix-${r.itemId}-${f}`} type="time" className="input" value={it[f] || ""} aria-invalid={empty} aria-describedby={empty ? errId : undefined}
                        onChange={(e) => setItem(i, { [f]: e.target.value })} />
                      {empty && <span className="error" id={errId}><CircleAlert size={16} aria-hidden />{t("rule.missing", { list: t("f." + f.toLowerCase()) })}</span>}
                    </div>
                  );
                }
                if (f === "tempC") {
                  return (
                    <div className="field" key={f}>
                      <label htmlFor={`fix-${r.itemId}-t`}>{t("d3.temp")}</label>
                      <input id={`fix-${r.itemId}-t`} className="input" inputMode="numeric" value={it.tempC ?? ""} aria-invalid={empty}
                        onChange={(e) => setItem(i, { tempC: e.target.value.replace(/[^\d.-]/g, "") })} />
                    </div>
                  );
                }
                if (f === "tempMeasured") {
                  return (
                    <label className="check-row" key={f}>
                      <input type="checkbox" checked={!!it.tempMeasured} onChange={(e) => setItem(i, { tempMeasured: e.target.checked })} />
                      {t("d3.measured")}
                    </label>
                  );
                }
                return <p key={f} className="small" style={{ margin: 0 }}>{t("rule.missing", { list: t("f." + f.toLowerCase()) })} · <button className="link-btn" onClick={() => nav("/donor/list/1")}>{t("d5.edit")}</button></p>;
              })}
            </section>
          );
        })}
        {others.map((r) => (
          <section key={r.itemId} className="card spread" style={{ display: "flex" }}>
            <strong className="grow">{itemLine(t, itemOf(r.itemId))}</strong>
            <span className="pill success"><Check size={14} aria-hidden />{t("d7.passed")}</span>
          </section>
        ))}
        {tried && <p className="field" role="alert" style={{ margin: 0 }}><span className="error"><CircleAlert size={16} aria-hidden />{t("coach.missing")}</span></p>}
        <button className="btn" onClick={fixAgain} disabled={!draft}>{t("d7.fix")}</button>
        <Note>{t("d7.saved")}</Note>
      </main>
    </Screen>
  );
}
