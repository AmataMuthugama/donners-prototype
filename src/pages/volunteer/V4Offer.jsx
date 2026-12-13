// V4 · Offer: accept / decline (optional reason, no penalty), countdown. Decline or timeout moves the backup ladder (E3/E4).
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Clock, ShieldCheck, Info } from "lucide-react";
import { Screen, TopBar, Hero, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { kitchenById } from "../../core/flow.js";
import { acceptOffer, passOffer, currentOffer, offerSecondsLeft, title, itemCount, isHot } from "./logic.js";
import { useMe, ContinueAs } from "./common.jsx";
import { useTick, mmss } from "./tick.js";
import { NotFound } from "./V3Details.jsx";
import { useT } from "../../core/prefs.js";

// Stored in English (coordinator log); shown in the chosen language
const REASONS = [["Not available now", "v4.r_now"], ["Too far for me", "v4.r_far"], ["Can't carry this load", "v4.r_load"]];

export default function V4Offer() {
  useTick();
  const t = useT();
  const s = useDB();
  const me = useMe();
  const { id } = useParams();
  const nav = useNavigate();
  const toast = useToast();
  const [reason, setReason] = useState("");
  const done = useRef(false);
  const d = s.donations.find((x) => x.id === id);
  const offer = d && currentOffer(d);
  const mine = offer?.volunteerId === me.id;
  const left = mine ? offerSecondsLeft(s, offer) : 0;

  useEffect(() => { // E3: no reply in time -> next volunteer, no penalty
    if (mine && left <= 0 && !done.current) {
      done.current = true;
      passOffer(id, "no_reply");
      toast(t("v4.timeout"), <Info size={22} aria-hidden />);
      nav("/volunteer");
    }
  }, [mine, left, id, nav, toast, t]);

  if (!d) return <NotFound />;
  const k = kitchenById(s, d.match.kitchenId);

  if (!mine) {
    const entry = [...d.ladder].reverse().find((l) => l.volunteerId === me.id);
    const msg = !entry ? t("v4.not_you")
      : entry.reply === "accepted" ? t("v4.you_accepted")
      : t("v4.moved");
    return (
      <Screen>
        <TopBar role={t("v.role")} back="/volunteer" />
        <Hero title={t("v4.title_short")} />
        <main className="content" id="main">
          <div className="note privacy"><ShieldCheck size={18} aria-hidden />{msg}</div>
          {entry?.reply === "accepted"
            ? <Link className="btn" to={`/volunteer/pickup/${id}`}>{t("v3.go_pickup")}</Link>
            : <Link className="btn secondary" to="/volunteer">{t("v.back")}</Link>}
          <ContinueAs d={d} />
        </main>
      </Screen>
    );
  }

  const accept = () => {
    if (reason) return; // a reason for saying no was picked: decline only
    done.current = true;
    acceptOffer(id, me.id);
    toast(s.offline ? t("v.saved_offline") : t("v4.accepted"));
    nav(`/volunteer/pickup/${id}`);
  };
  const decline = () => {
    done.current = true;
    passOffer(id, "declined", reason);
    toast(t("v4.passed"), <Info size={22} aria-hidden />);
    nav("/volunteer");
  };

  return (
    <Screen>
      <TopBar role={t("v.role")} back="/volunteer" />
      <Hero title={t("v4.title")} sub={t("v4.sub", { title: title(d), n: itemCount(d) }) + (isHot(d) ? t("v4.hot_suffix") : "")}>
        <span className={"hero-timer " + (left <= 60 ? "urgent" : "soon")} role="timer" aria-live="off">
          <Clock size={18} aria-hidden /> {t("v4.reply_within", { time: mmss(left) })}
        </span>
      </Hero>
      <main className="content" id="main">
        <section className="card">
          <dl className="kv">
            <dt>{t("v.from")}</dt><dd>{d.pickup.area}</dd>
            <dt>{t("v.to")}</dt><dd>{k?.name}</dd>
            <dt>{t("v.pickup")}</dt><dd>{fmtTime(toMin(d.pickup.from))} – {fmtTime(toMin(d.pickup.to))}</dd>
          </dl>
          <Link className="link-btn" to={`/volunteer/mission/${id}`}>{t("v4.details")}</Link>
        </section>
        <fieldset className="radio-list">
          <legend>{t("v4.why")}</legend>
          {REASONS.map(([r, key]) => (
            <label key={r} className="radio"><input type="radio" name="reason" checked={reason === r} onChange={() => setReason(r)} />{t(key)}</label>
          ))}
        </fieldset>
        <div className="note privacy"><ShieldCheck size={18} aria-hidden />{t("v4.no_penalty")}</div>
        {reason && (
          <p className="small" role="status" style={{ margin: 0 }}>
            {t("v4.reason_picked")}{" "}
            <button type="button" className="link-btn" style={{ padding: 0, minHeight: 0, display: "inline" }} onClick={() => setReason("")}>{t("v4.clear")}</button>
          </p>
        )}
        <div className="btn-row">
          <button className={reason ? "btn" : "btn secondary"} onClick={decline}>{t("v4.decline")}</button>
          <button className={reason ? "btn secondary" : "btn"} onClick={accept} disabled={!!reason}
            title={reason ? t("v4.clear_first") : undefined}>{t("v4.accept")}</button>
        </div>
      </main>
    </Screen>
  );
}
