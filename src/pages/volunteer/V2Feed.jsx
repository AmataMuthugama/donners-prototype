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
import { useT } from "../../core/prefs.js";

function Fact({ big, small }) {
  return <div className="card tinted" style={{ padding: 8, gap: 0, boxShadow: "none", border: 0 }}><strong>{big}</strong><span className="muted small">{small}</span></div>;
}

function Basics({ s, d, me }) {
  const t = useT();
  const k = kitchenById(s, d.match.kitchenId);
  const f = fits(s, me, d);
  return <>
    <div className="spread" style={{ alignItems: "flex-start" }}>
      <h2 className="grow" style={{ margin: 0, fontSize: "var(--fs-title)" }}>{title(d)}</h2>
      {isHot(d) && <span className="pill warning"><Thermometer size={14} aria-hidden /> {t("v.hot")}</span>}
    </div>
    <dl className="kv" style={{ gridTemplateColumns: "auto 1fr" }}>
      <dt>{t("v.from")}</dt><dd>{d.pickup.area}</dd>
      <dt>{t("v.to")}</dt><dd>{k?.name}</dd>
    </dl>
    <div className="btn-row" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
      <Fact big={fmtTime(toMin(d.pickup.from))} small={t("v2.pickup_from")} />
      <Fact big={t("v.items_n", { n: itemCount(d) })} small={t("v.about_kg", { kg: d.loadKg ?? "?" })} />
      <Fact big={t("v.min_n", { n: f.toKitchen })} small={t("v.by", { vehicle: t("v.veh_" + me.vehicle).toLowerCase() })} />
    </div>
  </>;
}

function OfferCard({ s, d, me }) {
  useTick();
  const t = useT();
  return (
    <article className="card highlight" aria-label={t("v2.aria_offer", { title: title(d) })}>
      <span className="pill info"><Clock size={14} aria-hidden /> {t("v2.offered", { time: mmss(offerSecondsLeft(s, currentOffer(d))) })}</span>
      <Basics s={s} d={d} me={me} />
      <Timer s={s} d={d} />
      <Link className="btn" to={`/volunteer/mission/${d.id}`}>{t("v2.view")}</Link>
    </article>
  );
}

function OpenCard({ s, d, me }) {
  const t = useT();
  return (
    <article className="card" aria-label={t("v2.aria_open", { title: title(d) })}>
      <Basics s={s} d={d} me={me} />
      <Timer s={s} d={d} />
      <Link className="btn secondary" to={`/volunteer/mission/${d.id}`}>{t("v2.view")}</Link>
    </article>
  );
}

function NoFitCard({ s, d, me, why }) {
  const t = useT();
  return (
    <article className="card" aria-label={t("v2.aria_nofit", { title: title(d) })} style={{ background: "var(--color-page)", borderStyle: "dashed" }}>
      <Basics s={s} d={d} me={me} />
      <div className="note warning" style={{ alignItems: "flex-start" }}>
        <CircleSlash size={18} aria-hidden />
        <span><strong>{t("v.cant_now")}</strong>
          <ul style={{ margin: "4px 0 0", paddingLeft: 18 }}>{why.map((w) => <li key={w}>{w}</li>)}</ul>
        </span>
      </div>
      <Link className="btn secondary" to="/volunteer/availability"><SlidersHorizontal size={18} aria-hidden /> {t("v.change_avail")}</Link>
    </article>
  );
}

export default function V2Feed() {
  const s = useDB();
  const t = useT();
  const me = useMe();
  const toast = useToast();
  const story = s.donations.find((d) => d.id === STORY_ID);
  // Opening the volunteer portal with no story (e.g. after Reset demo) starts it, so Hope Kitchen's mission is here
  const hasStory = !!story;
  useEffect(() => { ensureVolunteerStart(); }, [hasStory]);
  const f = feed(s, me.id);
  const holder = story && (currentOffer(story)?.volunteerId || (["accepted", "picked_up"].includes(story.status) ? story.match?.volunteerId : null));
  const storyIdle = story && !holder && !f.offers.some((d) => d.id === STORY_ID);
  const storyNote = !story ? "" : story.status === "delivered" ? t("v2.note_delivered")
    : story.alert === "ladder_exhausted" ? t("v2.note_noone")
    : ["submitted", "eligible", "info_needed"].includes(story.status) ? t("v2.note_waiting")
    : t("v2.note_idle");
  const restart = () => { startVolunteerDemo(); toast(t("v2.restart_toast")); };
  const nothing = !f.active.length && !f.offers.length && !f.canTake.length && !f.noFit.length;
  return (
    <Screen>
      <TopBar role={t("v.role")} back="/" />
      <Hero title={t("v2.title", { name: me.name })} sub={t("v2.sub", { time: fmtTime(toMin(me.freeUntil)), vehicle: t("v.veh_" + me.vehicle).toLowerCase(), kg: me.capacityKg, bag: me.insulatedBag ? t("v.bag_yes") : t("v.bag_no") })} />
      <main className="content" id="main">
        <PhoneSwitch />

        {f.active.map((d) => (
          <article key={d.id} className="card tinted">
            <span className="pill success"><Bike size={14} aria-hidden /> {d.status === "accepted" ? t("v2.accepted_go") : t("v2.picked_go")}</span>
            <h2>{title(d)}</h2>
            <Timer s={s} d={d} />
            <Link className="btn" to={`/volunteer/${d.status === "accepted" ? "pickup" : "handover"}/${d.id}`}>
              {d.status === "accepted" ? t("v2.go_pickup") : t("v2.go_handover")}
            </Link>
          </article>
        ))}

        {f.offers.map((d) => <OfferCard key={d.id} s={s} d={d} me={me} />)}
        {!f.active.length && !f.offers.length && <ContinueAs d={s.donations.find((x) => x.id === "DN-0142")} />}

        {storyIdle && (
          <div className="note" style={{ alignItems: "flex-start" }}>
            <RotateCcw size={18} aria-hidden />
            <span>{storyNote}<br />
              <button className="link-btn" style={{ paddingLeft: 0 }} onClick={restart}>{t("v2.restart")}</button></span>
          </div>
        )}

        {f.canTake.length > 0 && (
          <section aria-labelledby="h-open" style={{ display: "grid", gap: 12 }}>
            <h2 id="h-open" className="section-title">{t("v2.open", { n: f.canTake.length })}</h2>
            {f.canTake.map(({ d }) => <OpenCard key={d.id} s={s} d={d} me={me} />)}
          </section>
        )}

        {f.noFit.length > 0 && (
          <section aria-labelledby="h-nofit" style={{ display: "grid", gap: 12 }}>
            <h2 id="h-nofit" className="section-title">{t("v2.nofit", { n: f.noFit.length })}</h2>
            <p className="muted small" style={{ margin: 0 }}>{t("v2.nofit_help")}</p>
            {f.noFit.map(({ d, f: fit }) => <NoFitCard key={d.id} s={s} d={d} me={me} why={fit.why} />)}
          </section>
        )}

        {nothing && (
          <div className="card" style={{ justifyItems: "center", textAlign: "center" }}>
            <Inbox size={32} color="var(--color-brand-text)" aria-hidden />
            <h2>{t("v2.none")}</h2>
            <p className="muted small" style={{ margin: 0 }}>{t("v2.none_help")}</p>
          </div>
        )}
        <p className="muted small" style={{ margin: 0 }}><Check size={14} aria-hidden /> {t("v.sample")}</p>
      </main>
      <VolunteerNav />
    </Screen>
  );
}
