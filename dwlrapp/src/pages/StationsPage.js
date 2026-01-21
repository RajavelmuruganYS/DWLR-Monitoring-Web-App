import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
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
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import "../styles/StationsPage.css";

const COLORS = ["#22c55e", "#facc15", "#ef4444"];

const cityDatasets = {
  // ✅ same datasets you shared...
  Coimbatore: [
    { date: "2023-01-01", station: "CBE-1", waterLevel: 2.8, pH: 7.1, dissolvedOxygen: 6.9, rainfall: 12 },
    { date: "2023-01-02", station: "CBE-2", waterLevel: 2.5, pH: 7.2, dissolvedOxygen: 6.8, rainfall: 5 },
    { date: "2023-01-03", station: "CBE-3", waterLevel: 2.9, pH: 7.0, dissolvedOxygen: 6.7, rainfall: 20 },
    { date: "2023-01-04", station: "CBE-4", waterLevel: 3.0, pH: 7.3, dissolvedOxygen: 6.5, rainfall: 15 },
    { date: "2023-01-05", station: "CBE-5", waterLevel: 2.7, pH: 7.2, dissolvedOxygen: 6.9, rainfall: 8 },
  ],
  Salem: [
    { date: "2023-01-01", station: "SLM-1", waterLevel: 1.9, pH: 6.9, dissolvedOxygen: 6.2, rainfall: 10 },
    { date: "2023-01-02", station: "SLM-2", waterLevel: 2.0, pH: 7.0, dissolvedOxygen: 6.1, rainfall: 6 },
    { date: "2023-01-03", station: "SLM-3", waterLevel: 2.2, pH: 7.1, dissolvedOxygen: 6.0, rainfall: 14 },
    { date: "2023-01-04", station: "SLM-4", waterLevel: 1.8, pH: 7.0, dissolvedOxygen: 6.2, rainfall: 4 },
    { date: "2023-01-05", station: "SLM-5", waterLevel: 2.1, pH: 6.8, dissolvedOxygen: 6.3, rainfall: 9 },
  ],
  Chennai: [
    { date: "2023-01-01", station: "CHN-1", waterLevel: 3.5, pH: 7.5, dissolvedOxygen: 7.0, rainfall: 18 },
    { date: "2023-01-02", station: "CHN-2", waterLevel: 3.4, pH: 7.6, dissolvedOxygen: 6.9, rainfall: 12 },
    { date: "2023-01-03", station: "CHN-3", waterLevel: 3.6, pH: 7.4, dissolvedOxygen: 6.8, rainfall: 25 },
    { date: "2023-01-04", station: "CHN-4", waterLevel: 3.2, pH: 7.3, dissolvedOxygen: 6.7, rainfall: 10 },
    { date: "2023-01-05", station: "CHN-5", waterLevel: 3.7, pH: 7.5, dissolvedOxygen: 6.9, rainfall: 20 },
  ],
  Trichy: [
    { date: "2023-01-01", station: "TRY-1", waterLevel: 2.3, pH: 7.0, dissolvedOxygen: 6.5, rainfall: 7 },
    { date: "2023-01-02", station: "TRY-2", waterLevel: 2.1, pH: 7.1, dissolvedOxygen: 6.6, rainfall: 11 },
    { date: "2023-01-03", station: "TRY-3", waterLevel: 2.4, pH: 6.9, dissolvedOxygen: 6.4, rainfall: 8 },
    { date: "2023-01-04", station: "TRY-4", waterLevel: 2.0, pH: 7.2, dissolvedOxygen: 6.7, rainfall: 6 },
    { date: "2023-01-05", station: "TRY-5", waterLevel: 2.2, pH: 7.0, dissolvedOxygen: 6.5, rainfall: 10 },
  ],
  Erode: [
    { date: "2023-01-01", station: "ERD-1", waterLevel: 1.7, pH: 6.8, dissolvedOxygen: 6.2, rainfall: 4 },
    { date: "2023-01-02", station: "ERD-2", waterLevel: 1.6, pH: 6.9, dissolvedOxygen: 6.3, rainfall: 7 },
    { date: "2023-01-03", station: "ERD-3", waterLevel: 1.8, pH: 7.0, dissolvedOxygen: 6.1, rainfall: 5 },
    { date: "2023-01-04", station: "ERD-4", waterLevel: 1.5, pH: 6.8, dissolvedOxygen: 6.0, rainfall: 9 },
    { date: "2023-01-05", station: "ERD-5", waterLevel: 1.9, pH: 6.9, dissolvedOxygen: 6.2, rainfall: 6 },
  ],
  Madurai: [
    { date: "2023-01-01", station: "MDU-1", waterLevel: 2.6, pH: 7.1, dissolvedOxygen: 6.8, rainfall: 11 },
    { date: "2023-01-02", station: "MDU-2", waterLevel: 2.4, pH: 7.2, dissolvedOxygen: 6.9, rainfall: 9 },
    { date: "2023-01-03", station: "MDU-3", waterLevel: 2.5, pH: 7.0, dissolvedOxygen: 6.7, rainfall: 14 },
    { date: "2023-01-04", station: "MDU-4", waterLevel: 2.7, pH: 7.3, dissolvedOxygen: 6.8, rainfall: 10 },
    { date: "2023-01-05", station: "MDU-5", waterLevel: 2.3, pH: 7.1, dissolvedOxygen: 6.6, rainfall: 12 },
  ],

  // ... other cities unchanged
};

