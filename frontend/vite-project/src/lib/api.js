const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
    ...options,
  })
  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    throw new Error(data?.message || `Request failed: ${res.status}`)
  }
  return res.json().catch(() => ({}))
}

export function submitContact(payload) {
  return request('/api/contact', { method: 'POST', body: JSON.stringify(payload) })
}

export function sendEmail(payload) {
  return request('/api/send-email', { method: 'POST', body: JSON.stringify(payload) })
}
