import api from '../../../shared/services/api.js';

export async function getExpensesApi() {
  const response = await api.get('/api/expenses');
  return response.data;
}

export async function getExpenseApi(id) {
  const response = await api.get(`/api/expenses/${id}`);
  return response.data;
}

export async function createExpenseApi(data) {
  const response = await api.post('/api/expenses', data);
  return response.data;
}

export async function updateExpenseApi(id, data) {
  const response = await api.put(`/api/expenses/${id}`, data);
  return response.data;
}

export async function deleteExpenseApi(id) {
  const response = await api.delete(`/api/expenses/${id}`);
  return response.data;
}
