// Recipient portal pieces. No account, no name: choices live only on this phone (prefs).
import { NavLink } from "react-router-dom";
import { House, UtensilsCrossed, Ticket } from "lucide-react";
import { useT } from "../../core/prefs.js";
import { myCode } from "../../core/flow.js";

export function RecipientNav() {
  const t = useT();
  const code = myCode();
  return (
    <nav className="bottom-nav" aria-label="Recipient">
      <NavLink to="/recipient" end><House size={22} aria-hidden />{t("k.nav_home")}</NavLink>
      <NavLink to="/recipient/food"><UtensilsCrossed size={22} aria-hidden />{t("r.nav_food")}</NavLink>
      <NavLink to="/recipient/code"><Ticket size={22} aria-hidden />{t("r.nav_code")}{code ? <span className="dot-badge" aria-hidden /> : null}</NavLink>
    </nav>
  );
}
