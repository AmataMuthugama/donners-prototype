// R0 · Recipient home: the portal's front door. No name, no login, nothing about the person stored.
import { Link } from "react-router-dom";
import { Ticket, UtensilsCrossed, MapPin, HeartPulse, Lock, ArrowRight, MessageSquare } from "lucide-react";
import { Screen, TopBar, Hero, ReadAloud } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { useT, usePrefs } from "../../core/prefs.js";
import { sharesFor, itemLeft, myReservation, kitchenById } from "../../core/flow.js";
import { RecipientNav } from "./common.jsx";
import { NeedsButton } from "./needs.jsx";

export default function R0Home() {
  const s = useDB();
  const t = useT();
  const { kitchens, area, needs } = usePrefs();
  const shares = sharesFor(s, kitchens);
  const items = shares.flatMap((sh) => sh.items.filter((it) => itemLeft(it) > 0));
  const mine = myReservation(s);
  const live = mine && !mine.collected && !mine.released;
  const names = kitchens.map((id) => kitchenById(s, id)?.short || kitchenById(s, id)?.name).filter(Boolean).join(", ");
  return (
    <Screen>
      <TopBar role={t("r.role")} />
      <Hero title={t("r0.title")} sub={t("r0.sub")}>
        <ReadAloud text={`${t("r0.title")}. ${t("r0.sub")} ${t("r0.food", { n: items.length })}. ${t("r0.private")}`} />
      </Hero>
      <main className="content" id="main">
        {live && (
          <Link className="card highlight role-card" to="/recipient/code">
            <span className="ic"><Ticket aria-hidden /></span>
            <span className="grow"><strong>{t("r4.code")}: {mine.code}</strong><br /><span className="muted small">{t("r4.show")}</span></span>
            <ArrowRight aria-hidden />
          </Link>
        )}
        <Link className="card role-card" to="/recipient/food">
          <span className="ic"><UtensilsCrossed aria-hidden /></span>
          <span className="grow"><strong>{t("r2.title")}</strong><br /><span className="muted small">{items.length ? t("r0.food", { n: items.length }) : t("r2.empty")}</span></span>
          <ArrowRight aria-hidden />
        </Link>
        <Link className="card role-card" to="/recipient/kitchens">
          <span className="ic"><MapPin aria-hidden /></span>
          <span className="grow"><strong>{t("r0.kitchens")}</strong><br /><span className="muted small">{area} · {names || t("r0.no_kitchens")}</span></span>
          <ArrowRight aria-hidden />
        </Link>
        <div className="card role-card">
          <span className="ic"><HeartPulse aria-hidden /></span>
          <span className="grow"><strong>{t("r.needs")}</strong><br /><span className="muted small">{needs.length ? needs.map((a) => t("r.a_" + a)).join(", ") : t("r0.needs_none")}</span></span>
          <span className="needs-inline"><NeedsButton /></span>
        </div>
        <div className="note privacy"><Lock size={20} aria-hidden />{t("r0.private")}</div>
        <Link className="link-btn row" to="/recipient/sms"><MessageSquare size={16} aria-hidden />{t("r0.sms_hint")}</Link>
      </main>
      <RecipientNav />
    </Screen>
  );
}
