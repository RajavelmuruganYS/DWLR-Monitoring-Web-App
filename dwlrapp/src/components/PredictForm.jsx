// src/components/PredictForm.jsx
import React, { useState } from 'react';
import { predict } from '../api/dwlrApi';

const initial = {
  Rainfall_mm: '',
  Temperature_C: '',
  pH: '',
  Dissolved_Oxygen_mg_L: '',
  Month: '',
  DayOfYear: '',
};

export default function PredictForm() {
  const [form, setForm] = useState(initial);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  function onChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function buildPayload() {
    return {
      Rainfall_mm: parseFloat(form.Rainfall_mm) || 0,
      Temperature_C: parseFloat(form.Temperature_C) || 0,
      pH: parseFloat(form.pH) || 0,
      Dissolved_Oxygen_mg_L: parseFloat(form.Dissolved_Oxygen_mg_L) || 0,
      Month: parseInt(form.Month || 0, 10),
      DayOfYear: parseInt(form.DayOfYear || 0, 10),
    };
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError('');
    setResult(null);
    setLoading(true);
    try {
      const data = await predict(buildPayload());
      setResult(data);
    } catch (err) {
      setError(err.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ maxWidth: 700 }}>
      <h3>Predict Groundwater Level</h3>
      <form onSubmit={onSubmit}>
        <label>Rainfall (mm)
          <input name="Rainfall_mm" value={form.Rainfall_mm} onChange={onChange} type="number" step="any" />
        </label><br />
        <label>Temperature (°C)
          <input name="Temperature_C" value={form.Temperature_C} onChange={onChange} type="number" step="any" />
        </label><br />
        <label>pH
          <input name="pH" value={form.pH} onChange={onChange} type="number" step="any" />
        </label><br />
        <label>Dissolved Oxygen (mg/L)
          <input name="Dissolved_Oxygen_mg_L" value={form.Dissolved_Oxygen_mg_L} onChange={onChange} type="number" step="any" />
        </label><br />
        <label>Month (1-12)
          <input name="Month" value={form.Month} onChange={onChange} type="number" />
        </label><br />
        <label>Day of Year (1-366)
          <input name="DayOfYear" value={form.DayOfYear} onChange={onChange} type="number" />
        </label><br />

        <button type="submit" disabled={loading}>
          {loading ? 'Predicting…' : 'Predict'}
        </button>
      </form>

      {error && <div style={{ color: 'red', marginTop: 12 }}>{error}</div>}

      {result && (
        <div style={{ marginTop: 12, padding: 12, border: '1px solid #ddd' }}>
          <h4>Result</h4>
          <div>Random Forest prediction: {result.rf_prediction ?? '—'}</div>
          <div>ARIMA forecast: {result.arima_forecast ?? '—'}</div>
          <div>
            <strong>Insights:</strong>
            <pre style={{ whiteSpace: 'pre-wrap' }}>{JSON.stringify(result.insights, null, 2)}</pre>
          </div>
        </div>
      )}
    </div>
  );
}
