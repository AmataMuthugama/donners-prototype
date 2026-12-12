// K1 · Kitchen home: tonight's need (meals vs extras), storage, open hours, offers, in progress, done today
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Check, X, Package, ArrowRight, Inbox, Pencil, Minus, Plus, Info, CircleCheck, Lightbulb } from "lucide-react";
import { Screen, TopBar, Hero, Sheet, useToast } from "../../components/Shell.jsx";
import { useDB, fmtTime, toMin } from "../../core/store.js";
import { useT } from "../../core/prefs.js";
import { kitchenById, offersFor, activeFor, minsLeft, kitchenNeed, mealsLeft, doneToday, receiptMeals, updateKitchen, pickupsFor } from "../../core/flow.js";
import { KITCHEN_ID, Timer, KitchenNav, itemsSummary, donorArea, todayPath } from "./common.jsx";

const HOW_KEY = "donners_kitchen_how_hidden";

function Counter({ id, label, help, value, setValue, min = 0, max = 500, step = 1 }) {
  return (
    <div className="field">
      <span id={id} style={{ fontWeight: 600, fontSize: "var(--fs-small)" }}>{label}</span>
      {help && <span className="muted small">{help}</span>}
      <div className="stepper" role="group" aria-labelledby={id}>
        <span className="label" />
        <button type="button" onClick={() => setValue(Math.max(min, value - step))} disabled={value <= min} aria-label={`${label} −${step}`}><Minus size={20} aria-hidden /></button>
        <output aria-live="polite">{value}</output>
        <button type="button" onClick={() => setValue(Math.min(max, value + step))} disabled={value >= max} aria-label={`${label} +${step}`}><Plus size={20} aria-hidden /></button>
      </div>
    </div>
  );
}

function EditSheet({ k, onClose }) {
  const t = useT();
  const toast = useToast();
  const [people, setPeople] = useState(k.peopleTonight ?? k.needToday);
  const [extra, setExtra] = useState(k.extraPortions || 0);
  const [hot, setHot] = useState(k.storage.includes("hot"));
  const [chilled, setChilled] = useState(k.storage.includes("chilled"));
  const [from, setFrom] = useState(k.open[0]);
  const [to, setTo] = useState(k.open[1]);
  const save = (e) => {
    e.preventDefault();
    updateKitchen(k.id, { peopleTonight: people, extraPortions: extra, storage: [hot && "hot", chilled && "chilled"].filter(Boolean), open: [from, to] });
    toast(t("k1.saved"));
    onClose();
  };
  return (
    <Sheet title={t("k1.edit")} sub={k.name} onClose={onClose}>
      <form onSubmit={save} style={{ display: "grid", gap: 14 }}>
        <Counter id="people" label={t("k1.people")} value={people} setValue={setPeople} min={0} />
        <Counter id="extra" label={t("k1.extra_portions")} help={t("k1.extra_help")} value={extra} setValue={setExtra} min={0} max={100} />
        <div className="pill success" style={{ justifySelf: "stretch", width: "auto", padding: "8px 12px" }}>
          <CircleCheck size={16} aria-hidden />{t("k1.total", { n: people + extra })}
        </div>
        <fieldset className="radio-list">
          <legend style={{ fontSize: "var(--fs-small)" }}>{t("k1.storage")}</legend>
          <span className="muted small">{t("k1.storage_help")}</span>
          <label className="radio"><input type="checkbox" checked={hot} onChange={(e) => setHot(e.target.checked)} />{t("k.hot")}</label>
          <label className="radio"><input type="checkbox" checked={chilled} onChange={(e) => setChilled(e.target.checked)} />{t("k.chilled")}</label>
        </fieldset>
        <div className="btn-row">
          <div className="field"><label htmlFor="from">{t("k1.open_from")}</label><input id="from" className="input" type="time" value={from} onChange={(e) => setFrom(e.target.value)} required /></div>
          <div className="field"><label htmlFor="to">{t("k1.open_to")}</label><input id="to" className="input" type="time" value={to} onChange={(e) => setTo(e.target.value)} required /></div>
        </div>
        <button className="btn" type="submit"><Check size={20} aria-hidden />{t("k1.save")}</button>
        <button className="btn secondary" type="button" onClick={onClose}>{t("common.close")}</button>
      </form>
    </Sheet>
  );
}

