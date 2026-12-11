// Per-viewer preferences: language and theme. Kept apart from the shared DB on purpose:
// each person chooses their own language and light/dark mode.
import { useSyncExternalStore } from "react";
import STRINGS from "./strings.json";

const KEY = "donners_prefs_v1";
const subs = new Set();
let prefs = load();

function load() {
  let p = {};
  try { p = JSON.parse(localStorage.getItem(KEY)) || {}; } catch { /* ignore */ }
  const prefersDark = typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  return { lang: p.lang || "en", theme: p.theme || (prefersDark ? "dark" : "light"), lowData: !!p.lowData, needs: Array.isArray(p.needs) ? p.needs : [], area: p.area || "Dehiwala", kitchens: Array.isArray(p.kitchens) ? p.kitchens : ["KI-1"] };
}
function apply() {
  const root = document.documentElement;
  root.dataset.theme = prefs.theme;
  root.lang = prefs.lang;
  root.classList.toggle("low-data", prefs.lowData);
}
export function setPrefs(patch) {
  prefs = { ...prefs, ...patch };
  try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch { /* ignore */ }
  apply();
  subs.forEach((fn) => fn());
}
if (typeof window !== "undefined") {
  apply();
  window.addEventListener("storage", (e) => { if (e.key === KEY) { prefs = load(); apply(); subs.forEach((fn) => fn()); } });
}

export function usePrefs() {
  return useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb); }, () => prefs);
}

// t("k1.need", { n: 40 }) → "40 meals needed" in the current language (falls back to English)
export function translate(lang, key, vars) {
  let s = (STRINGS[lang] && STRINGS[lang][key]) || STRINGS.en[key] || key;
  if (vars) Object.keys(vars).forEach((k) => { s = s.split("{" + k + "}").join(vars[k]); });
  return s;
}
export function currentLang() { return prefs.lang; }
export function useT() {
  const { lang } = usePrefs();
  const t = (key, vars) => translate(lang, key, vars);
  t.lang = lang;
  return t;
}
export const LANGS = [
  { code: "en", label: "English", short: "EN" },
  { code: "si", label: "සිංහල", short: "සිං" },
  { code: "ta", label: "தமிழ்", short: "தமி" },
];
