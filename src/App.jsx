// DONNERS app shell: collects each role's routes. Members do NOT need to edit this file:
// add your screens to your own folder's index.jsx instead (see CONTRIBUTING.md).
import { HashRouter, Routes, Route } from "react-router-dom";
import { ToastProvider } from "./components/Shell.jsx";
import Start from "./pages/start/Start.jsx";
import { DONOR_ROUTES } from "./pages/donor/index.jsx";             // Member 01
import { KITCHEN_ROUTES } from "./pages/kitchen/index.jsx";         // Member 02
import { RECIPIENT_ROUTES } from "./pages/recipient/index.jsx";     // Member 02
import { VOLUNTEER_ROUTES } from "./pages/volunteer/index.jsx";     // Member 03
import { COORDINATOR_ROUTES } from "./pages/coordinator/index.jsx"; // Member 04

export default function App() {
  return (
    <HashRouter>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<Start />} />
          {DONOR_ROUTES}
          {KITCHEN_ROUTES}
          {RECIPIENT_ROUTES}
          {VOLUNTEER_ROUTES}
          {COORDINATOR_ROUTES}
          <Route path="*" element={<Start />} />
        </Routes>
      </ToastProvider>
    </HashRouter>
  );
}
