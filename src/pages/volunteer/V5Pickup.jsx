// V5 · Pickup checklist. The exact address is shown only now, after accepting.
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { MapPin, Lock, Phone } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { confirmPickup, isHot, donorOf } from "./logic.js";
import { useMe, Timer } from "./common.jsx";
import { useT } from "../../core/prefs.js";
import { itemName } from "../kitchen/common.jsx";

function checklist(d, t) {
  const list = d.items.map((i) => [`count-${i.id}`, t("v5.counted", { n: i.qty, food: itemName(t, i).toLowerCase() })]);
  if (isHot(d)) list.push(["hot", t("v5.hot60")]);
  list.push(["bag", isHot(d) ? t("v5.bag_closed") : t("v5.packed")]);
  return list;
}

export default function V5Pickup() {
  const s = useDB();
  const t = useT();
  const me = useMe();
  const { id } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const [ticked, setTicked] = useState([]);
  const d = s.donations.find((x) => x.id === id);
  const mine = d && d.match.volunteerId === me.id && ["accepted", "picked_up", "delivered"].includes(d.status);

  if (!mine) return (
    <Screen>
      <TopBar role={t("v.role")} back="/volunteer" />
      <Hero title={t("v5.title")} />
      <main className="content" id="main">
        <div className="note"><Lock size={18} aria-hidden />{t("v5.after_accept")}</div>
        <Link className="btn secondary" to="/volunteer">{t("v.back")}</Link>
      </main>
    </Screen>
  );

  const donor = donorOf(s, d);
  const list = checklist(d, t);
  const done = d.status !== "accepted";
  const all = list.every(([k]) => ticked.includes(k));
  const toggle = (k) => setTicked((tk) => (tk.includes(k) ? tk.filter((x) => x !== k) : [...tk, k]));
  const go = () => {
    confirmPickup(id, me.id, { items: ticked });
    toast(s.offline ? t("v.saved_offline") : t("v5.picked"));
    nav(`/volunteer/handover/${id}`);
  };

  return (
    <Screen>
      <TopBar role={t("v.role")} back="/volunteer" />
      <Hero title={t("v5.at", { donor: donor?.business || "" })} sub={done ? t("v5.done") : t("v5.on_way")} />
      <main className="content" id="main">
        <section className="card">
          <p className="row" style={{ margin: 0, alignItems: "flex-start" }}><MapPin size={20} color="var(--color-brand-text)" aria-hidden /><strong>{d.pickup.address}</strong></p>
          <p className="row muted small" style={{ margin: 0 }}><Phone size={14} aria-hidden /> {d.pickup.contact}, {d.pickup.method === "call" ? t("v5.call") : d.pickup.method} · {t("v5.window", { from: fmtTime(toMin(d.pickup.from)), to: fmtTime(toMin(d.pickup.to)) })}</p>
        </section>
        <Timer s={s} d={d} />
        <fieldset className="radio-list" disabled={done}>
          <legend>{t("v5.before")}</legend>
          {list.map(([k, label]) => (
            <label key={k} className="radio"><input type="checkbox" checked={done || ticked.includes(k)} onChange={() => toggle(k)} />{label}</label>
          ))}
        </fieldset>
        {done ? <Link className="btn" to={`/volunteer/handover/${id}`}>{t("v2.go_handover")}</Link> : <>
          <p className="muted small" style={{ margin: 0 }} aria-live="polite">{all ? t("v5.all") : t("v5.tick_all", { n: list.length })}</p>
          <button className="btn" disabled={!all} onClick={go}>{t("v5.go")}</button>
        </>}
      </main>
    </Screen>
  );
}
