// Kitchen "Today" tab: everything about tonight in one place.
// Tester K-01 (12 Dec): "Today just shows the home page, there's no point having it" and the pickups list was hard to find.
import { Link } from "react-router-dom";
import { ArrowRight, CircleCheck, Store, Inbox } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { kitchenById, kitchenNeed, doneToday, receiptMeals } from "../../core/flow.js";
import { KITCHEN_ID, KitchenNav, todayPath } from "./common.jsx";
import { PickupsCard } from "./K42Share.jsx";

export default function KToday() {
  const s = useDB();
  const t = useT();
  const k = kitchenById(s, KITCHEN_ID);
  const next = todayPath(s);
  const done = [...doneToday(s, KITCHEN_ID)].reverse();
  const extras = (k.extrasToday || []).reduce((a, x) => a + x.qty, 0);
  return (
    <Screen>
      <TopBar role={t("k.role")} back="/kitchen" />
      <Hero title={t("kt.title")} sub={`${t("k1.received_meals", { n: k.receivedToday || 0, total: kitchenNeed(k) })}${extras ? " · " + t("kt.extras", { n: extras }) : ""}`} />
      <main className="content" id="main">
        {next && (
          <Link className="card highlight role-card" to={next}>
            <span className="grow"><strong>{t(next === "/kitchen/handover" ? "kt.go_handover" : "kt.go_share")}</strong><br />
              <span className="muted small">{t("kt.next_help")}</span></span>
            <ArrowRight aria-hidden />
          </Link>
        )}
        {done.map((d) => {
          const sh = s.shares.find((x) => x.donationId === d.id);
          const rm = receiptMeals(d);
          return (
            <section key={d.id} style={{ display: "grid", gap: 8 }}>
              <span className="pill success"><CircleCheck size={16} aria-hidden />{d.id} · {t("k1.done_line", { meals: rm.meals, extras: rm.extras.reduce((a, x) => a + x.qty, 0), how: sh ? (sh.method === "sms" ? t("k1.how_sms") : t("k1.how_served")) : t("k1.how_notyet") })}</span>
              {sh && sh.method === "sms" && <PickupsCard share={sh} />}
              {sh && sh.method === "serve" && <div className="card row"><Store size={20} aria-hidden /><p style={{ margin: 0 }}>{t("k42.serve_done")}</p></div>}
            </section>
          );
        })}
        {!next && !done.length && (
          <div className="card" style={{ justifyItems: "center", textAlign: "center" }}>
            <Inbox size={32} className="muted" aria-hidden />
            <p className="muted" style={{ margin: 0 }}>{t("kt.nothing")}</p>
            <Link className="btn secondary" to="/kitchen">{t("k.nav_home")}</Link>
          </div>
        )}
      </main>
      <KitchenNav />
    </Screen>
  );
}
