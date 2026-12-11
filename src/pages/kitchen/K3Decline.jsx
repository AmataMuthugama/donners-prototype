// K3 · Can't take this: reason, no penalty
import { useState } from "react";
import { useParams, useNavigate, Navigate } from "react-router-dom";
import { Info, CircleAlert } from "lucide-react";
import { Screen, TopBar, Hero, Steps, useToast } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { kitchenDecline } from "../../core/flow.js";
import { KitchenNav } from "./common.jsx";

const REASONS = ["k3.r_storage", "k3.r_closed", "k3.r_toomuch", "k3.r_cantuse", "k3.r_other"];

export default function K3Decline() {
  const { id } = useParams();
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const toast = useToast();
  const [reason, setReason] = useState(REASONS[0]);
  const [other, setOther] = useState("");
  const [tried, setTried] = useState(false);
  const d = s.donations.find((x) => x.id === id);
  if (!d) return <Navigate to="/kitchen" replace />;

  const send = (e) => {
    e.preventDefault();
    setTried(true);
    if (reason === "k3.r_other" && !other.trim()) return;
    const label = reason === "k3.r_other" ? `${t(reason)}: ${other.trim()}` : t(reason);
    kitchenDecline(d.id, t.lang === "en" ? label : `${label} (${reason})`);
    toast(t("k3.declined_toast"));
    nav("/kitchen");
  };

  return (
    <Screen>
      <TopBar role={t("k.role")} back={`/kitchen/offer/${d.id}`} />
      <Hero title={t("k3.title")} sub={t("k3.no_penalty")}><Steps current={1} /></Hero>
      <main className="content" id="main">
        <form onSubmit={send} style={{ display: "grid", gap: 16 }}>
          <fieldset className="radio-list">
            <legend>{t("k3.ask")}</legend>
            {REASONS.map((r) => (
              <label className="radio" key={r}>
                <input type="radio" name="reason" value={r} checked={reason === r} onChange={() => setReason(r)} />
                {t(r)}
              </label>
            ))}
          </fieldset>
          {reason === "k3.r_other" && (
            <div className="field">
              <label htmlFor="other">{t("k3.other_label")}</label>
              <textarea id="other" className="input" rows={3} style={{ paddingTop: 10 }} value={other} onChange={(e) => setOther(e.target.value)}
                aria-invalid={tried && !other.trim()} aria-describedby={tried && !other.trim() ? "other-err" : undefined} />
              {tried && !other.trim() && <span className="error" id="other-err"><CircleAlert size={16} aria-hidden />{t("k3.other_need")}</span>}
            </div>
          )}
          <div className="note"><Info size={20} aria-hidden />{t("k3.next")}</div>
          <button className="btn danger" type="submit">{t("k3.send")}</button>
          <button className="btn secondary" type="button" onClick={() => nav(`/kitchen/offer/${d.id}`)}>{t("k3.go_back")}</button>
        </form>
      </main>
      <KitchenNav />
    </Screen>
  );
}