export default function StationPage() {
  const { t } = useTranslation();
  const [selectedCity, setSelectedCity] = useState("Coimbatore");
  const [filteredData, setFilteredData] = useState([]);

  useEffect(() => {
    setFilteredData(cityDatasets[selectedCity] || []);
  }, [selectedCity]);

  const latest = filteredData[filteredData.length - 1] || {};
  const safe = filteredData.filter((s) => s.waterLevel >= 2).length;
  const moderate = filteredData.filter((s) => s.waterLevel >= 1.5 && s.waterLevel < 2).length;
  const critical = filteredData.filter((s) => s.waterLevel < 1.5).length;

  return (
    <div className="stations-wrapper">
      <Sidebar />
      <div className="stations-main">
        <Navbar />

        <div className="stations-content">
          {/* Header */}
          <div className="stations-header">
            <h2>{t("station.city_title", { city: selectedCity })}</h2>
            <div className="stations-counter">
              {t("station.total_records")}: {filteredData.length}
            </div>
          </div>

          {/* City Selector */}
          <div className="stations-filters">
            <select value={selectedCity} onChange={(e) => setSelectedCity(e.target.value)}>
              {Object.keys(cityDatasets).map((city) => (
                <option key={city} value={city}>{city}</option>
              ))}
            </select>
          </div>

          {/* KPI Cards */}
          <div className="stations-stats-grid">
            <div className="stations-card"><h3>{t("station.latest_water")}</h3><p>{latest.waterLevel || "-"}</p></div>
            <div className="stations-card"><h3>{t("station.ph_level")}</h3><p>{latest.pH || "-"}</p></div>
            <div className="stations-card"><h3>{t("station.dissolved_oxygen")}</h3><p>{latest.dissolvedOxygen || "-"}</p></div>
            <div className="stations-card"><h3>{t("station.rainfall")}</h3><p>{latest.rainfall || "-"}</p></div>
          </div>

          {/* Charts */}
          <div className="stations-charts-grid">
            <div className="stations-card">
              <h3>{t("station.water_rain_trend")}</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={filteredData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="waterLevel" stroke="#22c55e" />
                  <Line type="monotone" dataKey="rainfall" stroke="#3b82f6" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="stations-card">
              <h3>{t("station.ph_do_trend")}</h3>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={filteredData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="pH" stroke="#facc15" />
                  <Line type="monotone" dataKey="dissolvedOxygen" stroke="#ef4444" />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div className="stations-card">
              <h3>{t("station.status_distribution")}</h3>
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={[
                      { name: t("station.safe"), value: safe },
                      { name: t("station.moderate"), value: moderate },
                      { name: t("station.critical"), value: critical },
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
          </div>

          {/* Historical Table */}
          <div className="stations-card stations-table">
            <h3>{t("station.historical_data")}</h3>
            <table>
              <thead>
                <tr>
                  <th>{t("station.date")}</th>
                  <th>Station</th>
                  <th>{t("station.latest_water")}</th>
                  <th>{t("station.ph_level")}</th>
                  <th>{t("station.dissolved_oxygen")}</th>
                  <th>{t("station.rainfall")}</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((row, idx) => (
                  <tr key={idx}>
                    <td>{row.date}</td>
                    <td>{row.station}</td>
                    <td>{row.waterLevel}</td>
                    <td>{row.pH}</td>
                    <td>{row.dissolvedOxygen}</td>
                    <td>{row.rainfall}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
}
