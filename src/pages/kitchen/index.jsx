import { Route } from "react-router-dom";
import K1Home from "./K1Home.jsx";
import K2Offer from "./K2Offer.jsx";
import K3Decline from "./K3Decline.jsx";
import K4Handover from "./K4Handover.jsx";
import K5Receipt from "./K5Receipt.jsx";
import K42Share from "./K42Share.jsx";
import { KitchenToday } from "./common.jsx";

// Kitchen routes (Member 02). Screen IDs match the Figma frames.
export const KITCHEN_ROUTES = [
  <Route key="k1" path="/kitchen" element={<K1Home />} />,
  <Route key="k2" path="/kitchen/offer/:id" element={<K2Offer />} />,
  <Route key="k3" path="/kitchen/decline/:id" element={<K3Decline />} />,
  <Route key="k4" path="/kitchen/handover" element={<K4Handover />} />,
  <Route key="k5" path="/kitchen/receipt" element={<K5Receipt />} />,
  <Route key="k42" path="/kitchen/share" element={<K42Share />} />,
  <Route key="ktoday" path="/kitchen/today" element={<KitchenToday />} />,
];
