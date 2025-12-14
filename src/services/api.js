const API_BASE_URL = 'http://localhost:8080';

export async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem('token');

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });

  if (!res.ok) {
    let message = 'Помилка запиту';
    try {
      const errorData = await res.json();
      message = errorData.message || message;
    } catch (_) {}
    throw new Error(message);
  }

  return res.json();
}
