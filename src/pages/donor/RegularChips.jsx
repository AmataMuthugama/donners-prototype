// Form inside the "Give at a regular time?" sheet on D8
import { useState } from "react";
import { useT } from "../../core/prefs.js";
import { Chips } from "./ListShell.jsx";

export default function RegularChips({ initial, onSave }) {
  const t = useT();
  const [days, setDays] = useState(initial?.days || "weekdays");
  const [time, setTime] = useState(initial?.time24 || "21:00");
  const label = (hhmm) => { const [h, m] = hhmm.split(":").map(Number); return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`; };
  return (
    <>
      <Chips legend={t("d8.regular_days")} name="reg-days" value={days} onChange={setDays}
        options={["weekdays", "everyday", "weekends"].map((k) => [k, t("d8.days_" + k)])} />
      <div className="field">
        <label htmlFor="reg-time">{t("d8.regular_time")}</label>
        <input id="reg-time" type="time" className="input" value={time} onChange={(e) => setTime(e.target.value)} />
      </div>
      <button className="btn" onClick={() => onSave({ days, time24: time, time: label(time) })}>{t("d8.regular_save")}</button>
    </>
  );
}
