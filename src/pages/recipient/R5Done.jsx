// R5 · Did you get it? Yes / report a problem privately (only the coordinator sees it).
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Check, Lock } from "lucide-react";
import { Screen, TopBar, Hero, ReadAloud, useToast } from "../../components/Shell.jsx";
import { useT } from "../../core/prefs.js";
import { myCode, reportProblem, confirmReceived } from "../../core/flow.js";
import { RecipientNav } from "./common.jsx";

const PROBLEMS = ["r5.p_missing", "r5.p_unsafe", "r5.p_other"];

export default function R5Done() {
  const t = useT();
  const nav = useNavigate();
  const toast = useToast();
  const [problem, setProblem] = useState(PROBLEMS[0]);
  const [sent, setSent] = useState(false);
  const [reporting, setReporting] = useState(false);

  const yes = () => { const c = myCode(); if (c) confirmReceived(c); toast(t("r5.thanks")); nav("/recipient"); };
  const send = (e) => {
    e.preventDefault();
    reportProblem(myCode(), t.lang === "en" ? t(problem) : `${t(problem)} (${problem})`);
    setSent(true);
    toast(t("r5.sent_toast"), <Lock size={22} aria-hidden />);
  };

  return (
    <Screen>
      <TopBar role={t("r.role")} back="/recipient/code" />
      <Hero title={t("r5.title")}><ReadAloud text={`${t("r5.title")} ${t("r5.yes")}. ${t("r5.report")}. ${t("r5.privacy")}`} /></Hero>
      <main className="content" id="main">
        <button className="btn" onClick={yes}><Check size={20} aria-hidden />{t("r5.yes")}</button>
        <button className="btn secondary" aria-expanded={reporting} aria-controls="problem-form"
          onClick={() => { setReporting(true); setTimeout(() => document.getElementById("problem-form")?.querySelector("input")?.focus(), 50); }}>{t("r5.report")}</button>

        {reporting && <form className="card" id="problem-form" onSubmit={send}>
          <fieldset className="radio-list">
            <legend>{t("r5.what")}</legend>
            {PROBLEMS.map((p) => (
              <label className="radio" key={p}>
                <input type="radio" name="problem" checked={problem === p} onChange={() => setProblem(p)} disabled={sent} />
                {t(p)}
              </label>
            ))}
          </fieldset>
          <button className="btn" type="submit" disabled={sent}>{sent ? <><Check size={20} aria-hidden />{t("r5.sent_toast")}</> : t("r5.send")}</button>
        </form>}

        <div className="note privacy"><Lock size={20} aria-hidden />{t("r5.privacy")}</div>
      </main>
      <RecipientNav />
    </Screen>
  );
}
