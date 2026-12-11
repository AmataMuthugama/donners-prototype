import { Route } from "react-router-dom";
import R0Home from "./R0Home.jsx";
import RKitchens from "./RKitchens.jsx";
import R1Sms from "./R1Sms.jsx";
import R2Food from "./R2Food.jsx";
import R3Reserve from "./R3Reserve.jsx";
import R4Code from "./R4Code.jsx";
import R5Done from "./R5Done.jsx";

// Recipient routes (Member 02). Screen IDs match the Figma frames.
export const RECIPIENT_ROUTES = [
  <Route key="r1" path="/recipient/sms" element={<R1Sms />} />,
  <Route key="r0" path="/recipient" element={<R0Home />} />,
  <Route key="rk" path="/recipient/kitchens" element={<RKitchens />} />,
  <Route key="r2" path="/recipient/food" element={<R2Food />} />,
  <Route key="r3" path="/recipient/reserve" element={<R3Reserve />} />,
  <Route key="r4" path="/recipient/code" element={<R4Code />} />,
  <Route key="r5" path="/recipient/done" element={<R5Done />} />,
];
