/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ForClients from "./pages/ForClients";
import ForEditors from "./pages/ForEditors";
import FunMode from "./pages/FunMode";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/for-clients" element={<ForClients />} />
        <Route path="/for-editors" element={<ForEditors />} />
        <Route path="/fun-mode" element={<FunMode />} />
      </Routes>
    </Router>
  );
}
