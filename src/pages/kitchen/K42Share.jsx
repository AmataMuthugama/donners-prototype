// K4.2 · Share (after the receipt check). Accepted food only.
// "Text families on our list": SMS preview in 3 languages with a real SMS count. "Serve it here tonight": no SMS.
import { Link, Navigate } from "react-router-dom";
import { MessageSquare, Lock, Smartphone, Store, Check, House, CircleCheck, Ticket, UserPlus, Minus, Plus, Users } from "lucide-react";
import { Screen, TopBar, Hero, Steps, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, fmtShort, toMin } from "../../core/store.js";
import { useState } from "react";
import { useT, translate } from "../../core/prefs.js";
import { Sheet } from "../../components/Shell.jsx";
import { activeFor, kitchenById, shareFood, setShareMethod, receiptMeals, pickupsFor, markCollected, reserve, itemLeft } from "../../core/flow.js";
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
  const toast = useToast();
  // the most recent delivered donation of this kitchen (stays visible after sharing)
  const d = activeFor(s, KITCHEN_ID) || [...s.donations].reverse().find((x) => x.match?.kitchenId === KITCHEN_ID && x.status === "delivered");
  if (!d || d.status !== "delivered") return <Navigate to="/kitchen" replace />;
  const k = kitchenById(s, KITCHEN_ID);
  const share = s.shares.find((x) => x.donationId === d.id);
  const method = share ? share.method : (d.shareMethod || "sms");
  const [from, to] = k.pickupWindow || ["19:30", "20:00"];
  const vars = { kitchen: k.name, from: fmtShort(toMin(from)), to: fmtShort(toMin(to)) };
  const rm = receiptMeals(d);

  const send = () => {
    shareFood(d.id, method);
    // Tester S-01 sent the SMS in airplane mode and was told it was sent. Offline, it waits.
    toast(method === "sms" ? t(s.offline ? "k42.queued_toast" : "k42.sent_toast", { n: k.smsListSize || 50 }) : t("k42.serve_done"), method === "sms" ? <MessageSquare size={22} aria-hidden /> : <Store size={22} aria-hidden />);
  };

  return (
    <Screen>
      <TopBar role={t("k.role")} back="/kitchen" />
      <Hero title={method === "sms" ? t("k42.title") : t("k4.serve")} sub={method === "sms" ? t("k42.sub") : t("k4.serve_help")}><Steps current={4} /></Hero>

      <main className="content tight" id="main">
        <span className="pill success"><CircleCheck size={16} aria-hidden />{t("k1.done_line", { meals: rm.meals, extras: rm.extras.reduce((a, x) => a + x.qty, 0), how: share ? (method === "sms" ? t("k1.how_sms") : t("k1.how_served")) : t("k1.how_notyet") })}</span>

        {!share && (
          <fieldset className="radio-list">
            <legend className="visually-hidden">{t("k4.share_q")}</legend>
            <label className="radio"><input type="radio" name="m" checked={method === "serve"} onChange={() => setShareMethod(d.id, "serve")} />
              <span>{t("k4.serve")}<span className="help">{t("k4.serve_help")}</span></span></label>
            <label className="radio"><input type="radio" name="m" checked={method === "sms"} onChange={() => setShareMethod(d.id, "sms")} />
              <span>{t("k4.sms")}<span className="help">{t("k4.sms_note")}</span></span></label>
          </fieldset>
        )}

        {method === "sms" && !share && (
          <div className="note"><Users size={20} aria-hidden /><span>{t("k42.families", { n: k.smsListSize || 50 })}<br /><span className="muted small">{t("k42.join_how")}</span></span></div>
        )}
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

        {method === "serve" && !share && (
          <div className="card"><p style={{ margin: 0 }}>{t("k42.serve_text")}</p></div>
        )}

        {share && share.method === "sms" && (
          <section className="card" aria-live="polite">
            <h2>{t(s.offline ? "k42.queued_toast" : "k42.sent_toast", { n: k.smsListSize || 50 })}</h2>
            <dl style={{ margin: 0, display: "grid", gap: 6 }}>{share.items.map((it) => (
              <div key={it.itemId} className="kv"><dt>{t(it.food === "rice" ? "food.rice_packet" : "food.bread")}</dt>
                <dd>{t("k42.reserved", { n: it.reserved, total: it.total })}</dd></div>
            ))}</dl>
            <p className="muted small" style={{ margin: 0 }}>{t("r4.tonight", { from: fmtTime(toMin(from)), to: fmtTime(toMin(to)) })}</p>
            <Link className="btn secondary" to="/recipient/sms"><Smartphone size={20} aria-hidden />{t("r1.title")} (R1)</Link>
          </section>
        )}
        {share && share.method === "sms" && <PickupsCard share={share} />}
        {share && share.method === "serve" && (
          <div className="card"><p style={{ margin: 0 }}>{t("k42.serve_done")}</p></div>
        )}

        {method === "sms" && <div className="note privacy"><Lock size={20} aria-hidden />{t("k42.privacy")}</div>}
        {!share ? (
          <button className="btn" onClick={send}>
            {method === "sms" ? <><MessageSquare size={20} aria-hidden />{t("k42.send", { n: k.smsListSize || 50 })}</> : <><Check size={20} aria-hidden />{t("k4.serve")}</>}
          </button>
        ) : (
          <Link className="btn" to="/kitchen"><House size={20} aria-hidden />{t("k42.back_home")}</Link>
        )}
      </main>
      <KitchenNav />
    </Screen>
  );
}

