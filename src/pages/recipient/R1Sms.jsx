// R1 · SMS simulator: what a basic phone with no app and no internet sees.
// It really works: press 1 + Reply, then the number of packets + Reply, and a private code comes back.
import { useState } from "react";
import { Link } from "react-router-dom";
import { RotateCcw } from "lucide-react";
import { Screen, TopBar, Hero } from "../../components/Shell.jsx";
import { useDB, fmtShort, toMin } from "../../core/store.js";
import { useT, translate } from "../../core/prefs.js";
import { activeShare, kitchenById, itemLeft, reserve } from "../../core/flow.js";

const PHONE_LANG = "si"; // Harini prefers Sinhala (persona); the SMS also carries English

export default function R1Sms() {
  const s = useDB();
  const t = useT();
  const share = activeShare(s);
  const k = share && kitchenById(s, share.kitchenId);
  const [typed, setTyped] = useState("");
  const [chat, setChat] = useState([]); // [{ dir: "in"|"out", si, en }]
  // The phone keeps its inbox: if this phone already reserved by SMS, show that (tester K-01, 12 Dec)
  const last = share && [...s.recipients].reverse().find((r) => r.via === "sms" && r.shareId === share.id && !r.released);
  const [stage, setStage] = useState(last ? "done" : "offer"); // offer → count → done
  const [mine, setMine] = useState(last ? last.code : null); // the code this phone got by SMS
  const vars = share ? { kitchen: k.name, from: fmtShort(toMin(share.from)), to: fmtShort(toMin(share.to)) } : {};
  const rice = share && share.items.find((x) => x.food === "rice");

  const strip = (x) => x.replace(/^DONNERS: /, "");
  const both = (key, v) => ({ si: strip(translate(PHONE_LANG, key, v)), en: strip(translate("en", key, v)) });
  const press = (key) => {
    if (key === "Back") { setTyped(typed.slice(0, -1)); return; }
    if (key === "Reply") { send(); return; }
    if (/^[0-9*#]$/.test(key) && typed.length < 3) setTyped(typed + key);
  };
  const send = () => {
    if (!typed || !share) return;
    const out = { dir: "out", en: typed };
    let reply = null;
    if (stage === "offer") {
      if (typed === "1") { reply = both("sms.how_many"); setStage("count"); }
      else reply = both("sms.offer", vars);
    } else if (stage === "count") {
      const n = Number(typed);
      if (n >= 1 && n <= (share.perHousehold || 3)) {
        if (!rice || itemLeft(rice) < n) { reply = both("sms.none_left"); setStage("done"); }
        else {
          const code = reserve(share.id, rice.itemId, n, "sms", PHONE_LANG);
          setMine(code);
          reply = both("sms.reserved", { ...vars, n, code });
          setStage("done");
        }
      } else if (n > (share.perHousehold || 3)) reply = both("sms.too_many", { max: share.perHousehold || 3 }); // tester K-01 asked for 6 and got no reason
      else reply = both("sms.how_many");
    }
    setChat((c) => [...c, out, ...(reply ? [{ dir: "in", ...reply }] : [])]);
    setTyped("");
  };
  const restart = () => { setChat([]); setStage("offer"); setTyped(""); setMine(null); };
  const collected = mine && s.recipients.some((r) => r.code === mine && r.collected);
  const myRow = mine && s.recipients.find((r) => r.code === mine);
  const latest = collected ? { dir: "in", ...both("sms.collected", { kitchen: k ? k.name : "" }) }
    : [...chat].reverse().find((m) => m.dir === "in") || (myRow ? { dir: "in", ...both("sms.reserved", { ...vars, n: myRow.reserved, code: mine }) } : undefined);
  const stepNow = stage === "offer" ? 1 : stage === "count" ? 2 : 3;

  return (
    <Screen>
      <TopBar role={t("r.role")} />
      <Hero title={t("r1.title")} sub={t("r1.sub")} />
      <main className="content tight" id="main">
        <span className={"step-tag" + (stepNow >= 1 ? "" : " off")} aria-current={stepNow === 1 ? "step" : undefined}><b>1</b>{t("r1.step1")}</span>

        <div className="basic-phone" role="group" aria-label="Basic phone simulator">
          <div className="lcd" aria-live="polite">
            {!share && <span>{t("r1.no_sms")}</span>}
            {share && (
              <>
                <strong>{latest ? "DONNERS" : "1 new message · DONNERS"}</strong>
                <span className="si" lang="si">{latest ? latest.si : strip(translate(PHONE_LANG, "sms.offer", vars))}</span>
                <span lang="en">{latest ? latest.en : strip(translate("en", "sms.offer", vars))}</span>
                <span style={{ borderTop: "1px solid #9fb39a", paddingTop: 4, fontWeight: 700 }}>
                  {stage === "done" ? "" : `Reply: ${typed}_`}
                </span>
              </>
            )}
          </div>
          <div className="keypad">
            {["Reply", "", "Back", "1", "2", "3", "4", "5", "6", "7", "8", "9", "*", "0", "#"].map((key, i) =>
              key ? (
                <button key={i} type="button" onClick={() => press(key)} disabled={!share || stage === "done"}
                  className={(key === "Reply" && typed) || (typed && key === typed.slice(-1)) ? "on" : ""}
                  aria-label={key === "Reply" ? "Reply (send)" : key === "Back" ? "Back (delete)" : `Key ${key}`}>{key}</button>
              ) : <span key={i} aria-hidden />
            )}
          </div>
        </div>

        <div className="spread">
          <span className={"step-tag" + (stepNow >= 2 ? "" : " off")} aria-current={stepNow === 2 ? "step" : undefined}><b>2</b>{t("r1.step2")}</span>
          {chat[0] && <div className="bubble out">{chat[0].en}</div>}
        </div>
        {chat.slice(1).map((m, i) => (
          m.dir === "out"
            ? <div key={i} className="bubble out">{m.en}</div>
            : <div key={i} className="bubble"><span lang="si" style={{ display: "block" }}>{m.si}</span><span lang="en">{m.en}</span></div>
        ))}
        <span className={"step-tag" + (stepNow >= 3 ? "" : " off")} aria-current={stepNow === 3 ? "step" : undefined}><b>3</b>{t("r1.step3")}</span>

        {chat.length > 0 && (
          <button className="btn secondary" onClick={restart}><RotateCcw size={18} aria-hidden />Start again (demo)</button>
        )}
        {!share && <Link className="btn secondary" to="/kitchen">{t("r1.go_kitchen")}</Link>}
      </main>
    </Screen>
  );
}
