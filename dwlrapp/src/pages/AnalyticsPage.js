import React from "react";
import { useTranslation } from "react-i18next"; // ✅ translation hook
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";
import {
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";
import "../styles/AnalyticsPage.css";
import groundwaterData from "../data/coimbatore_groundwater_2023.json";

// ✅ Import AI Insights component
import AiInsights from "../components/AiInsights";

export default function AnalyticsPage() {
  const { t } = useTranslation(); // ✅ hook

  // --- KPI Calculations ---
  const calculateKPI = (data) => {
    const n = data.length;
    const avgWater = (data.reduce((sum, d) => sum + d.waterLevel, 0) / n).toFixed(2);
    const avgRainfall = (data.reduce((sum, d) => sum + d.rainfall, 0) / n).toFixed(2);
    const avgPH = (data.reduce((sum, d) => sum + d.pH, 0) / n).toFixed(2);
    const avgDO = (data.reduce((sum, d) => sum + d.dissolvedOxygen, 0) / n).toFixed(2);
    return { avgWater, avgRainfall, avgPH, avgDO };
  };

  const kpi = calculateKPI(groundwaterData);

  // --- Placeholder predicted water level for AI/ML demo ---
  const predictedWaterLevel = (parseFloat(kpi.avgWater) * 1.01).toFixed(2);

  return (
    <div className="analytics-page">
      <Navbar />
      <Sidebar />

      <div className="analytics-main">
        <h1 className="analytics-title">{t("analytics.analytics_title")}</h1>

        {/* KPI Cards */}
        <div className="kpi-cards">
          <div className="kpi-card">
            <h3>{t("analytics.avg_water_level")}</h3>
            <p>{kpi.avgWater}</p>
          </div>
          <div className="kpi-card">
            <h3>{t("analytics.avg_rainfall")}</h3>
            <p>{kpi.avgRainfall}</p>
          </div>
          <div className="kpi-card">
            <h3>{t("analytics.avg_ph")}</h3>
            <p>{kpi.avgPH}</p>
          </div>
          <div className="kpi-card">
            <h3>{t("analytics.avg_do")}</h3>
            <p>{kpi.avgDO}</p>
          </div>
          <div className="kpi-card">
            <h3>{t("analytics.predicted_water_level")}</h3>
            <p>{predictedWaterLevel}</p>
          </div>
        </div>

        {/* ✅ AI/ML Insights Card placed here */}
        <AiInsights />

        {/* Charts Grid */}
        <div className="charts-grid">
          {/* Water Level Trend */}
          <div className="chart-box">
            <h2>{t("analytics.water_level_trend_chart")}</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={groundwaterData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="waterLevel"
                  stroke="#6366f1"
                  strokeWidth={3}
                  dot={{ r: 3 }}
                  name={t("analytics.avg_water_level")}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Rainfall vs Water Level */}
          <div className="chart-box">
            <h2>{t("analytics.rainfall_vs_water_level")}</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={groundwaterData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Bar
                  dataKey="rainfall"
                  fill="#22c55e"
                  radius={[6, 6, 0, 0]}
                  name={t("analytics.avg_rainfall")}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* pH & Dissolved Oxygen Multi-line */}
          <div className="chart-box wide">
            <h2>{t("analytics.ph_do_trend")}</h2>
            <ResponsiveContainer width="100%" height={350}>
              <LineChart data={groundwaterData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="pH"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={false}
                  name={t("analytics.avg_ph")}
                />
                <Line
                  type="monotone"
                  dataKey="dissolvedOxygen"
                  stroke="#22c55e"
                  strokeWidth={2}
                  dot={false}
                  name={t("analytics.avg_do")}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
