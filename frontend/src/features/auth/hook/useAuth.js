import { useContext } from 'react';
import { AuthContext } from '../auth.context.jsx';
import { loginApi, registerApi, logoutApi } from '../services/auth.api.js';

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthContextProvider');
  }

  const { user, setUser, loading } = context;

  async function login(email, password) {
    const data = await loginApi(email, password);
    setUser(data.user);
    return data.user;
  }

  async function register(fullName, email, password, roleName) {
    const data = await registerApi(fullName, email, password, roleName);
    setUser(data.user);
    return data.user;
  }

  async function logout() {
    await logoutApi();
    setUser(null);
  }

  return {
    user,
    loading,
    login,
    register,
    logout,
  };
}
export default useAuth;
