import api from '../../../shared/services/api.js';

export async function getDriversApi() {
  const response = await api.get('/api/drivers');
  return response.data;
}

export async function getDriverApi(id) {
  const response = await api.get(`/api/drivers/${id}`);
  return response.data;
}

export async function createDriverApi(data) {
  const response = await api.post('/api/drivers', data);
  return response.data;
}

export async function updateDriverApi(id, data) {
  const response = await api.put(`/api/drivers/${id}`, data);
  return response.data;
}

export async function deleteDriverApi(id) {
  const response = await api.delete(`/api/drivers/${id}`);
  return response.data;
}
