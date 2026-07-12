import api from '../../../shared/services/api.js';

export async function getVehiclesApi() {
  const response = await api.get('/api/vehicles');
  return response.data;
}

export async function getVehicleApi(id) {
  const response = await api.get(`/api/vehicles/${id}`);
  return response.data;
}

export async function createVehicleApi(data) {
  const response = await api.post('/api/vehicles', data);
  return response.data;
}

export async function updateVehicleApi(id, data) {
  const response = await api.put(`/api/vehicles/${id}`, data);
  return response.data;
}

export async function deleteVehicleApi(id) {
  const response = await api.delete(`/api/vehicles/${id}`);
  return response.data;
}
