// Donor (D1–D8) routes. OWNER: Member 01. Screen IDs match the Figma frames on page "01 Shell & Donor".
import { Route } from "react-router-dom";
import D1Home from "./D1Home.jsx";
import D2Items from "./D2Items.jsx";
import D3Safety from "./D3Safety.jsx";
import D4Collection from "./D4Collection.jsx";
import D5Review from "./D5Review.jsx";
import D6Track from "./D6Track.jsx";
import D7Result from "./D7Result.jsx";
import D8Impact from "./D8Impact.jsx";

export const DONOR_ROUTES = [
  <Route key="d1" path="/donor" element={<D1Home />} />,
  <Route key="d2" path="/donor/list/1" element={<D2Items />} />,
  <Route key="d3" path="/donor/list/2" element={<D3Safety />} />,
  <Route key="d4" path="/donor/list/3" element={<D4Collection />} />,
  <Route key="d5" path="/donor/list/4" element={<D5Review />} />,
  <Route key="d6" path="/donor/track" element={<D6Track />} />,
  <Route key="d7" path="/donor/result" element={<D7Result />} />,
  <Route key="d8" path="/donor/impact" element={<D8Impact />} />,
];
