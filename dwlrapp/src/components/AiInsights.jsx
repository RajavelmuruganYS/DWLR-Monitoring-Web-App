// src/components/AiInsights.jsx
import React, { useEffect, useState } from "react";
import { predict } from "../api/dwlrApi";
import groundwaterData from "../data/coimbatore_groundwater_2023.json";

export default function AiInsights() {
  const [prediction, setPrediction] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchPrediction();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function fetchPrediction() {
    try {
      setError("");
      setLoading(true);

      const last = groundwaterData[groundwaterData.length - 1];
      const payload = {
        Rainfall_mm: last.rainfall,
        Temperature_C: last.temperature ?? 28,
        pH: last.pH,
        Dissolved_Oxygen_mg_L: last.dissolvedOxygen,
        Month: new Date(last.date).getMonth() + 1,
        DayOfYear: Math.ceil(
          (new Date(last.date) - new Date(new Date(last.date).getFullYear(), 0, 0)) /
            (1000 * 60 * 60 * 24)
        ),
      };

      const res = await predict(payload);
      setPrediction(res);
    } catch (err) {
      console.error("Predict error:", err);
      setError(err?.message || "Prediction failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="chart-box wide">
      <h2>AI / ML Insights</h2>

      {loading && <p>Loading insights...</p>}

      {error && (
        <div style={{ color: "salmon", marginBottom: 8 }}>
          <strong>Error:</strong> {error}
        </div>
      )}

      {prediction && (
        <div style={{ textAlign: "left" }}>
          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <div style={{ minWidth: 180 }}>
              <strong>Random Forest (RF)</strong>
              <div style={{ fontSize: 20 }}>
                {prediction.rf_prediction != null ? prediction.rf_prediction.toFixed(2) : "—"}
              </div>
            </div>

            <div style={{ minWidth: 180 }}>
              <strong>ARIMA Forecast</strong>
              <div style={{ fontSize: 20 }}>
                {prediction.arima_forecast != null ? prediction.arima_forecast.toFixed(2) : "—"}
              </div>
            </div>
          </div>

          {prediction.insights && (
            <div style={{ marginTop: 12 }}>
              <strong>Insights</strong>
              <div style={{ marginTop: 8 }}>
                <ul>
                  {Object.entries(prediction.insights).map(([k, v]) => (
                    <li key={k}>
                      <strong>{k.replace(/_/g, " ")}:</strong> {String(v)}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>
      )}

      {/* optional: refresh button */}
      <div style={{ marginTop: 12 }}>
        <button onClick={fetchPrediction} disabled={loading}>
          {loading ? "Refreshing…" : "Refresh Insights"}
        </button>
      </div>
    </div>
  );
}
