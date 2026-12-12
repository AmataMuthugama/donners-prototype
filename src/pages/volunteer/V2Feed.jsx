// V2 · Mission feed: offers to you, open missions you can take, and missions that don't fit you right now
// (with the reason, so you can change your availability). Approximate area only; exact address after accepting.
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Check, Thermometer, Inbox, Bike, Clock, CircleSlash, SlidersHorizontal, RotateCcw } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { kitchenById } from "../../core/flow.js";
import { feed, fits, isHot, itemCount, title, currentOffer, offerSecondsLeft, ensureVolunteerStart, startVolunteerDemo, STORY_ID } from "./logic.js";
import { useMe, Timer, VolunteerNav, PhoneSwitch, ContinueAs } from "./common.jsx";
import { useTick, mmss } from "./tick.js";

function Fact({ big, small }) {
  return <div className="card tinted" style={{ padding: 8, gap: 0, boxShadow: "none", border: 0 }}><strong>{big}</strong><span className="muted small">{small}</span></div>;
}

function Basics({ s, d, me }) {
  const k = kitchenById(s, d.match.kitchenId);
  const f = fits(s, me, d);
  return <>
    <div className="spread" style={{ alignItems: "flex-start" }}>
      <h3 className="grow" style={{ margin: 0 }}>{title(d)}</h3>
      {isHot(d) && <span className="pill warning"><Thermometer size={14} aria-hidden /> Hot food</span>}
    </div>
    <dl className="kv" style={{ gridTemplateColumns: "auto 1fr" }}>
      <dt>From</dt><dd>{d.pickup.area}</dd>
      <dt>To</dt><dd>{k?.name}</dd>
    </dl>
    <div className="btn-row" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
      <Fact big={fmtTime(toMin(d.pickup.from))} small="pickup from" />
      <Fact big={`${itemCount(d)} items`} small={`about ${d.loadKg ?? "?"} kg`} />
      <Fact big={`${f.toKitchen} min`} small={`by ${me.vehicle}`} />
    </div>
  </>;
}

function OfferCard({ s, d, me }) {
  useTick();
  return (
    <article className="card highlight" aria-label={"Offer: " + title(d)}>
      <span className="pill info"><Clock size={14} aria-hidden /> Offered to you · reply within {mmss(offerSecondsLeft(s, currentOffer(d)))}</span>
      <Basics s={s} d={d} me={me} />
      <Timer s={s} d={d} />
      <Link className="btn" to={`/volunteer/mission/${d.id}`}>View mission</Link>
    </article>
  );
}

function OpenCard({ s, d, me }) {
  return (
    <article className="card" aria-label={"Open mission: " + title(d)}>
      <Basics s={s} d={d} me={me} />
      <Timer s={s} d={d} />
      <Link className="btn secondary" to={`/volunteer/mission/${d.id}`}>View mission</Link>
    </article>
  );
}

function NoFitCard({ s, d, me, why }) {
  return (
    <article className="card" aria-label={"Doesn't fit you: " + title(d)} style={{ background: "var(--color-page)", borderStyle: "dashed" }}>
      <Basics s={s} d={d} me={me} />
      <div className="note warning" style={{ alignItems: "flex-start" }}>
        <CircleSlash size={18} aria-hidden />
        <span><strong>You can't take this right now</strong>
          <ul style={{ margin: "4px 0 0", paddingLeft: 18 }}>{why.map((w) => <li key={w}>{w}</li>)}</ul>
        </span>
      </div>
      <Link className="btn secondary" to="/volunteer/availability"><SlidersHorizontal size={18} aria-hidden /> Change availability</Link>
    </article>
  );
}

