const URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/applications';

async function request(path = '', method = 'GET', body) {
  const res = await fetch(URL + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
}

export const getApplications = () => request();
export const createApplication = (data) => request('', 'POST', data);
export const updateApplication = (id, data) => request(`/${id}`, 'PUT', data);
export const deleteApplication = (id) => request(`/${id}`, 'DELETE');
