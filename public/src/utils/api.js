const BASE_URL = 'http://localhost:5000/api';

const request = async (path, { method = 'GET', body } = {}) => {
  let res;
  try {
    res = await fetch(`${BASE_URL}${path}`, {
      method,
      headers: body ? { 'Content-Type': 'application/json' } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new Error('Tidak dapat terhubung ke server. Pastikan backend sudah berjalan.');
  }

  if (res.status === 204) return null;

  const json = await res.json().catch(() => null);
  if (!res.ok) {
    const error = new Error(json?.message ?? `Permintaan gagal (${res.status}).`);
    error.errors = json?.errors ?? null; 
    throw error;
  }
  return json.data;
};

export const getTagihan = () => request('/tagihan');
export const createTagihan = (data) => request('/tagihan', { method: 'POST', body: data });
export const updateTagihan = (id, data) => request(`/tagihan/${id}`, { method: 'PUT', body: data });
export const setLunas = (id, lunas) => request(`/tagihan/${id}/lunas`, { method: 'PATCH', body: { lunas } });
export const deleteTagihan = (id) => request(`/tagihan/${id}`, { method: 'DELETE' });