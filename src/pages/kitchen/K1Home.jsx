// K1 · Kitchen home: today's need, storage, open hours, incoming offers
import { Link } from "react-router-dom";
import { Check, Package, ArrowRight, Inbox } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { kitchenById, offersFor, activeFor, minsLeft } from "../../core/flow.js";
import { KITCHEN_ID, Timer, KitchenNav, itemsSummary, donorArea } from "./common.jsx";

export default function K1Home() {
  const s = useDB();
  const t = useT();
  const k = kitchenById(s, KITCHEN_ID);
  const offers = offersFor(s, KITCHEN_ID);
  const active = activeFor(s, KITCHEN_ID);
  const received = k.receivedToday || 0;
  const pct = Math.min(100, Math.round((received / k.needToday) * 100));

  // Where should "continue" go for the donation we already accepted?
  let cont = null;
  if (active) {
    if (active.status !== "delivered") cont = { to: "/kitchen/handover", label: t("k4.arrived") };
    else if (!active.shareMethod || !s.shares.find((x) => x.donationId === active.id)) cont = { to: "/kitchen/share", label: t("k42.title") };
  }

  return (
    <Screen>
      <TopBar role={t("k.role")} />
      <Hero title={t("k1.need", { n: Math.max(0, k.needToday - received) })} sub={`${k.name} · ${k.area} · ${t("k1.tonight")}`}>
        <div className="hero-progress" role="progressbar" aria-valuemin={0} aria-valuemax={k.needToday} aria-valuenow={received}
          aria-label={t("k1.received", { n: received, total: k.needToday })}>
          <i style={{ width: pct + "%" }} />
        </div>
        <span className="small" style={{ color: "var(--hero-muted)" }}>{t("k1.received", { n: received, total: k.needToday })}</span>
      </Hero>

      <main className="content" id="main">
        <section className="card" aria-label={t("k1.storage")}>
          <div className="row wrap">
            <span className="muted small">{t("k1.storage")}</span>
            {k.storage.includes("hot") && <span className="pill success"><Check size={16} aria-hidden />{t("k.hot")}</span>}
            {k.storage.includes("chilled") && <span className="pill success"><Check size={16} aria-hidden />{t("k.chilled")}</span>}
          </div>
          <hr className="divider" />
          <dl><div className="kv"><dt>{t("k1.open")}</dt><dd>{fmtTime(toMin(k.open[0]))} – {fmtTime(toMin(k.open[1]))}</dd></div></dl>
        </section>

        {cont && (
          <Link className="card highlight role-card" to={cont.to}>
            <span className="ic"><Package aria-hidden /></span>
            <span className="grow"><strong>{active.id}</strong><br /><span className="muted small">{cont.label}</span></span>
            <ArrowRight aria-hidden />
          </Link>
        )}

        <h2 className="section-title">{t("k1.offers", { n: offers.length })}</h2>
        {offers.length === 0 && (
          <div className="card" style={{ justifyItems: "center", textAlign: "center" }}>
            <Inbox size={32} className="muted" aria-hidden />
            <p className="muted" style={{ margin: 0 }}>{t("k1.empty")}</p>
          </div>
        )}
        {offers.map((d) => (
          <article className="card highlight" key={d.id}>
            <span className="pill info"><Package size={16} aria-hidden />{t("k1.new_offer")}</span>
            <h3>{itemsSummary(d)}</h3>
            <p className="muted small" style={{ margin: 0 }}>{t("k1.from", { area: donorArea(s, d), n: d.match.travelMin || 12 })}</p>
            <Timer d={d} left={minsLeft(s, d)} />
            <Link className="btn" to={`/kitchen/offer/${d.id}`}>{t("k1.view")}</Link>
          </article>
        ))}
      </main>
      <KitchenNav />
    </Screen>
  );
}
