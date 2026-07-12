import api from '../../../shared/services/api.js';

export async function getTripsApi() {
  const response = await api.get('/api/trips');
  return response.data;
}

export async function getTripApi(id) {
  const response = await api.get(`/api/trips/${id}`);
  return response.data;
}

export async function createTripApi(data) {
  const response = await api.post('/api/trips', data);
  return response.data;
}

export async function updateTripApi(id, data) {
  const response = await api.put(`/api/trips/${id}`, data);
  return response.data;
}

export async function updateTripStatusApi(id, data) {
  const response = await api.patch(`/api/trips/${id}/status`, data);
  return response.data;
}

export async function deleteTripApi(id) {
  const response = await api.delete(`/api/trips/${id}`);
  return response.data;
}
