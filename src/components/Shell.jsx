// Shared screen parts used by every role: top bar, hero, sheet, toast, offline banner.
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronDown, Info, Moon, Sun, WifiOff, RefreshCw, CircleCheck, Volume2, Square, Clock, TriangleAlert, Check } from "lucide-react";
import { DB, useDB } from "../core/store.js";
import { usePrefs, setPrefs, useT, LANGS } from "../core/prefs.js";
import { StoryPanel, StoryList } from "./StoryGuide.jsx";

// ---------- toast ----------
const ToastCtx = createContext(() => {});
export function useToast() { return useContext(ToastCtx); }
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);
  const timer = useRef();
  const show = (message, icon) => {
    clearTimeout(timer.current);
    setToast({ message, icon, id: Date.now() });
    // Tester S-03: a long message disappeared before it was read. Time grows with length (about 3 words a second), 4.2–12 s.
    const words = String(message).split(/\s+/).length;
    timer.current = setTimeout(() => setToast(null), Math.min(12000, Math.max(4200, 1500 + words * 330)));
  };
  return (
    <ToastCtx.Provider value={show}>
      {children}
      <div className="toast-wrap" role="status" aria-live="polite">
        {toast && (
          <div className="toast" key={toast.id} onClick={() => setToast(null)} title="Tap to close">
            {toast.icon || <CircleCheck size={22} aria-hidden />}
            <span>{toast.message}</span>
          </div>
        )}
      </div>
    </ToastCtx.Provider>
  );
}

// ---------- bottom sheet (pop-up) ----------
export function Sheet({ title, sub, onClose, children }) {
  const ref = useRef();
  useEffect(() => {
    const prev = document.activeElement;
    ref.current?.focus();
    const onKey = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); prev?.focus?.(); };
  }, [onClose]);
  return (
    <div className="scrim" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="sheet" role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref}>
        <div className="handle" aria-hidden />
        {title && <h2>{title}</h2>}
        {sub && <p className="muted small" style={{ margin: 0 }}>{sub}</p>}
        {children}
      </div>
    </div>
  );
}

// ---------- language sheet ----------
export function LanguageSheet({ onClose }) {
  const t = useT();
  const { lang } = usePrefs();
  return (
    <Sheet title={t("r4.lang_title")} sub={t("r4.lang_note")} onClose={onClose}>
      <fieldset className="radio-list">
        <legend className="visually-hidden">{t("common.language")}</legend>
        {LANGS.map((l) => (
          <label className="radio" key={l.code} lang={l.code}>
            <input type="radio" name="lang" checked={lang === l.code} onChange={() => { setPrefs({ lang: l.code }); onClose(); }} />
            {l.label}
          </label>
        ))}
      </fieldset>
      <button className="btn secondary" onClick={onClose}>{t("common.close")}</button>
    </Sheet>
  );
}

// ---------- AI info sheet ----------
export function AiInfoSheet({ onClose }) {
  const t = useT();
  return (
    <Sheet title={t("ai.title")} sub={t("ai.sub")} onClose={onClose}>
      <details className="story-in-sheet" open>
        <summary>{t("story.title_long")}</summary>
        <StoryList onGo={onClose} />
      </details>
      <ul style={{ margin: 0, paddingLeft: 18, display: "grid", gap: 8 }}>
        <li>{t("ai.p1")}</li><li>{t("ai.p2")}</li><li>{t("ai.p3")}</li><li>{t("ai.p4")}</li>
      </ul>
      <button className="btn" onClick={onClose}>{t("common.got_it")}</button>
    </Sheet>
  );
}

// ---------- offline banner (E6) ----------
export function OfflineBanner() {
  const s = useDB();
  const t = useT();
  const [synced, setSynced] = useState(false);
  useEffect(() => DB.on("synced", () => { setSynced(true); setTimeout(() => setSynced(false), 2500); }), []);
  if (s.offline) {
    return (
      <div className="offline-banner" role="status">
        <WifiOff size={18} aria-hidden /> {t("common.offline")}
        {s.queued?.length ? <span style={{ marginLeft: "auto" }}>({s.queued.length})</span> : null}
      </div>
    );
  }
  if (synced) return <div className="offline-banner syncing" role="status"><RefreshCw size={18} aria-hidden /> {t("common.syncing")}</div>;
  return null;
}

