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

import Login from "../pages/Login";
import Register from "../pages/Register";

function ProtectedRoute({ children }) {
  const userInfo = localStorage.getItem("userInfo");

  if (!userInfo) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppRoutes() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />

      {/* Protected Dashboard Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />

        <Route path="expenses" element={<Expenses />} />

        <Route path="analytics" element={<Analytics />} />

        <Route path="budget" element={<Budget />} />

        <Route path="ai-insights" element={<AIInsights />} />

        <Route path="settings" element={<Settings />} />

        <Route path="profile" element={<Profile />} />

        <Route
          path="about-project"
          element={<AboutProject />}
        />
      </Route>

      {/* Invalid Route */}
      <Route
        path="*"
        element={<Navigate to="/" replace />}
      />

    </Routes>
  );
}

export default AppRoutes;