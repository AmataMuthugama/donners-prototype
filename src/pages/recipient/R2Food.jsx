// R2 · Food near you (web view). Only food the kitchen ACCEPTED is shown. No names, no photos, no rankings.
import { Link } from "react-router-dom";
import { CircleCheck, Lock, Ticket, Inbox, Info, MapPin } from "lucide-react";
import { NeedsButton, NeedsWarning } from "./needs.jsx";
import { Screen, TopBar, Hero, ReadAloud } from "../../components/Shell.jsx";
import { useDB, fmtRange } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { activeShare, kitchenById, itemLeft, myReservation } from "../../core/flow.js";

export function foodName(t, it) { return t(it.food === "rice" ? "food.rice_packet" : "food.bread"); }
export function foodCount(t, it, n) { return t(it.food === "rice" ? "food.rice_n" : "food.bread_n", { n }); }
export function allergens(t, it) {
  return it.allergens && it.allergens.length ? it.allergens.map((a) => (a === "gluten" ? t("common.gluten") : a)).join(", ") : t("common.none");
}

export default function R2Food() {
  const s = useDB();
  const t = useT();
  const share = activeShare(s);
  const k = share && kitchenById(s, share.kitchenId);
  const mine = myReservation(s);
  const time = share ? fmtRange(share.from, share.to) : "";
  const items = share ? share.items.filter((it) => it.total > 0) : [];
  const spoken = share
    ? [t("r2.title"), t("r2.sub", { kitchen: k.name }), ...items.map((it) => `${foodName(t, it)}. ${t("r2.pickup")} ${time}. ${t("common.allergens")}: ${allergens(t, it)}.`), t("r2.privacy")].join(" ")
    : t("r2.empty");

  return (
    <Screen>
      <TopBar role={t("r.role")} />
      <Hero title={t("r2.title")} sub={share ? t("r2.sub", { kitchen: k.name }) : ""}>
        <div className="row wrap"><ReadAloud text={spoken} /><NeedsButton /></div>
      </Hero>
      <main className="content" id="main">
        {mine && !mine.collected && (
          <Link className="card highlight role-card" to="/recipient/code">
            <span className="ic"><Ticket aria-hidden /></span>
            <span className="grow"><strong>{t("r4.code")}: {mine.code}</strong><br /><span className="muted small">{t("r4.title")}</span></span>
          </Link>
        )}
        {t.lang !== "en" && <div className="note"><Info size={20} aria-hidden />{t("common.draft_lang")}</div>}
        {!share && (
          <div className="card" style={{ justifyItems: "center", textAlign: "center" }}>
            <Inbox size={32} className="muted" aria-hidden />
            <p className="muted" style={{ margin: 0 }}>{t("r2.empty")}</p>
          </div>
        )}
        {share && <p className="row small" style={{ margin: 0, fontWeight: 600 }}><MapPin size={16} color="var(--color-brand-text)" aria-hidden />{t("r2.where", { kitchen: k.name, area: k.area })}</p>}
        {items.map((it) => (
          <Link className="card" key={it.itemId} to={`/recipient/reserve?item=${it.itemId}`} style={{ textDecoration: "none", color: "inherit" }}
            aria-label={`${foodName(t, it)}, ${t("r2.left", { n: itemLeft(it) })}`}>
            <div className="row wrap">
              <span className="pill success"><CircleCheck size={16} aria-hidden />{t("r2.available")}</span>
              <span className="muted small">{t("r2.left", { n: itemLeft(it) })}</span>
            </div>
            <h2 style={{ fontSize: "var(--fs-title)" }}>{foodName(t, it)}</h2>
            <dl>
              <div className="kv"><dt>{t("r2.pickup")}</dt><dd>{time}</dd></div>
              <div className="kv"><dt>{t("common.allergens")}</dt><dd>{allergens(t, it)}</dd></div>
            </dl>
            <NeedsWarning it={it} />
          </Link>
        ))}
        <div className="note privacy"><Lock size={20} aria-hidden />{t("r2.privacy")}</div>
        {share && <Link className="btn" to="/recipient/reserve">{t("r2.reserve")}</Link>}
      </main>
    </Screen>
  );
}
