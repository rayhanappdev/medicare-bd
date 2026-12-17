const TOKEN_KEY = 'medicare_admin_token';

export const auth = {
  get token() { return localStorage.getItem(TOKEN_KEY); },
  set token(value) {
    if (value) localStorage.setItem(TOKEN_KEY, value);
    else localStorage.removeItem(TOKEN_KEY);
  },
  get isAdmin() { return Boolean(this.token); },
};

async function request(method, path, body) {
  const res = await fetch(path, {
    method,
    headers: {
      'Content-Type': 'application/json',
      ...(auth.token ? { Authorization: `Bearer ${auth.token}` } : {}),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const payload = await res.json().catch(() => ({}));
  if (!res.ok || payload.success === false) {
    throw new Error(payload.error || `Request failed (${res.status})`);
  }
  return payload.data;
}

export const api = {
  departments: () => request('GET', '/api/departments'),
  doctors: (params = {}) => request('GET', `/api/doctors?${new URLSearchParams(params)}`),
  doctor: (id) => request('GET', `/api/doctors/${id}`),
  slots: (id, date) => request('GET', `/api/doctors/${id}/slots?date=${date}`),
  createDoctor: (body) => request('POST', '/api/doctors', body),
  deleteDoctor: (id) => request('DELETE', `/api/doctors/${id}`),
  appointments: (params = {}) => request('GET', `/api/appointments?${new URLSearchParams(params)}`),
  book: (body) => request('POST', '/api/appointments', body),
  cancel: (id) => request('PATCH', `/api/appointments/${id}/cancel`, {}),
  reschedule: (id, body) => request('PATCH', `/api/appointments/${id}/reschedule`, body),
  complete: (id) => request('PATCH', `/api/appointments/${id}/complete`, {}),
  patients: (search = '') => request('GET', `/api/patients?search=${encodeURIComponent(search)}`),
  patientHistory: (id) => request('GET', `/api/patients/${id}/history`),
  prescriptions: (params = {}) => request('GET', `/api/prescriptions?${new URLSearchParams(params)}`),
  createPrescription: (body) => request('POST', '/api/prescriptions', body),
  stats: () => request('GET', '/api/stats'),
  login: (email, password) => request('POST', '/api/auth/login', { email, password }),
};
