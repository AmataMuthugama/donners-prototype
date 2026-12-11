// Story guide: the demo story (spec section 1) as 9 steps that tick themselves off from the shared data.
// Wide screens: a side panel next to the phone. Phones: a "Story" button that opens the same list.
// It is a guide for judges and testers, labelled as such; it is not part of any portal.
import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { CircleCheck, Circle, ArrowRight, Route as RouteIcon, Play, RotateCcw } from "lucide-react";
import { DB, useDB } from "../core/store.js";
import { storySteps } from "../core/flow.js";
import { startVolunteerDemo } from "../pages/volunteer/logic.js";

export function StoryList({ onGo }) {
  const s = useDB();
  const nav = useNavigate();
  const steps = storySteps(s);
  const next = steps.find((x) => !x.done);
  const doneCount = steps.filter((x) => x.done).length;
  const go = (to) => { nav(to); onGo && onGo(); };
  const start = () => { startVolunteerDemo(); go("/volunteer"); };
  return (
    <div className="story">
      <p className="small muted" style={{ margin: 0 }}>
        Follow one donation from a restaurant to a family. Steps tick themselves off as you use the portals. {doneCount} of {steps.length} done.
      </p>
      <ol className="story-steps">
        {steps.map((st) => {
          const now = next && next.id === st.id;
          return (
            <li key={st.id} className={st.done ? "done" : now ? "now" : ""} aria-current={now ? "step" : undefined}>
              <span className="mark" aria-hidden>{st.done ? <CircleCheck size={18} /> : <Circle size={18} />}</span>
              <span className="grow">
                <span className="who">{st.id}. {st.who}</span>
                <span className="what">{st.what}</span>
                {now && st.demo === "start" && (
                  <button className="btn" style={{ marginTop: 6, minHeight: 40 }} onClick={start}>
                    <Play size={16} aria-hidden />Start the story (demo: steps 1–2)
                  </button>
                )}
                {now && st.to && (
                  <button className="btn secondary" style={{ marginTop: 6, minHeight: 40 }} onClick={() => go(st.to)}>
                    Open {st.who.toLowerCase()} portal <ArrowRight size={16} aria-hidden />
                  </button>
                )}
              </span>
            </li>
          );
        })}
      </ol>
      <p className="small muted" style={{ margin: 0 }}>
        Steps 1–2 (donor and coordinator portals) are simulated with a demo button until Members 01 and 04 add their pages.
      </p>
      <button className="link-btn" onClick={() => { DB.reset(); go("/"); }}><RotateCcw size={14} aria-hidden /> Reset demo</button>
    </div>
  );
}

export function StoryPanel() {
  return (
    <aside className="story-panel" aria-label="Story guide">
      <h2 className="row"><RouteIcon size={20} aria-hidden />Story guide</h2>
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
