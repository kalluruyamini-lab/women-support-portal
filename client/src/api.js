const BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const CATEGORIES = [
  { value: 'Rights', label: "Women's Rights" },
  { value: 'Scheme', label: 'Government Schemes' },
  { value: 'Helpline', label: 'Helplines' },
  { value: 'Organization', label: 'Support Organizations' }
];

export const categoryLabel = (value) => CATEGORIES.find((c) => c.value === value)?.label || value;

export async function api(path, { method = 'GET', body } = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${BASE}/api${path}`, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { Authorization: `Bearer ${token}` })
    },
    body: body && JSON.stringify(body)
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && token) {
      localStorage.removeItem('token');
      window.location.assign('/admin/login');
    }
    throw new Error(data.message || 'Request failed');
  }
  return data;
}
