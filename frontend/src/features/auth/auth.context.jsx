import React, { createContext, useState, useEffect } from 'react';
import { meApi } from './services/auth.api.js';

export const AuthContext = createContext(null);

export function AuthContextProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function restoreSession() {
      try {
        const data = await meApi();
        if (data && data.user) {
          setUser(data.user);
        }
      } catch (error) {
        // No active session, ignore error
      } finally {
        setLoading(false);
      }
    }
    restoreSession();
  }, []);

  return (
    <AuthContext.Provider value={{ user, setUser, loading }}>
      {children}
    </AuthContext.Provider>
  );
}
