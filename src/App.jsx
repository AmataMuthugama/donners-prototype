import { HashRouter, Routes, Route, Link } from "react-router-dom";
import { ChefHat, MessageSquare, Smartphone, Store, Bike, LayoutDashboard, RotateCcw } from "lucide-react";
import { ToastProvider, Screen, TopBar, Hero } from "./components/Shell.jsx";
import DemoBar from "./components/DemoBar.jsx";
import { DB } from "./core/store.js";
import { useT } from "./core/prefs.js";
import { KITCHEN_ROUTES } from "./pages/kitchen/index.jsx";
import { RECIPIENT_ROUTES } from "./pages/recipient/index.jsx";

// S0 stand-in. Member 01 owns the real start screen; this one is here so we can test.
function Start() {
  const t = useT();
  const roles = [
    { to: "/kitchen", icon: <ChefHat aria-hidden />, name: "Kitchen", text: "Hope Community Kitchen · K1–K5" },
    { to: "/recipient/sms", icon: <MessageSquare aria-hidden />, name: "Recipient · SMS", text: "Basic phone, no app · R1" },
    { to: "/recipient", icon: <Smartphone aria-hidden />, name: "Recipient · web", text: "Food near you · R2–R5" },
    { soon: true, icon: <Bike aria-hidden />, name: "Volunteer", text: "Member 03 · V1–V8, G1 (add files to public/volunteer/)" },
    { soon: true, icon: <Store aria-hidden />, name: "Donor", text: "Member 01 · D1–D8" },
    { soon: true, icon: <LayoutDashboard aria-hidden />, name: "Coordinator", text: "Member 04 · C1–C6" },
  ];
  return (
    <Screen>
      <TopBar role="DONNERS" back="/" />
      <Hero title="From surplus to a meal that arrives." sub="Choose a role to try the prototype. Every role shares the same data." />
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
        <DemoBar />
      </main>
    </Screen>
  );
}

export default function App() {
  return (
    <HashRouter>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<Start />} />
          {KITCHEN_ROUTES}
          {RECIPIENT_ROUTES}
          <Route path="*" element={<Start />} />
        </Routes>
      </ToastProvider>
    </HashRouter>
  );
}
