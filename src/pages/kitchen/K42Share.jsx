// K4.2 · Share privately (after the receipt check). Accepted food only. SMS preview in 3 languages with a real SMS count.
import { Link, Navigate, useNavigate } from "react-router-dom";
import { MessageSquare, Lock, Smartphone, Store, Check } from "lucide-react";
import { Screen, TopBar, Hero, Steps, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, fmtShort, toMin } from "../../core/store.js";
import { useT, translate } from "../../core/prefs.js";
import { activeFor, kitchenById, shareFood, setShareMethod, receiptTotals } from "../../core/flow.js";
import { KITCHEN_ID, KitchenNav } from "./common.jsx";

// GSM-7 (plain English) fits 160 per SMS (153 per part when split); Sinhala/Tamil need Unicode: 70 (67 per part)
export function smsInfo(text) {
  const gsm = /^[A-Za-z0-9 \n.,:;!?'"()@£$¥&%#*+\-/<=>]*$/.test(text);
  const len = [...text].length;
  const parts = gsm ? (len <= 160 ? 1 : Math.ceil(len / 153)) : (len <= 70 ? 1 : Math.ceil(len / 67));
  return { gsm, len, parts };
}

export default function K42Share() {
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const toast = useToast();
  const d = activeFor(s, KITCHEN_ID);
  if (!d || d.status !== "delivered") return <Navigate to="/kitchen" replace />;
  const k = kitchenById(s, KITCHEN_ID);
  const share = s.shares.find((x) => x.donationId === d.id);
  const method = d.shareMethod || "sms";
  const [from, to] = (k.pickupWindow || ["19:30", "20:00"]).map((x) => x);
  const vars = { kitchen: k.name, from: fmtShort(toMin(from)), to: fmtShort(toMin(to)) };
  const { accepted } = receiptTotals(d);

  const send = () => {
    shareFood(d.id, method);
    if (method === "sms") toast(t("k42.sent_toast"), <MessageSquare size={22} aria-hidden />);
    else { toast(t("k42.serve_done"), <Store size={22} aria-hidden />); nav("/kitchen"); }
  };

  return (
    <Screen>
      <TopBar role={t("k.role")} back="/kitchen" />
      <Hero title={t("k42.title")} sub={t("k42.sub")}><Steps current={4} /></Hero>

      <main className="content tight" id="main">
        <div className="row wrap">
          <span className="pill success"><Check size={16} aria-hidden />{t("k5.summary", { a: accepted, r: receiptTotals(d).rejected })}</span>
        </div>

        <fieldset className="radio-list">
          <legend className="visually-hidden">{t("k4.share_q")}</legend>
          <label className="radio"><input type="radio" name="m" checked={method === "serve"} disabled={!!share} onChange={() => setShareMethod(d.id, "serve")} />{t("k4.serve")}</label>
          <label className="radio"><input type="radio" name="m" checked={method === "sms"} disabled={!!share} onChange={() => setShareMethod(d.id, "sms")} />{t("k4.sms")}</label>
        </fieldset>

        {method === "sms" && !share && ["en", "si", "ta"].map((lang) => {
          const text = translate(lang, "sms.offer", vars);
          const info = smsInfo(text);
          const label = lang === "en" ? "English" : lang === "si" ? "සිංහල" : "தமிழ்";
          return (
            <article className="card" key={lang} style={{ padding: 12, gap: 4 }} lang={lang}>
              <span className="row small" style={{ fontWeight: 600, color: "var(--color-brand-text)" }}><MessageSquare size={16} aria-hidden />{label}{lang !== "en" ? " (draft)" : ""}</span>
              <p className="small" style={{ margin: 0 }}>{text}</p>
              <span className="muted small" lang="en">
                {info.gsm ? translate(t.lang, "k42.sms_one", { n: info.len }) : translate(t.lang, "k42.sms_many", { parts: info.parts })}
              </span>
            </article>
          );
        })}

        {share && share.method === "sms" && (
          <section className="card" aria-live="polite">
            <h3>{t("k42.sent_toast")}</h3>
            {share.items.map((it) => (
              <div key={it.itemId} className="kv"><dt>{t(it.food === "rice" ? "food.rice_packet" : "food.bread")}</dt>
                <dd>{t("k42.reserved", { n: it.reserved, total: it.total })}</dd></div>
            ))}
            <p className="muted small" style={{ margin: 0 }}>{t("r4.tonight", { from: fmtTime(toMin(from)), to: fmtTime(toMin(to)) })}</p>
            <Link className="btn secondary" to="/recipient/sms"><Smartphone size={20} aria-hidden />{t("r1.title")} (R1)</Link>
          </section>
        )}

        <div className="note privacy"><Lock size={20} aria-hidden />{t("k42.privacy")}</div>
        {!share && (
          <button className="btn" onClick={send}>
            {method === "sms" ? <><MessageSquare size={20} aria-hidden />{t("k42.send")}</> : <><Check size={20} aria-hidden />{t("k4.serve")}</>}
          </button>
        )}
      </main>
      <KitchenNav />
    </Screen>
  );
}
