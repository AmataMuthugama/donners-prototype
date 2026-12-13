// V3 · Mission details: approximate area only until accepted; "why you" from the match (simulated AI)
import { Fragment } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Lock, Thermometer, Sparkles, CircleSlash, SlidersHorizontal } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { kitchenById } from "../../core/flow.js";
import { fits, isHot, title, currentOffer, takeMission } from "./logic.js";
import { useMe, Timer, VolunteerNav } from "./common.jsx";
import { useT } from "../../core/prefs.js";
import { itemName, itemUnit, allergenText } from "../kitchen/common.jsx";

export default function V3Details() {
  const s = useDB();
  const t = useT();
  const me = useMe();
  const { id } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const d = s.donations.find((x) => x.id === id);
  if (!d) return <NotFound />;
  const k = kitchenById(s, d.match.kitchenId);
  const f = fits(s, me, d);
  const offered = currentOffer(d)?.volunteerId === me.id;
  const openToAll = ["eligible", "matched"].includes(d.status) && !currentOffer(d) && !d.match.volunteerId && d.alert !== "ladder_exhausted";
  const take = () => {
    if (takeMission(d.id, me.id)) { toast(s.offline ? t("v.saved_offline") : t("v3.taken")); nav(`/volunteer/pickup/${d.id}`); }
    else toast(t("v3.taken_other"));
  };
  const mine = d.match.volunteerId === me.id && ["accepted", "picked_up", "delivered"].includes(d.status);
  const allergens = [...new Set(d.items.flatMap((i) => i.allergens || []))];
  const reasons = [t("v3.r_free", { time: fmtTime(toMin(me.freeUntil)) }), me.insulatedBag && t("v3.r_bag"), t("v3.r_near", { n: f.toPickup })].filter(Boolean);
  const veh = t("v.veh_" + me.vehicle).toLowerCase();

  return (
    <Screen>
      <TopBar role={t("v.role")} back="/volunteer" />
      <Hero title={title(d)} sub={isHot(d) ? t("v3.hot_sub") : ""} />
      <main className="content" id="main">
        <Timer s={s} d={d} />
        <section className="card" aria-labelledby="h-where">
          <h2 id="h-where" className="muted small">{t("v3.where")}</h2>
          <dl className="kv">
            <dt>{t("v.from")}</dt><dd>{mine ? d.pickup.address : d.pickup.area}</dd>
            <dt>{t("v.to")}</dt><dd>{k?.name} · {t("v.min_by", { n: f.toKitchen, vehicle: veh })}</dd>
          </dl>
          {!mine && <p className="row muted small" style={{ margin: 0 }}><Lock size={14} aria-hidden /> {t("v3.address_after")}</p>}
        </section>
        <section className="card" aria-labelledby="h-what">
          <h2 id="h-what" className="muted small">{t("v3.what")}</h2>
          <dl className="kv">
            <dt>{t("v.pickup")}</dt><dd>{fmtTime(toMin(d.pickup.from))} – {fmtTime(toMin(d.pickup.to))}</dd>
            {d.items.map((i) => <Fragment key={i.id}><dt>{itemName(t, i)}</dt><dd>{i.qty} {itemUnit(t, i)}{i.holding === "hot" ? " " + t("v3.hot_tag") : ""}</dd></Fragment>)}
            <dt>{t("v3.allergens")}</dt><dd>{allergenText(t, allergens)}</dd>
          </dl>
        </section>
        {isHot(d) && <div className="note warning"><Thermometer size={18} aria-hidden />{t("v3.keep_hot")}</div>}
        <div className="note privacy">
          <Sparkles size={18} aria-hidden />
          <span><strong>{t("v3.why")}</strong><br />{t("v3.you_are", { list: reasons.join(", ") })}{d.match.reason ? " " + d.match.reason : ""}<br /><span className="muted">{t("v.sim")}</span></span>
        </div>
        {offered && <Link className="btn" to={`/volunteer/offer/${d.id}`}>{t("v3.reply")}</Link>}
        {mine && <Link className="btn" to={`/volunteer/pickup/${d.id}`}>{t("v3.go_pickup")}</Link>}
        {openToAll && f.ok && <button className="btn" onClick={take}>{t("v3.take")}</button>}
        {openToAll && !f.ok && <>
          <div className="note warning" style={{ alignItems: "flex-start" }}>
            <CircleSlash size={18} aria-hidden />
            <span><strong>{t("v.cant_now")}</strong>
              <ul style={{ margin: "4px 0 0", paddingLeft: 18 }}>{f.why.map((w) => <li key={w}>{w}</li>)}</ul></span>
          </div>
          <Link className="btn secondary" to="/volunteer/availability"><SlidersHorizontal size={18} aria-hidden /> {t("v.change_avail")}</Link>
        </>}
        {!offered && !mine && !openToAll && <p className="muted small" style={{ margin: 0 }}>{t("v3.not_avail")}</p>}
      </main>
      <VolunteerNav />
    </Screen>
  );
}

export function NotFound() {
  const t = useT();
  return (
    <Screen>
      <TopBar role={t("v.role")} back="/volunteer" />
      <main className="content"><p>{t("v3.notfound")}</p><Link className="btn secondary" to="/volunteer">{t("v.back")}</Link></main>
      <VolunteerNav />
    </Screen>
  );
}
