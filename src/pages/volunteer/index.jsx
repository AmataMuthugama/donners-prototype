import { Route } from "react-router-dom";
import V1Availability from "./V1Availability.jsx";
import V2Feed from "./V2Feed.jsx";
import V3Details from "./V3Details.jsx";
import V4Offer from "./V4Offer.jsx";
import V5Pickup from "./V5Pickup.jsx";
import V6Handover from "./V6Handover.jsx";
import V7Profile from "./V7Profile.jsx";
import V8Leaderboard from "./V8Leaderboard.jsx";
import G1Missions from "./G1Missions.jsx";

// Volunteer + gamification routes (Member 03). Screen IDs match the Figma frames.
export const VOLUNTEER_ROUTES = [
  <Route key="v2" path="/volunteer" element={<V2Feed />} />,
  <Route key="v1" path="/volunteer/availability" element={<V1Availability />} />,
  <Route key="v3" path="/volunteer/mission/:id" element={<V3Details />} />,
  <Route key="v4" path="/volunteer/offer/:id" element={<V4Offer />} />,
  <Route key="v5" path="/volunteer/pickup/:id" element={<V5Pickup />} />,
  <Route key="v6" path="/volunteer/handover/:id" element={<V6Handover />} />,
  <Route key="v7" path="/volunteer/profile" element={<V7Profile />} />,
  <Route key="v8" path="/volunteer/crews" element={<V8Leaderboard />} />,
  <Route key="g1" path="/community" element={<G1Missions />} />,
];
