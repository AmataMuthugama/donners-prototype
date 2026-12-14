// S0 · Start and role switcher. OWNER: Member 01 (Figma frame "S0 · Start and role switcher").
// Story mode first (judges must follow one donation from listing to impact), then one card per portal,
// then the demo settings: language, low-data mode and offline (E6), and Reset demo.
import { useState, useRef } from "react";
import { Link } from "react-router-dom";
import { ChefHat, MessageSquare, Smartphone, Store, Bike, LayoutDashboard, RotateCcw, ChevronRight, Route as RouteIcon, Info } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { StoryList } from "../../components/StoryGuide.jsx";
import { storySteps } from "../../core/flow.js";
import DemoBar from "../../components/DemoBar.jsx";
import { DB, useDB } from "../../core/store.js";
import { useT, usePrefs, setPrefs, LANGS } from "../../core/prefs.js";
import "../donor/donor.css";

export default function Start() {
  const t = useT();
  const s = useDB();
  const { lang, lowData } = usePrefs();
  // Member 02 (14 Dec): tapping "Follow one donation" scrolls a little and lights up the portal for the next story step
  // (the donor portal at the start). The person then taps that portal to begin, so they see where each step lives.
  const steps = storySteps(s);
  const nextStep = steps.find((x) => !x.done);
  const portalFor = { donor: "/donor", coordinator: "/coordinator", volunteer: "/volunteer", kitchen: "/kitchen", recipient: "/recipient/sms", impact: "/kitchen" };
  const [guide, setGuide] = useState(false);
  const target = guide ? portalFor[(nextStep || steps[0]).who] : null;
  const targetRef = useRef(null);
  const follow = () => {
    setGuide(true);
    setTimeout(() => {
      const el = targetRef.current;
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "center" });
      el.focus({ preventScroll: true });
    }, 50);
  };
  // Story order. In real use each person only has their own portal (pilot finding 11 Dec: roles were unclear).
  const roles = [
    { to: "/donor", icon: <Store aria-hidden />, name: t("s0.donor"), text: t("s0.donor_text") },
    { to: "/coordinator", icon: <LayoutDashboard aria-hidden />, name: t("s0.coord"), text: t("s0.coord_text") },
    { to: "/volunteer", icon: <Bike aria-hidden />, name: t("s0.volunteer"), text: t("s0.volunteer_text") },
    { to: "/kitchen", icon: <ChefHat aria-hidden />, name: t("s0.kitchen"), text: t("s0.kitchen_text") },
    { to: "/recipient/sms", icon: <MessageSquare aria-hidden />, name: t("s0.sms"), text: t("s0.sms_text") },
    { to: "/recipient", icon: <Smartphone aria-hidden />, name: t("s0.portal"), text: t("s0.portal_text") },
  ];
  return (
    <Screen>
      <TopBar role="DONNERS" back="/" />
      <Hero title={t("s0.title")} sub={t("s0.sub")} />
      <main className="content tight" id="main">
        <section className="card s0-story" aria-labelledby="story-h">
          <div className="head story-head">
            <span className="tile"><RouteIcon size={22} aria-hidden /></span>
            <span className="grow">
              <h2 id="story-h" style={{ fontSize: "var(--fs-title)" }}>
                <button type="button" className="story-start" onClick={follow}>{t("s0.story_title")}</button>
              </h2>
              <span className="small muted">{t("s0.story_sub")}</span>
            </span>
            <ChevronRight size={22} color="var(--color-brand-text)" aria-hidden />
          </div>
          {guide && <p className="pill ok story-tip" role="status" style={{ margin: "10px 0 0" }}>{t("s0.story_tap", { n: (nextStep || steps[0]).id })}</p>}
          <div className="story-list-wrap"><StoryList /></div>
          <p className="laptop-hint small muted" style={{ margin: 0 }}>{t("story.title_long")} →</p>
        </section>

        <h2 className="section-title">{t("s0.or_role")}</h2>
        {roles.map((r) => {
          const body = (
            <>
              <span className="ic">{r.icon}</span>
              <span className="grow"><strong>{r.name}</strong><br /><span className="muted small">{r.soon ? t("s0.soon") + " · " : ""}{r.text}</span></span>
              {!r.soon && <ChevronRight size={20} color="var(--color-muted)" aria-hidden />}
            </>
          );
          if (r.soon) return <div key={r.name} className="card role-card disabled" aria-disabled="true">{body}</div>;
          const on = target === r.to;
          return (
            <Link key={r.name} ref={on ? targetRef : undefined} className={"card role-card" + (on ? " story-target" : "")} to={r.to}
              aria-describedby={on ? "story-tip" : undefined}>
              {body}
              {on && <span id="story-tip" className="story-badge">{t("s0.story_here")}</span>}
            </Link>
          );
        })}

        <section className="card" aria-labelledby="set-h">
          <h2 id="set-h">{t("s0.settings")}</h2>
          <fieldset className="chips">
            <legend>{t("common.language")}</legend>
            {LANGS.map((l) => (
              <label className="chip" key={l.code} lang={l.code}>
                <input type="radio" name="s0-lang" checked={lang === l.code} onChange={() => setPrefs({ lang: l.code })} />{l.label}
              </label>
            ))}
          </fieldset>
          <label className="setting">
            <span><strong>{t("s0.lowdata")}</strong><br /><span className="small muted">{t("s0.lowdata_sub")}</span></span>
            <input type="checkbox" checked={!!lowData} onChange={(e) => setPrefs({ lowData: e.target.checked })} />
          </label>
          <label className="setting">
            <span><strong>{t("s0.offline")}</strong><br /><span className="small muted">{t("s0.offline_sub")}</span></span>
            <input type="checkbox" checked={!!s.offline} onChange={(e) => DB.setOffline(e.target.checked)} />
          </label>
        </section>

        <button className="btn secondary" onClick={() => DB.reset()}><RotateCcw size={18} aria-hidden /> {t("s0.reset")}</button>
        <p className="note"><Info size={18} aria-hidden /><span>{t("common.simulated")}. {t("s0.fictional")}</span></p>
        <details className="demo-toggle">
          <summary>{t("s0.demo")}</summary>
          <DemoBar />
        </details>
      </main>
    </Screen>
  );
}