export default function V2Feed() {
  const s = useDB();
  const me = useMe();
  const toast = useToast();
  const story = s.donations.find((d) => d.id === STORY_ID);
  // Opening the volunteer portal with no story (e.g. after Reset demo) starts it, so Hope Kitchen's mission is here
  const hasStory = !!story;
  useEffect(() => { ensureVolunteerStart(); }, [hasStory]);
  const f = feed(s, me.id);
  const holder = story && (currentOffer(story)?.volunteerId || (["accepted", "picked_up"].includes(story.status) ? story.match?.volunteerId : null));
  const storyIdle = story && !holder && !f.offers.some((d) => d.id === STORY_ID);
  const storyNote = !story ? "" : story.status === "delivered" ? "Hope Kitchen's mission was delivered tonight."
    : story.alert === "ladder_exhausted" ? "Nobody accepted Hope Kitchen's mission; the coordinator was alerted."
    : ["submitted", "eligible", "info_needed"].includes(story.status) ? "Hope Kitchen's mission is waiting for the coordinator's check."
    : "Hope Kitchen's mission is not with a volunteer right now.";
  const restart = () => { startVolunteerDemo(); toast("Hope Kitchen's mission is offered to Sachini again"); };
  const nothing = !f.active.length && !f.offers.length && !f.canTake.length && !f.noFit.length;
  return (
    <Screen>
      <TopBar role="Volunteer" back="/" />
      <Hero title={`Missions for you, ${me.name}`} sub={`Matched to: free until ${fmtTime(toMin(me.freeUntil))} · ${me.vehicle} · up to ${me.capacityKg} kg · ${me.insulatedBag ? "insulated bag" : "no insulated bag"}`} />
      <main className="content" id="main">
        <PhoneSwitch />

        {f.active.map((d) => (
          <article key={d.id} className="card tinted">
            <span className="pill success"><Bike size={14} aria-hidden /> {d.status === "accepted" ? "Accepted · go to pickup" : "Picked up · go to the kitchen"}</span>
            <h2>{title(d)}</h2>
            <Timer s={s} d={d} />
            <Link className="btn" to={`/volunteer/${d.status === "accepted" ? "pickup" : "handover"}/${d.id}`}>
              {d.status === "accepted" ? "Go to pickup checklist" : "Go to handover"}
            </Link>
          </article>
        ))}

        {f.offers.map((d) => <OfferCard key={d.id} s={s} d={d} me={me} />)}
        {!f.active.length && !f.offers.length && <ContinueAs d={s.donations.find((x) => x.id === "DN-0142")} />}

        {storyIdle && (
          <div className="note" style={{ alignItems: "flex-start" }}>
            <RotateCcw size={18} aria-hidden />
            <span>{storyNote}<br />
              <button className="link-btn" style={{ paddingLeft: 0 }} onClick={restart}>Offer it to Sachini again (restarts the demo)</button></span>
          </div>
        )}

        {f.canTake.length > 0 && (
          <section aria-labelledby="h-open" style={{ display: "grid", gap: 12 }}>
            <h2 id="h-open" className="section-title">Open missions you can take ({f.canTake.length})</h2>
            {f.canTake.map(({ d }) => <OpenCard key={d.id} s={s} d={d} me={me} />)}
          </section>
        )}

        {f.noFit.length > 0 && (
          <section aria-labelledby="h-nofit" style={{ display: "grid", gap: 12 }}>
            <h2 id="h-nofit" className="section-title">Don't fit you right now ({f.noFit.length})</h2>
            <p className="muted small" style={{ margin: 0 }}>Change your availability and these may move up to the missions you can take.</p>
            {f.noFit.map(({ d, f: fit }) => <NoFitCard key={d.id} s={s} d={d} me={me} why={fit.why} />)}
          </section>
        )}

        {nothing && (
          <div className="card" style={{ justifyItems: "center", textAlign: "center" }}>
            <Inbox size={32} color="var(--color-brand-text)" aria-hidden />
            <h2>No missions right now</h2>
            <p className="muted small" style={{ margin: 0 }}>Missions show here when a donor lists food near you.</p>
          </div>
        )}
        <p className="muted small" style={{ margin: 0 }}><Check size={14} aria-hidden /> Sample data · simulated AI (rules + sample data)</p>
      </main>
      <VolunteerNav />
    </Screen>
  );
}