export default function K1Home() {
  const s = useDB();
  const t = useT();
  const [params] = useSearchParams();
  const [edit, setEdit] = useState(false);
  const [howHidden, setHowHidden] = useState(() => { try { return localStorage.getItem(HOW_KEY) === "1"; } catch { return false; } });
  const k = kitchenById(s, KITCHEN_ID);
  const offers = offersFor(s, KITCHEN_ID);
  const active = activeFor(s, KITCHEN_ID);
  const cont = todayPath(s);
  const done = doneToday(s, KITCHEN_ID);
  const need = kitchenNeed(k);
  const received = k.receivedToday || 0;
  const left = mealsLeft(k);
  const pct = need ? Math.min(100, Math.round((received / need) * 100)) : 100;
  const extras = (k.extrasToday || []).map((x) => /bread/i.test(x.name) ? t("food.bread_qty", { n: x.qty }) : `${x.qty} ${x.name.toLowerCase()}`).join(", ");
  const hideHow = () => { setHowHidden(true); try { localStorage.setItem(HOW_KEY, "1"); } catch { /* ignore */ } };

  return (
    <Screen>
      <TopBar role={t("k.role")} />
      <Hero title={left ? t("k1.left", { n: left }) : t("k1.covered")} sub={`${k.name} · ${k.area} · ${t("k1.tonight")}`}>
        <div className="hero-progress" role="progressbar" aria-valuemin={0} aria-valuemax={need} aria-valuenow={received}
          aria-label={t("k1.received_meals", { n: received, total: need })}>
          <i style={{ width: pct + "%" }} />
        </div>
        <span className="small" style={{ color: "var(--hero-muted)" }}>{t("k1.received_meals", { n: received, total: need })}</span>
        {extras && <span className="small" style={{ color: "var(--hero-muted)" }}>{t("k1.extras", { list: extras })}</span>}
      </Hero>

      <main className="content" id="main">
        {params.get("none") && !cont && <div className="note"><Info size={20} aria-hidden />{t("k.today_none")}</div>}

        {!howHidden && (
          <section className="card tinted" aria-labelledby="how">
            <h2 id="how" className="row"><Lightbulb size={18} color="var(--color-brand-text)" aria-hidden />{t("k1.how_title")}</h2>
            <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gap: 4 }} className="small">
              <li>{t("k1.how_1")}</li><li>{t("k1.how_2")}</li><li>{t("k1.how_3")}</li><li>{t("k1.how_4")}</li><li>{t("k1.how_5")}</li>
            </ol>
            <button className="link-btn" onClick={hideHow}>{t("k1.how_hide")}</button>
          </section>
        )}

        <section className="card" aria-label={t("k1.storage")}>
          <div className="row wrap">
            <span className="muted small">{t("k1.storage")}</span>
            {["hot", "chilled"].map((st) => k.storage.includes(st)
              ? <span key={st} className="pill success"><Check size={16} aria-hidden />{t("k." + st)}</span>
              : <span key={st} className="pill error"><X size={16} aria-hidden />{t("k." + st)}</span>)}
          </div>
          <hr className="divider" />
          <dl>
            <div className="kv"><dt>{t("k1.open")}</dt><dd>{fmtTime(toMin(k.open[0]))} – {fmtTime(toMin(k.open[1]))}</dd></div>
            <div className="kv"><dt>{t("k1.people")}</dt><dd>{k.peopleTonight ?? k.needToday}{k.extraPortions ? ` + ${k.extraPortions}` : ""}</dd></div>
          </dl>
          <button className="btn secondary" onClick={() => setEdit(true)}><Pencil size={18} aria-hidden />{t("k1.edit")}</button>
        </section>

        {cont && active && (
          <Link className="card highlight role-card" to={cont}>
            <span className="ic"><Package aria-hidden /></span>
            <span className="grow"><strong>{t("k1.current")} · {active.id}</strong><br />
              <span className="muted small">{cont === "/kitchen/share" ? t("k42.title") : t("k4.arrived")}</span></span>
            <ArrowRight aria-hidden />
          </Link>
        )}

        <h2 className="section-title">{t("k1.offers", { n: offers.length })}</h2>
        {offers.length === 0 && (
          <div className="card" style={{ justifyItems: "center", textAlign: "center" }}>
            <Inbox size={32} className="muted" aria-hidden />
            <p className="muted" style={{ margin: 0 }}>{t("k1.empty")}</p>
          </div>
        )}
        {offers.map((d) => (
          <article className="card highlight" key={d.id}>
            <span className="pill info"><Package size={16} aria-hidden />{t("k1.new_offer")}</span>
            <h3>{itemsSummary(d, t)}</h3>
            <p className="muted small" style={{ margin: 0 }}>{t("k1.from", { area: donorArea(s, d), n: d.match.travelMin || 12 })}</p>
            <Timer d={d} left={minsLeft(s, d)} />
            <Link className="btn" to={`/kitchen/offer/${d.id}`}>{t("k1.view")}</Link>
          </article>
        ))}

        {done.length > 0 && (
          <>
            <h2 className="section-title">{t("k1.done")}</h2>
            {done.map((d) => {
              const rm = receiptMeals(d);
              const shared = s.shares.find((x) => x.donationId === d.id);
              const how = shared ? (shared.method === "sms" ? t("k1.how_sms") : t("k1.how_served")) : t("k1.how_notyet");
              return (
                <div className="card" key={d.id}>
                  <span className="pill success"><CircleCheck size={16} aria-hidden />{d.id}</span>
                  <span className="small">{t("k1.done_line", { meals: rm.meals, extras: rm.extras.reduce((a, x) => a + x.qty, 0), how })}</span>
                  {shared && shared.method === "sms" && (() => {
                    const p = pickupsFor(s, shared.id);
                    const r = p.reduce((a, x) => a + x.reserved, 0), c = p.filter((x) => x.collected).reduce((a, x) => a + x.reserved, 0);
                    return <Link className="btn secondary" to="/kitchen/today">{t("k1.see_pickups", { c, r })}<ArrowRight size={18} aria-hidden /></Link>;
                  })()}
                </div>
              );
            })}
          </>
        )}
      </main>
      <KitchenNav />
      {edit && <EditSheet k={k} onClose={() => setEdit(false)} />}
    </Screen>
  );
}
