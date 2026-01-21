// src/api/dwlrApi.js
const BASE_URL =
  process.env.REACT_APP_API_BASE_URL ||
  "https://dwlrapi-production.up.railway.app"; // <- production fallback

async function handleResponse(res) {
  const text = await res.text();
  let data;
  try {
    data = text ? JSON.parse(text) : {};
  } catch {
    data = text;
  }
  if (!res.ok) {
    const err = new Error(data?.message || `Request failed: ${res.status}`);
    err.status = res.status;
    err.body = data;
    throw err;
  }
  return data;
}

/** Health check - GET / */
export async function healthCheck() {
  const res = await fetch(`${BASE_URL}/`);
  return handleResponse(res);
}

/** Predict - POST /predict */
export async function predict(payload) {
  const url = `${BASE_URL}/predict`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}

/** History - GET /history */
export async function getHistory() {
  const res = await fetch(`${BASE_URL}/history`);
  return handleResponse(res);
}
