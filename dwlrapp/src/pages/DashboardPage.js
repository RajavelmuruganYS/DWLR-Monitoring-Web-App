import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  LineChart,
  Line,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "../styles/DashboardPage.css";

const COLORS = ["#22c55e", "#facc15", "#ef4444"];

// Dummy data
const stations = ["Ground 21", "Ground 22", "Ground 23", "Ground 24"];
const generateDummyData = () => {
  const arr = [];
  for (let i = 1; i <= 50; i++) {
    stations.forEach((stn) => {
      arr.push({
        date: `2023-01-${String(i).padStart(2, "0")}`,
        locality: `Coimbatore ${stn}`,
        waterLevel: parseFloat((Math.random() * 2.5 + 0.5).toFixed(2)),
        rainfall: Math.floor(Math.random() * 20),
      });
    });
  }
  return arr;
};
const dummyData = generateDummyData();

export default function DashboardPage() {
  const { t } = useTranslation();
  const [nearbyData] = useState(dummyData);
  const [prediction, setPrediction] = useState(t("dashboard.loading"));
  const [count, setCount] = useState(0);

  // Animate counter
  useEffect(() => {
    let target = 5260;
    let i = 0;
    const interval = setInterval(() => {
      i += Math.ceil(target / 100);
      if (i >= target) {
        i = target;
        clearInterval(interval);
      }
      setCount(i);
    }, 20);
    return () => clearInterval(interval);
  }, []);

  const latestDate = nearbyData[nearbyData.length - 1]?.date;
  const latestNearby = nearbyData.filter((s) => s.date === latestDate);

  const totalStations = latestNearby.length;
  const safeStations = latestNearby.filter((s) => s.waterLevel >= 2.0).length;
  const moderateStations = latestNearby.filter(
    (s) => s.waterLevel >= 1.5 && s.waterLevel < 2.0
  ).length;
  const criticalStations = latestNearby.filter((s) => s.waterLevel < 1.5).length;
  const avgWaterLevel = (
    latestNearby.reduce((sum, s) => sum + s.waterLevel, 0) /
    (latestNearby.length || 1)
  ).toFixed(2);

  useEffect(() => {
    if (avgWaterLevel >= 2.0) setPrediction(t("dashboard.safe"));
    else if (avgWaterLevel >= 1.5) setPrediction(t("dashboard.moderate"));
    else setPrediction(t("dashboard.critical"));
  }, [avgWaterLevel, t]);

  return (
    <div className="dashboard-wrapper">
      <Navbar />
      <Sidebar />

      <div className="dashboard-main">
        <div className="dashboard-content">
          {/* Header */}
          <div className="dashboard-header">
            <h2>🌊 Groundwater Dashboard</h2>
            <div className="dashboard-counter">
              {count.toLocaleString()}+ DWLR Stations
            </div>
          </div>

          {/* KPI Cards */}
          <div className="dashboard-stats-grid">
            <div className="dashboard-card"><h3>Total Active Stations</h3><p>{totalStations}</p></div>
            <div className="dashboard-card"><h3>Safe Stations ✅</h3><p>{safeStations}</p></div>
            <div className="dashboard-card"><h3>Moderate Stations ⚠️</h3><p>{moderateStations}</p></div>
            <div className="dashboard-card"><h3>Critical Stations 🚨</h3><p>{criticalStations}</p></div>
            <div className="dashboard-card"><h3>Average Water Level (m)</h3><p>{avgWaterLevel}</p></div>
            <div className="dashboard-card"><h3>Prediction</h3><p>{prediction}</p></div>
          </div>

          {/* Charts Row 1 (Pie + Bar) */}
          <div className="dashboard-charts-row">
            <div className="dashboard-card">
              <h3>Status Distribution</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={[
                      { name: "Safe", value: safeStations },
                      { name: "Moderate", value: moderateStations },
                      { name: "Critical", value: criticalStations },
                    ]}
                    dataKey="value"
                    label
                  >
                    <Cell fill={COLORS[0]} />
                    <Cell fill={COLORS[1]} />
                    <Cell fill={COLORS[2]} />
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="dashboard-card">
              <h3>Latest Water Levels</h3>
              <ResponsiveContainer width="100%" height={250}>
                <BarChart data={latestNearby}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="locality" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="waterLevel" fill="#22c55e" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Charts Row 2 (Line stretched) */}
          <div className="dashboard-charts-row line-chart-row">
            <div className="dashboard-card wide-card">
              <h3>Water Level Trend (50 days)</h3>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={nearbyData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" hide />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="waterLevel" stroke="#22c55e" />
                  <Line type="monotone" dataKey="rainfall" stroke="#3b82f6" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}
