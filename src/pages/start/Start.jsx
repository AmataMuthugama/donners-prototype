// S0 · Start / role switcher. OWNER: Member 01 (this is a stand-in so the team can test).
import { Link } from "react-router-dom";
import { ChefHat, MessageSquare, Smartphone, Store, Bike, LayoutDashboard, RotateCcw } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import DemoBar from "../../components/DemoBar.jsx";
import { DB } from "../../core/store.js";
import { useT } from "../../core/prefs.js";

// S0 stand-in. Member 01 owns the real start screen; this one is here so we can test.
export default function Start() {
  const t = useT();
  // Story order. In real use each person only has their own portal (pilot finding 11 Dec: roles were unclear).
  const roles = [
    { soon: true, icon: <Store aria-hidden />, name: t("s0.donor"), text: t("s0.donor_text") },
    { to: "/volunteer", icon: <Bike aria-hidden />, name: t("s0.volunteer"), text: t("s0.volunteer_text") },
    { to: "/kitchen", icon: <ChefHat aria-hidden />, name: t("s0.kitchen"), text: t("s0.kitchen_text") },
    { to: "/recipient/sms", icon: <MessageSquare aria-hidden />, name: t("s0.sms"), text: t("s0.sms_text") },
    { to: "/recipient", icon: <Smartphone aria-hidden />, name: t("s0.portal"), text: t("s0.portal_text") },
    { to: "/coordinator", icon: <LayoutDashboard aria-hidden />, name: t("s0.coord"), text: t("s0.coord_text") },
  ];
  return (
    <Screen>
      <TopBar role="DONNERS" back="/" />
      <Hero title={t("s0.title")} sub={t("s0.sub")} />
      <main className="content" id="main">
        {roles.map((r) => {
          const body = (
            <>
              <span className="ic">{r.icon}</span>
              <span className="grow"><strong>{r.name}</strong><br /><span className="muted small">{r.soon ? t("s0.soon") + " · " : ""}{r.text}</span></span>
            </>
          );
          if (r.soon) return <div key={r.name} className="card role-card disabled" aria-disabled="true">{body}</div>;
          if (r.href) return <a key={r.name} className="card role-card" href={r.href}>{body}</a>;
          return <Link key={r.name} className="card role-card" to={r.to}>{body}</Link>;
        })}
        <button className="btn secondary" onClick={() => DB.reset()}><RotateCcw size={18} aria-hidden /> {t("s0.reset")}</button>
        <p className="muted small" style={{ margin: 0 }}>{t("common.simulated")}. {t("s0.fictional")}</p>
        <details className="demo-toggle">
          <summary>{t("s0.demo")}</summary>
          <DemoBar />
        </details>
      </main>
    </Screen>
  );
}

