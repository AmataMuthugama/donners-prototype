// V3 · Mission details: approximate area only until accepted; "why you" from the match (simulated AI)
import { Fragment } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { Lock, Thermometer, Sparkles, CircleSlash, SlidersHorizontal } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { kitchenById } from "../../core/flow.js";
import { fits, isHot, title, currentOffer, takeMission } from "./logic.js";
import { useMe, Timer, VolunteerNav } from "./common.jsx";

export default function V3Details() {
  const s = useDB();
  const me = useMe();
  const { id } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const d = s.donations.find((x) => x.id === id);
  if (!d) return <NotFound />;
  const k = kitchenById(s, d.match.kitchenId);
  const f = fits(s, me, d);
  const offered = currentOffer(d)?.volunteerId === me.id;
  const openToAll = ["eligible", "matched"].includes(d.status) && !currentOffer(d) && !d.match.volunteerId && d.alert !== "ladder_exhausted";
  const take = () => {
    if (takeMission(d.id, me.id)) { toast(s.offline ? "Saved on this phone. It will send when you are back online." : "Mission taken. The pickup address is now shown."); nav(`/volunteer/pickup/${d.id}`); }
    else toast("Someone else took this mission first.");
  };
  const mine = d.match.volunteerId === me.id && ["accepted", "picked_up", "delivered"].includes(d.status);
  const allergens = [...new Set(d.items.flatMap((i) => i.allergens || []))];
  const reasons = [`free until ${fmtTime(toMin(me.freeUntil))}`, me.insulatedBag && "have an insulated bag", `are about ${f.toPickup} min from the pickup`].filter(Boolean);

  return (
    <Screen>
      <TopBar role="Volunteer" back="/volunteer" />
      <Hero title={title(d)} sub={isHot(d) ? "Hot cooked food · keep it hot" : ""} />
      <main className="content" id="main">
        <Timer s={s} d={d} />
        <section className="card" aria-labelledby="h-where">
          <h2 id="h-where" className="muted small">Where</h2>
          <dl className="kv">
            <dt>From</dt><dd>{mine ? d.pickup.address : d.pickup.area}</dd>
            <dt>To</dt><dd>{k?.name} · {f.toKitchen} min by {me.vehicle}</dd>
          </dl>
          {!mine && <p className="row muted small" style={{ margin: 0 }}><Lock size={14} aria-hidden /> Exact address shown after you accept</p>}
        </section>
        <section className="card" aria-labelledby="h-what">
          <h2 id="h-what" className="muted small">When and what</h2>
          <dl className="kv">
            <dt>Pickup</dt><dd>{fmtTime(toMin(d.pickup.from))} – {fmtTime(toMin(d.pickup.to))}</dd>
            {d.items.map((i) => <Fragment key={i.id}><dt>{i.name}</dt><dd>{i.qty} {i.unit}{i.holding === "hot" ? " · hot" : ""}</dd></Fragment>)}
            <dt>Allergens (as declared)</dt><dd>{allergens.length ? allergens.join(", ") : "None"}</dd>
          </dl>
        </section>
        {isHot(d) && <div className="note warning"><Thermometer size={18} aria-hidden />Keep the hot food in the insulated bag. Do not open the boxes.</div>}
        <div className="note privacy">
          <Sparkles size={18} aria-hidden />
          <span><strong>Why you</strong><br />You are {reasons.join(", ")}.{d.match.reason ? " " + d.match.reason : ""}<br /><span className="muted">Simulated AI: rules + sample data</span></span>
        </div>
        {offered && <Link className="btn" to={`/volunteer/offer/${d.id}`}>Reply to the offer</Link>}
        {mine && <Link className="btn" to={`/volunteer/pickup/${d.id}`}>Go to pickup</Link>}
        {openToAll && f.ok && <button className="btn" onClick={take}>Take this mission</button>}
        {openToAll && !f.ok && <>
          <div className="note warning" style={{ alignItems: "flex-start" }}>
            <CircleSlash size={18} aria-hidden />
            <span><strong>You can't take this right now</strong>
              <ul style={{ margin: "4px 0 0", paddingLeft: 18 }}>{f.why.map((w) => <li key={w}>{w}</li>)}</ul></span>
          </div>
          <Link className="btn secondary" to="/volunteer/availability"><SlidersHorizontal size={18} aria-hidden /> Change availability</Link>
        </>}
        {!offered && !mine && !openToAll && <p className="muted small" style={{ margin: 0 }}>This mission is not available to you right now.</p>}
      </main>
      <VolunteerNav />
    </Screen>
  );
}

export function NotFound() {
  return (
    <Screen>
      <TopBar role="Volunteer" back="/volunteer" />
      <main className="content"><p>This mission is not available.</p><Link className="btn secondary" to="/volunteer">Back to missions</Link></main>
      <VolunteerNav />
    </Screen>
  );
}
