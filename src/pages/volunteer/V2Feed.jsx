// V2 · Mission feed: only missions that fit; a count (and plain reason) for the ones that don't
import { Link } from "react-router-dom";
import { Check, Thermometer, Info, Inbox, Bike, Clock } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { kitchenById } from "../../core/flow.js";
import { feed, fits, isHot, itemCount, title, currentOffer, offerSecondsLeft } from "./logic.js";
import { useMe, Timer, VolunteerNav, PhoneSwitch, ContinueAs } from "./common.jsx";
import { useTick, mmss } from "./tick.js";

function MissionCard({ s, d, me }) {
  useTick();
  const k = kitchenById(s, d.match.kitchenId);
  const f = fits(s, me, d);
  const offer = currentOffer(d);
  return (
    <article className="card highlight" aria-label={"Mission " + title(d)}>
      <span className="pill info"><Clock size={14} aria-hidden /> Offered to you · reply within {mmss(offerSecondsLeft(s, offer))}</span>
      <div className="spread" style={{ alignItems: "flex-start" }}>
        <h2 className="grow">{title(d)}</h2>
        {isHot(d) && <span className="pill warning"><Thermometer size={14} aria-hidden /> Hot food</span>}
      </div>
      <dl className="kv" style={{ gridTemplateColumns: "auto 1fr" }}>
        <dt>From</dt><dd>{d.pickup.area}</dd>
        <dt>To</dt><dd>{k?.name}</dd>
      </dl>
      <div className="btn-row" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
        <Fact big={fmtTime(toMin(d.pickup.from))} small="pickup from" />
        <Fact big={`${itemCount(d)} items`} small="to carry" />
        <Fact big={`${f.toKitchen} min`} small={`by ${me.vehicle}`} />
      </div>
      <Timer s={s} d={d} />
      <Link className="btn" to={`/volunteer/mission/${d.id}`}>View mission</Link>
    </article>
  );
}

function Fact({ big, small }) {
  return <div className="card tinted" style={{ padding: 8, gap: 0, boxShadow: "none", border: 0 }}><strong>{big}</strong><span className="muted small">{small}</span></div>;
}

export default function V2Feed() {
  const s = useDB();
  const me = useMe();
  const f = feed(s, me.id);
  return (
    <Screen>
      <TopBar role="Volunteer" back="/" />
      <Hero title={`Missions for you, ${me.name}`} sub={`Matched to: free until ${fmtTime(toMin(me.freeUntil))} · ${me.vehicle} · ${me.insulatedBag ? "insulated bag" : "no insulated bag"}`} />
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
        {f.offers.map((d) => <MissionCard key={d.id} s={s} d={d} me={me} />)}
        {!f.active.length && !f.offers.length && (
          <div className="card" style={{ justifyItems: "center", textAlign: "center" }}>
            <Inbox size={32} color="var(--color-brand-text)" aria-hidden />
            <h2>No missions for you right now</h2>
            <p className="muted small" style={{ margin: 0 }}>A mission shows here when one fits your time and transport.</p>
          </div>
        )}
        {f.hiddenCount > 0 && (
          <div className="note">
            <Info size={18} aria-hidden />
            <span><strong>{f.hiddenCount} mission{f.hiddenCount > 1 ? "s" : ""} hidden</strong><br />They don't fit you: {f.hiddenWhy.join(", or ")}.<br />
              <Link to="/volunteer/availability">Change availability</Link></span>
          </div>
        )}
        <p className="muted small" style={{ margin: 0 }}><Check size={14} aria-hidden /> Sample data · simulated AI (rules + sample data)</p>
        {!f.active.length && !f.offers.length && <ContinueAs d={s.donations.find((x) => x.id === "DN-0142")} />}
      </main>
      <VolunteerNav />
    </Screen>
  );
}
