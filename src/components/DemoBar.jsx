// Demo controls for testing and the video. Clearly labelled; not part of the product.
import { DB, useDB, nowMin, fmtTime } from "../core/store.js";
import { DEMO } from "../core/flow.js";
import { useToast } from "./Shell.jsx";

export default function DemoBar() {
  const s = useDB();
  const toast = useToast();
  const run = (fn, msg) => { fn(); toast(msg); };
  return (
    <section className="demo-bar" aria-label="Demo controls">
      <h2>Demo controls (testing only) · clock {fmtTime(nowMin(s))}</h2>
      <div className="grid">
        <button className="btn secondary" onClick={() => run(DEMO.kitchenOffer, "Offer DN-0142 sent to Hope Kitchen")}>1 · Send offer to kitchen</button>
        <button className="btn secondary" onClick={() => run(DEMO.pickedUp, "Ashan picked up the food")}>2 · Ashan picks up</button>
        <button className="btn secondary" onClick={() => run(DEMO.volunteerCode, "Ashan entered the handover code")}>3 · Ashan enters code</button>
        <button className="btn secondary" onClick={() => run(DEMO.skip10, "Clock moved 10 minutes")}>Skip 10 min</button>
      </div>
      <label className="switch">
        <input type="checkbox" checked={!!s.offline} onChange={(e) => DB.setOffline(e.target.checked)} />
        Offline (E6): queue changes on this device
      </label>
    </section>
  );
}
