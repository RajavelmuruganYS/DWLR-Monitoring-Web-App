import React, { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import "../styles/AlertsPage.css";

// Types of alerts
const ALERT_TYPES = [
  { type: "safe", msg: "✅ Water level is safe for irrigation." },
  { type: "warning", msg: "⚠️ Forecast shows possible fluctuations." },
  { type: "danger", msg: "🚨 Anomaly detected in groundwater level!" },
  { type: "forecast", msg: "📡 Rainfall forecast may affect irrigation." },
];

export default function AlertsPage() {
  const [alerts, setAlerts] = useState([]);

  // Randomly add alerts
  useEffect(() => {
    const interval = setInterval(() => {
      const randomAlert =
        ALERT_TYPES[Math.floor(Math.random() * ALERT_TYPES.length)];

      setAlerts((prev) => [
        { id: Date.now(), ...randomAlert },
        ...prev.slice(0, 4), // keep max 5
      ]);
    }, 5000); // every 5 sec
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="alerts-wrapper">
      <Navbar />
      <Sidebar />

      <div className="alerts-main">
        <div className="alerts-header">
          <h2>🔔 Live Alerts & Notifications</h2>
          <p>Stay updated with real-time groundwater alerts</p>
        </div>

        <div className="alerts-grid">
          {alerts.map((alert) => (
            <div key={alert.id} className={`alert-card ${alert.type}`}>
              <div className="alert-content">{alert.msg}</div>
            </div>
          ))}
        </div>

        <Footer />
      </div>
    </div>
  );
}
