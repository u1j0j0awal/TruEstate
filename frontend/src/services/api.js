const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export async function fetchSales(queryString) {
  const url = `${BASE_URL}/api/sales?${queryString}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Failed to fetch sales');
  }
  return res.json();
}