// ---------- top bar ----------
export function TopBar({ role, back = "/" }) {
  const t = useT();
  const { theme, lang } = usePrefs();
  const [sheet, setSheet] = useState(null);
  const short = LANGS.find((l) => l.code === lang)?.short || "EN";
  return (
    <>
      <header className="topbar">
        <Link className="icon-btn" to={back} aria-label={t("common.back")}><ChevronLeft size={22} aria-hidden /></Link>
        <div className="role">
          <img className="logo" src="./logo.png" alt="DONNERS" />
          <span>{role}</span>
        </div>
        <button className="icon-btn" onClick={() => setPrefs({ theme: theme === "dark" ? "light" : "dark" })}
          aria-label={theme === "dark" ? t("common.theme_light") : t("common.theme_dark")}>
          {theme === "dark" ? <Sun size={20} aria-hidden /> : <Moon size={20} aria-hidden />}
        </button>
        <button className="chip-btn" onClick={() => setSheet("lang")} aria-label={short + " · " + t("common.language")}>
          {short} <ChevronDown size={14} aria-hidden />
        </button>
        <button className="icon-btn" onClick={() => setSheet("ai")} aria-label={t("ai.title")}><Info size={20} aria-hidden /></button>
      </header>
      <OfflineBanner />
      {sheet === "lang" && <LanguageSheet onClose={() => setSheet(null)} />}
      {sheet === "ai" && <AiInfoSheet onClose={() => setSheet(null)} />}
    </>
  );
}

// ---------- hero ----------
export function Hero({ title, sub, children }) {
  const t = useT();
  return (
    <>
      <section className="hero" aria-labelledby="page-title">
        <span className="eyebrow">{t("common.simulated")}</span>
        <h1 id="page-title">{title}</h1>
        {sub && <p className="sub">{sub}</p>}
        {children}
      </section>
      <div className="accent" aria-hidden />
    </>
  );
}

export function HeroTimer({ safeBy, left, state }) {
  const t = useT();
  return (
    <span className={"hero-timer " + state} role="timer">
      {state === "urgent" ? <TriangleAlert size={18} aria-hidden /> : <Clock size={18} aria-hidden />}
      {t("common.safe_by", { time: safeBy })} · {left}
    </span>
  );
}

export function Steps({ current }) {
  const t = useT();
  const names = [t("k.step_offer"), t("k.step_accept"), t("k.step_handover"), t("k.step_receipt")];
  return (
    <ol className="steps" aria-label="Progress">
      {names.map((n, i) => (
        <li key={n} className={i < current ? "done" : i === current ? "now" : ""} aria-current={i === current ? "step" : undefined}>
          {i < current && <Check size={12} aria-hidden />}{n}
        </li>
      ))}
    </ol>
  );
}

// Read aloud: uses the phone's own text-to-speech. Sinhala/Tamil voices depend on the device.
export function ReadAloud({ text }) {
  const t = useT();
  const [on, setOn] = useState(false);
  const supported = typeof window !== "undefined" && "speechSynthesis" in window;
  useEffect(() => () => supported && window.speechSynthesis.cancel(), [supported]);
  if (!supported) return null;
  const toggle = () => {
    if (on) { window.speechSynthesis.cancel(); setOn(false); return; }
    const u = new SpeechSynthesisUtterance(text);
    u.lang = t.lang === "si" ? "si-LK" : t.lang === "ta" ? "ta-LK" : "en-GB";
    u.rate = 0.9;
    u.onend = () => setOn(false);
    window.speechSynthesis.speak(u);
    setOn(true);
  };
  return (
    <button className="hero-btn" onClick={toggle} aria-pressed={on}>
      {on ? <Square size={18} aria-hidden /> : <Volume2 size={20} aria-hidden />} {t("common.read_aloud")}
    </button>
  );
}

export function Screen({ children }) {
  return (
    <div className="app">
      <div className="phone">{children}</div>
      <StoryPanel />
    </div>
  );
}
