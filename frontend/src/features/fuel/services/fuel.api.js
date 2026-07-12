import api from '../../../shared/services/api.js';

export async function getFuelLogsApi() {
  const response = await api.get('/api/fuel-logs');
  return response.data;
}

export async function getFuelLogApi(id) {
  const response = await api.get(`/api/fuel-logs/${id}`);
  return response.data;
}

export async function createFuelLogApi(data) {
  const response = await api.post('/api/fuel-logs', data);
  return response.data;
}

export async function updateFuelLogApi(id, data) {
  const response = await api.put(`/api/fuel-logs/${id}`, data);
  return response.data;
}

export async function deleteFuelLogApi(id) {
  const response = await api.delete(`/api/fuel-logs/${id}`);
  return response.data;
}
