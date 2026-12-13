// Story guide: the demo story (spec section 1) as 9 steps that tick themselves off from the shared data.
// Wide screens: a side panel next to the phone. Phones: a "Story" button that opens the same list.
// It is a guide for judges and testers, labelled as such; it is not part of any portal.
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CircleCheck, Circle, ArrowRight, Route as RouteIcon, Play, RotateCcw } from "lucide-react";
import { DB, useDB, nowMin, fmtTime } from "../core/store.js";
import { storySteps } from "../core/flow.js";
import { seedTonight } from "../core/ladder.js";
import { useT } from "../core/prefs.js";

export function StoryList({ onGo }) {
  const s = useDB();
  const t = useT();
  const nav = useNavigate();
  const steps = storySteps(s);
  const next = steps.find((x) => !x.done);
  const doneCount = steps.filter((x) => x.done).length;
  const go = (to) => { nav(to); onGo && onGo(); };
  // Member 04 (12 Dec): until the donor pages are pushed, "Start" brings in Imesh's listing and opens the coordinator queue
  const start = () => { seedTonight(); go("/coordinator"); };
  return (
    <div className="story">
      <p className="small muted" style={{ margin: 0 }}>
        {t("story.intro", { n: doneCount, total: steps.length })}
      </p>
      {/* Member 01 (13 Dec, from a phone test): the story runs on a pretend evening clock, so say so */}
      <p className="pill info" style={{ margin: "8px 0 0", width: "fit-content" }}>{t("story.demo_time", { time: fmtTime(nowMin(s)) })}</p>
      <ol className="story-steps">
        {steps.map((st) => {
          const now = next && next.id === st.id;
          return (
            <li key={st.id} className={st.done ? "done" : now ? "now" : ""} aria-current={now ? "step" : undefined}>
              <span className="mark" aria-hidden>{st.done ? <CircleCheck size={18} /> : <Circle size={18} />}</span>
              <span className="grow">
                <span className="who">{st.id}. {t("story.who_" + st.who)}</span>
                <span className="what">{t(st.key, st.vars)}</span>
                {now && st.to && (
                  <button className={"btn" + (st.id === 1 ? "" : " secondary")} style={{ marginTop: 6, minHeight: 40 }} onClick={() => go(st.to)}>
                    {t("story.open_" + st.who)} <ArrowRight size={16} aria-hidden />
                  </button>
                )}
                {now && st.demo === "skip" && (
                  <button className="link-btn" onClick={start}><Play size={14} aria-hidden /> {t("story.skip")}</button>
                )}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="small muted" style={{ margin: 0 }}>
        {t("story.note")}
      </p>
      <button className="link-btn" onClick={() => { DB.reset(); go("/"); }}><RotateCcw size={14} aria-hidden /> {t("s0.reset")}</button>
    </div>
  );
}

export function StoryPanel() {
  const t = useT();
  return (
    <aside className="story-panel" aria-label={t("story.title")}>
      <h2 className="row"><RouteIcon size={20} aria-hidden />{t("story.title")}</h2>
      <StoryList />
    </aside>
  );
}

export function StoryButton() {
  const [open, setOpen] = useState(false);
  const loc = useLocation();
  if (loc.pathname === "/") return null;
  return (
    <>
      <button className="story-fab" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label="Story guide" title="Story guide"><RouteIcon size={20} aria-hidden /></button>
      {open && (
        <div className="scrim" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div className="sheet" role="dialog" aria-modal="true" aria-label="Story guide" tabIndex={-1}
            ref={(el) => el && el.focus()} onKeyDown={(e) => e.key === "Escape" && setOpen(false)}>
            <div className="handle" aria-hidden />
            <h2>Story guide</h2>
            <StoryList onGo={() => setOpen(false)} />
            <button className="btn secondary" onClick={() => setOpen(false)}>Close</button>
          </div>
        </div>
      )}
    </>
  );
}
