import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";   // ✅ import translation hook

// Pages
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import StationsPage from "./pages/StationsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import AlertsPage from "./pages/AlertsPage";   // ✅ NEW import

// Components
import LanguageSwitcher from "./components/LanguageSwitcher";  // ✅ dropdown component
import ChatWidget from "./components/ChatWidget";  // ✅ added chatbot

// Protected route for frontend-only login
const ProtectedRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  return token ? children : <Navigate to="/login" />;
};

function App() {
  const { t } = useTranslation();  // ✅ use translation hook

  return (
    <Router>
      {/* Global Language Dropdown */}
      <LanguageSwitcher />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Protected Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/stations"
          element={
            <ProtectedRoute>
              <StationsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <AnalyticsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/alerts"
          element={
            <ProtectedRoute>
              <AlertsPage />   {/* ✅ Now /alerts works */}
            </ProtectedRoute>
          }
        />
      </Routes>

      {/* ✅ Chatbot appears on ALL pages */}
      <ChatWidget />
    </Router>
  );
}

export default App;
 