import api from '../../../shared/services/api.js';

export async function getMaintenanceLogsApi() {
  const response = await api.get('/api/maintenance');
  return response.data;
}

export async function getMaintenanceLogApi(id) {
  const response = await api.get(`/api/maintenance/${id}`);
  return response.data;
}

export async function createMaintenanceLogApi(data) {
  const response = await api.post('/api/maintenance', data);
  return response.data;
}

export async function updateMaintenanceLogApi(id, data) {
  const response = await api.put(`/api/maintenance/${id}`, data);
  return response.data;
}

export async function deleteMaintenanceLogApi(id) {
  const response = await api.delete(`/api/maintenance/${id}`);
  return response.data;
}
