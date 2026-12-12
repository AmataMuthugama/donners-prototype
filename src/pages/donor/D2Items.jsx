// D2 · List food 1/4: what food (name, category, quantity, unit, packaging). One item open at a time.
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Plus, Minus, X, Pencil, CircleAlert } from "lucide-react";
import { useT } from "../../core/prefs.js";
import { CATEGORIES } from "../../core/rules.js";
import ListShell, { Chips } from "./ListShell.jsx";
import { useDraft, setItem, addItem, removeItem, setDraft, UNITS, PACKAGING } from "./logic.js";
import { itemLine, unitName } from "./common.jsx";

export default function D2Items() {
  const t = useT();
  const nav = useNavigate();
  const draft = useDraft();
  const [tried, setTried] = useState(false);
  const items = draft?.items || [];
  const bad = (it) => !it.name.trim() || !it.category;
  const next = () => { setTried(true); if (!items.some(bad)) nav("/donor/list/2"); else setDraft({ open: items.findIndex(bad) }); };
  const catLabel = { cooked: "d2.cat_cooked", bakery: "d2.cat_bakery", packaged: "d2.cat_packaged", dry: "d2.cat_dry", fruit: "d2.cat_fruit" };

  return (
    <ListShell step={1} title={t("d2.title")} sub={draft?.repeated ? t("d2.sub_repeat") : t("d2.sub_new")} next={next} nextLabel={t("d2.next")}>
      {items.map((it, i) => {
        if (draft.open !== i) {
          return (
            <button key={it.id} className="item-closed" onClick={() => setDraft({ open: i })} aria-label={t("d2.edit", { name: it.name || t("d2.item", { n: i + 1 }) })}>
              <span className="grow"><strong>{it.name ? itemLine(t, it) : t("d2.item", { n: i + 1 })}</strong><br />
                <span className="small muted">{it.category ? t(catLabel[it.category]) : ""}{it.packaging ? " · " + t("d2.pk_" + it.packaging) : ""}</span></span>
              {tried && bad(it) ? <CircleAlert size={20} color="var(--color-error)" aria-hidden /> : <Pencil size={20} color="var(--color-brand-text)" aria-hidden />}
            </button>
          );
        }
        const err = tried && bad(it);
        return (
          <section key={it.id} className="card" aria-label={t("d2.item", { n: i + 1 })}>
            <div className="item-head">
              <h2>{t("d2.item", { n: i + 1 })}</h2>
              {items.length > 1 && <button className="icon-btn" style={{ color: "var(--color-muted)" }} onClick={() => removeItem(i)} aria-label={t("d2.remove", { n: i + 1 })}><X size={20} aria-hidden /></button>}
            </div>
            <div className="field">
              <label htmlFor={`name-${i}`}>{t("d2.name")}</label>
              <input id={`name-${i}`} className="input" value={it.name} placeholder={t("d2.name_ph")} autoComplete="off"
                aria-invalid={err && !it.name.trim()} onChange={(e) => setItem(i, { name: e.target.value })} />
            </div>
            <Chips legend={t("d2.category")} name={`cat-${i}`} value={it.category} invalid={err && !it.category}
              options={CATEGORIES.map((c) => [c, t(catLabel[c])])}
              onChange={(v) => setItem(i, { category: v, unit: v === "cooked" ? "portions" : v === "bakery" ? "rolls" : it.unit })} />
            <div className="qty-unit">
              <div className="field">
                <span className="small" style={{ fontWeight: 600 }} id={`qty-l-${i}`}>{t("d2.qty")}</span>
                <div className="qty-row" role="group" aria-labelledby={`qty-l-${i}`}>
                  <button type="button" onClick={() => setItem(i, { qty: Math.max(1, Number(it.qty) - 1) })} aria-label={`${t("d2.qty")} −1`}><Minus size={20} aria-hidden /></button>
                  <input className="input" inputMode="numeric" aria-label={t("d2.qty")} value={it.qty}
                    onChange={(e) => setItem(i, { qty: e.target.value.replace(/\D/g, "").slice(0, 4) })} />
                  <button type="button" onClick={() => setItem(i, { qty: Number(it.qty) + 1 })} aria-label={`${t("d2.qty")} +1`}><Plus size={20} aria-hidden /></button>
                </div>
              </div>
              <div className="field">
                <label htmlFor={`unit-${i}`}>{t("d2.unit")}</label>
                <select id={`unit-${i}`} className="select" value={it.unit} onChange={(e) => setItem(i, { unit: e.target.value })}>
                  {UNITS.map((u) => <option key={u} value={u}>{unitName(t, u)}</option>)}
                </select>
              </div>
            </div>
            <div className="field">
              <label htmlFor={`pack-${i}`}>{t("d2.packaging")}</label>
              <select id={`pack-${i}`} className="select" value={it.packaging} onChange={(e) => setItem(i, { packaging: e.target.value })}>
                <option value="">{t("d2.pick")}</option>
                {PACKAGING.map((p) => <option key={p} value={p}>{t("d2.pk_" + p)}</option>)}
              </select>
            </div>
            {err && <p className="field error" role="alert" style={{ margin: 0 }}><span className="error"><CircleAlert size={16} aria-hidden />{t("d2.need_name")}</span></p>}
          </section>
        );
      })}
      <button className="link-btn row" onClick={addItem} style={{ fontSize: "var(--fs-body)" }}><Plus size={20} aria-hidden />{t("d2.add")}</button>
    </ListShell>
  );
}
