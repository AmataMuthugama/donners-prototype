// Re-render once a second so countdowns move (timers use the shared demo clock).
import { useEffect, useState } from "react";
export function useTick(ms = 1000) {
  const [, set] = useState(0);
  useEffect(() => { const t = setInterval(() => set((n) => n + 1), ms); return () => clearInterval(t); }, [ms]);
}
export const mmss = (sec) => { const x = Math.max(0, sec); return `${Math.floor(x / 60)}:${String(x % 60).padStart(2, "0")}`; };
