import { Routes, Route, Navigate } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";

import Dashboard from "../pages/Dashboard";
import Expenses from "../pages/Expenses";
import Analytics from "../pages/Analytics";
import Budget from "../pages/Budget";
import AIInsights from "../pages/AIInsights";
import Settings from "../pages/Settings";
import Profile from "../pages/Profile";
import AboutProject from "../pages/AboutProject";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>

        {/* Dashboard */}
        <Route
          index
          element={<Dashboard />}
        />

        {/* Main Pages */}
        <Route
          path="expenses"
          element={<Expenses />}
        />

        <Route
          path="analytics"
          element={<Analytics />}
        />

        <Route
          path="budget"
          element={<Budget />}
        />

        <Route
          path="ai-insights"
          element={<AIInsights />}
        />

        <Route
          path="settings"
          element={<Settings />}
        />

        {/* New Pages */}
        <Route
          path="profile"
          element={<Profile />}
        />

        <Route
          path="about-project"
          element={<AboutProject />}
        />

      </Route>

      {/* Invalid Route Redirect */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />
    </Routes>
  );
}

export default AppRoutes;