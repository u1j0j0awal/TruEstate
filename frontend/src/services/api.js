// API service: determines BASE_URL from several possible Vite env names
const BASE_URL =
  import.meta.env.VITE_API_URL ||
  import.meta.env.VITE_API_BASE_URL ||
  import.meta.env.VITE_BACKEND_URL ||
  'http://localhost:4000';

async function handleResponse(res) {
  if (!res.ok) {
    const text = await res.text().catch(() => '');
    const body = text ? text : res.statusText;
    const err = new Error(`HTTP ${res.status}: ${body}`);
    err.status = res.status;
    err.body = text;
    throw err;
  }
  return res.json();
}

export async function fetchSales(queryString) {
  const url = `${BASE_URL}/api/sales?${queryString}`;
  const res = await fetch(url);
  return handleResponse(res);
}