// Pickups tonight: codes only, never names. Used on K4.2 and on the Today tab (tester K-01: the list was hard to find).
export function PickupsCard({ share }) {
  const s = useDB();
  const t = useT();
  const toast = useToast();
  const [walkIn, setWalkIn] = useState(false);
  const list = pickupsFor(s, share.id);
  const done = list.filter((r) => r.collected).reduce((a, r) => a + r.reserved, 0);
  const all = list.reduce((a, r) => a + r.reserved, 0);
  return (
    <section className="card" aria-labelledby="pickups">
      <h2 id="pickups" className="row"><Ticket size={18} color="var(--color-brand-text)" aria-hidden />{t("k42.pickups")}</h2>
      <p className="muted small" style={{ margin: 0 }}>{list.length ? t("k1.done_collected", { c: done, r: all }) + " · " : ""}{t("k42.pickups_help")}</p>
      {list.length === 0 && <p className="small" style={{ margin: 0 }}>{t("k42.pickups_none")}</p>}
      <ul className="pickups">
        {list.map((r) => {
          const what = r.items.map((x) => { const it = share.items.find((y) => y.itemId === x.itemId); return t((it && it.food === "rice" ? "food.rice" : "food.bread") + (x.n === 1 ? "_1" : "_n"), { n: x.n }); }).join(" + ");
          return (
            <li key={r.code}>
              <span className="code-chip" aria-label={t("k42.code", { code: r.code })}>{r.code}</span>
              <span className="grow small"><strong>{what}</strong><br />
                <span className="muted">{t("k42.via_" + (r.via || "sms"))}</span></span>
              {r.collected
                ? <span className="pill success"><CircleCheck size={16} aria-hidden />{t("k42.collected")}</span>
                : <button className="btn" style={{ width: "auto", minHeight: 44 }} onClick={() => { markCollected(r.code); toast(t(r.via === "sms" ? "k42.collected_sms_toast" : "k42.collected_toast", { code: r.code })); }}>{t("k42.mark")}</button>}
            </li>
          );
        })}
      </ul>
      <button className="btn secondary" onClick={() => setWalkIn(true)}><UserPlus size={18} aria-hidden />{t("k42.walkin")}</button>
      {walkIn && <WalkInSheet share={share} onClose={() => setWalkIn(false)} />}
    </section>
  );
}

// Someone without a phone calls or walks in: kitchen staff reserve for them and tell them the code
function WalkInSheet({ share, onClose }) {
  const t = useT();
  const toast = useToast();
  const items = share.items.filter((x) => itemLeft(x) > 0);
  const [itemId, setItemId] = useState(items[0] ? items[0].itemId : null);
  const it = items.find((x) => x.itemId === itemId);
  const max = it ? Math.min(share.perHousehold || 3, itemLeft(it)) : 0;
  const [n, setN] = useState(1);
  const count = Math.min(n, max);
  const save = () => {
    if (!it || count < 1) return;
    const code = reserve(share.id, it.itemId, count, "kitchen", "si", false);
    if (code) toast(t("k42.walkin_done", { code }));
    onClose();
  };
  return (
    <Sheet title={t("k42.walkin")} sub={t("k42.walkin_help")} onClose={onClose}>
      {items.length === 0 ? <p style={{ margin: 0 }}>{t("sms.none_left")}</p> : (
        <>
          <fieldset className="radio-list">
            <legend style={{ fontSize: "var(--fs-small)" }}>{t("r4.food")}</legend>
            {items.map((x) => (
              <label className="radio" key={x.itemId}><input type="radio" name="wi" checked={itemId === x.itemId} onChange={() => setItemId(x.itemId)} />
                {t(x.food === "rice" ? "food.rice_packet" : "food.bread")} · {t("r2.left", { n: itemLeft(x) })}</label>
            ))}
          </fieldset>
          <div className="stepper" role="group" aria-labelledby="wi-n">
            <span className="label" id="wi-n">{t("r3.packets")}</span>
            <button type="button" onClick={() => setN(Math.max(1, count - 1))} disabled={count <= 1} aria-label={t("r3.packets") + " -1"}><Minus size={20} aria-hidden /></button>
            <output aria-live="polite">{count}</output>
            <button type="button" onClick={() => setN(Math.min(max, count + 1))} disabled={count >= max} aria-label={t("r3.packets") + " +1"}><Plus size={20} aria-hidden /></button>
          </div>
          <button className="btn" onClick={save} disabled={count < 1}><Check size={20} aria-hidden />{count === 1 ? t("k42.walkin_save_1") : t("k42.walkin_save", { n: count })}</button>
        </>
      )}
      <button className="btn secondary" onClick={onClose}>{t("common.close")}</button>
    </Sheet>
  );
}
