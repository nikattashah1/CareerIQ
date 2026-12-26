const URL = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api/applications').replace(
  /\/$/,
  ''
);
const API_ROOT = URL.replace(/\/applications$/, '');
const AUTH_URL = `${API_ROOT}/auth`;
const TOKEN_KEY = 'careeriq_token';
let unauthorizedHandler;

async function request(url, method = 'GET', body, authenticated = true) {
  const headers = body ? { 'Content-Type': 'application/json' } : {};
  const token = authenticated ? localStorage.getItem(TOKEN_KEY) : null;
  if (token) headers.Authorization = `Bearer ${token}`;

  const res = await fetch(url, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });
  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error('The server returned an invalid response');
  }
  if (res.status === 401 && authenticated && token) {
    clearToken();
    unauthorizedHandler?.();
  }
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);
export const setUnauthorizedHandler = (handler) => {
  unauthorizedHandler = handler;
};

export const register = (credentials) =>
  request(`${AUTH_URL}/register`, 'POST', credentials, false);
export const login = (credentials) => request(`${AUTH_URL}/login`, 'POST', credentials, false);
export const getProfile = () => request(`${AUTH_URL}/profile`);
export const updateProfile = (data) => request(`${AUTH_URL}/profile`, 'PUT', data);
export const getApplications = () => request(URL);
export const getApplication = (id) => request(`${URL}/${id}`);
export const createApplication = (data) => request(URL, 'POST', data);
export const updateApplication = (id, data) => request(`${URL}/${id}`, 'PUT', data);
export const deleteApplication = (id) => request(`${URL}/${id}`, 'DELETE');
