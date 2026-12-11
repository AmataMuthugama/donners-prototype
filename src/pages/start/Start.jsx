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
    { soon: true, icon: <Store aria-hidden />, name: "Donor portal", text: "Restaurants and shops list spare food · D1–D8 (Member 01)" },
    { to: "/volunteer", icon: <Bike aria-hidden />, name: "Volunteer app", text: "Sachini and Ashan carry food on their bikes · V1–V8, G1" },
    { to: "/kitchen", icon: <ChefHat aria-hidden />, name: "Kitchen portal", text: "Hope Community Kitchen accepts, checks and shares food · K1–K5" },
    { to: "/recipient/sms", icon: <MessageSquare aria-hidden />, name: "Recipient · basic phone (SMS)", text: "Harini reserves food by text message, no app · R1" },
    { to: "/recipient", icon: <Smartphone aria-hidden />, name: "Recipient portal · smartphone", text: "No name, no login: food near you, a private pickup code · R0, R2–R5" },
    { soon: true, icon: <LayoutDashboard aria-hidden />, name: "Coordinator dashboard", text: "The organiser approves matches and handles problems · C1–C6 (Member 04)" },
  ];
  return (
    <Screen>
      <TopBar role="DONNERS" back="/" />
      <Hero title="From surplus to a meal that arrives." sub="In real use, each person only sees their own portal. Here you can switch between them to follow one donation from a restaurant to a family." />
      <main className="content" id="main">
        {roles.map((r) => {
          const body = (
            <>
              <span className="ic">{r.icon}</span>
              <span className="grow"><strong>{r.name}</strong><br /><span className="muted small">{r.soon ? "Coming soon · " : ""}{r.text}</span></span>
            </>
          );
          if (r.soon) return <div key={r.name} className="card role-card disabled" aria-disabled="true">{body}</div>;
          if (r.href) return <a key={r.name} className="card role-card" href={r.href}>{body}</a>;
          return <Link key={r.name} className="card role-card" to={r.to}>{body}</Link>;
        })}
        <button className="btn secondary" onClick={() => DB.reset()}><RotateCcw size={18} aria-hidden /> Reset demo</button>
        <p className="muted small" style={{ margin: 0 }}>{t("common.simulated")}. All names and places are fictional.</p>
        <details className="demo-toggle">
          <summary>Show demo controls (for testing and the video)</summary>
          <DemoBar />
        </details>
      </main>
    </Screen>
  );
}

