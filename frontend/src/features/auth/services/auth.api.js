import api from '../../../shared/services/api.js';

export async function loginApi(email, password) {
  const response = await api.post('/api/auth/login', { email, password });
  return response.data;
}

export async function registerApi(full_name, email, password, role_name) {
  const response = await api.post('/api/auth/register', { full_name, email, password, role_name });
  return response.data;
}

export async function logoutApi() {
  const response = await api.get('/api/auth/logout');
  return response.data;
}

export async function meApi() {
  const response = await api.get('/api/auth/me');
  return response.data;
}
