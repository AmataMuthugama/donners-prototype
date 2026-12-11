// K4 · Arrival + handover code + how to share
import { Link, Navigate } from "react-router-dom";
import { CircleCheck, Bike, MapPin, Store, TriangleAlert } from "lucide-react";
import { Screen, TopBar, Hero, HeroTimer, Steps } from "../../components/Shell.jsx";
import { useDB, nowMin, fmtTime, fmtLeft, timerState, toMin } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { activeFor, volunteerById, acceptedVolunteer, minsLeft, setShareMethod } from "../../core/flow.js";
import { KITCHEN_ID, safeByLabel, KitchenNav } from "./common.jsx";

const TRAVEL_MIN = 12; // from the match reason (sample data)

export default function K4Handover() {
  const s = useDB();
  const t = useT();
  const d = activeFor(s, KITCHEN_ID);
  if (!d) return <Navigate to="/kitchen" replace />;
  const v = volunteerById(s, acceptedVolunteer(d));
  const crew = v && s.crews.find((c) => c.id === v.crewId);
  const left = minsLeft(s, d);
  const picked = d.status === "picked_up" || !!d.handover?.volunteerAt;
  const arrived = !!d.handover?.volunteerAt; // the volunteer typed the code on V6, so they are at the kitchen
  const arriveText = d.match.arriveAt ? fmtTime(toMin(d.match.arriveAt)) : fmtTime((picked && d.pickedUpAt ? pickedMin(d.pickedUpAt) : nowMin(s) + 10) + TRAVEL_MIN);
  const share = d.shareMethod || "sms";
  const kitchenShort = s.kitchens.find((x) => x.id === KITCHEN_ID)?.short || "";

  return (
    <Screen>
      <TopBar role={t("k.role")} back="/kitchen" />
      <Hero title={v ? t(arrived ? "k4.here" : "k4.on_way", { name: v.name }) : t("k4.waiting")}
        sub={v ? `${crew ? crew.name + " · " : ""}${arrived ? t("k4.here_sub") : t("k4.arrives", { time: arriveText })}` : ""}>
        <HeroTimer safeBy={safeByLabel(d)} left={fmtLeft(left)} state={timerState(left)} />
        <Steps current={2} />
      </Hero>

      <main className="content" id="main">
        {left <= 15 ? (
          <div className="alert" role="alert">
            <TriangleAlert size={22} color="var(--color-error)" aria-hidden />
            <div><strong>{t("k4.urgent", { n: Math.max(0, left) })}</strong><span className="small">{t("k4.urgent_note")}</span></div>
          </div>
        ) : (
          <section className="card" aria-label="Live status">
            <ol className="timeline">
              <li className={picked ? "" : "now"}>
                <span className="dot">{picked ? <CircleCheck size={18} aria-hidden /> : <Store size={18} aria-hidden />}</span>
                {t("k4.picked")}<span className="when">{picked ? d.pickedUpAt || "✓" : "…"}</span>
              </li>
              <li className={arrived ? "" : picked ? "now" : "next"}>
                <span className="dot">{arrived ? <CircleCheck size={18} aria-hidden /> : <Bike size={18} aria-hidden />}</span>{t("k4.on_way_step")}<span className="when">{arrived ? "✓" : picked ? t("k4.now") : ""}</span>
              </li>
              <li className={arrived ? "now" : "next"}>
                <span className="dot"><MapPin size={18} aria-hidden /></span>{t("k4.arrives_at", { kitchen: kitchenShort })}<span className="when">{arrived ? t("k4.now") : "~" + arriveText}</span>
              </li>
            </ol>
          </section>
        )}

        <div className="code-box" aria-label="Handover code">
          <span className="small" style={{ fontWeight: 600 }}>{t("k4.code")}</span>
          <span className="code">{d.handoverCode}</span>
        </div>

        <fieldset className="radio-list">
          <legend>{t("k4.share_q")}</legend>
          <label className="radio">
            <input type="radio" name="share" checked={share === "serve"} onChange={() => setShareMethod(d.id, "serve")} />
            <span>{t("k4.serve")}<span className="help">{t("k4.serve_help")}</span></span>
          </label>
          <label className="radio">
            <input type="radio" name="share" checked={share === "sms"} onChange={() => setShareMethod(d.id, "sms")} />
            <span>{t("k4.sms")}<span className="help">{t("k4.sms_note")}</span></span>
          </label>
        </fieldset>

        <Link className="btn" to="/kitchen/receipt" onClick={() => { if (!d.shareMethod) setShareMethod(d.id, share); }}>{t("k4.arrived")}</Link>
      </main>
      <KitchenNav />
    </Screen>
  );
}

function pickedMin(label) {
  const m = label.match(/(\d+):(\d+) (AM|PM)/);
  if (!m) return 0;
  let h = Number(m[1]) % 12; if (m[3] === "PM") h += 12;
  return h * 60 + Number(m[2]);
}
