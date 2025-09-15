import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Billing from "./pages/Billing";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import Home from "./pages/Home";
import Navbar from "./components/navbar";
import Dashboard from "./pages/Dasboard";
import RunningOrders from "./pages/RuningOrders";
import OnlineOrders from "./pages/OnlineOrders";

function App() {
  return (
     <Router>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* <Route path="/" element={<Billing />} /> */}
        {/* <Route path="/operations" element={<Operations />} /> */}
        <Route path="/reports" element={<Reports />} />
        <Route path="/Online-orders" element={<OnlineOrders/>} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/Running-orders" element={<RunningOrders/>} />
      </Routes>
    </Router>
  );
}

export default App;
