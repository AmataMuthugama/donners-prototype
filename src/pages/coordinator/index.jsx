// Coordinator (C1–C6) routes. OWNER: Member 04. Desktop console (1280 × 800), still usable on a phone.
import { Route } from "react-router-dom";
import C1Queue from "./C1Queue.jsx";
import C2Review from "./C2Review.jsx";
import C3Match from "./C3Match.jsx";
import C4Dispatch from "./C4Dispatch.jsx";
import C5Alerts from "./C5Alerts.jsx";
import C6Impact from "./C6Impact.jsx";

export const COORDINATOR_ROUTES = [
  <Route key="c1" path="/coordinator" element={<C1Queue />} />,
  <Route key="c2" path="/coordinator/review/:id" element={<C2Review />} />,
  <Route key="c3l" path="/coordinator/match" element={<C3Match />} />,
  <Route key="c3" path="/coordinator/match/:id" element={<C3Match />} />,
  <Route key="c4l" path="/coordinator/dispatch" element={<C4Dispatch />} />,
  <Route key="c4" path="/coordinator/dispatch/:id" element={<C4Dispatch />} />,
  <Route key="c5" path="/coordinator/alerts" element={<C5Alerts />} />,
  <Route key="c6" path="/coordinator/impact" element={<C6Impact />} />,
];
