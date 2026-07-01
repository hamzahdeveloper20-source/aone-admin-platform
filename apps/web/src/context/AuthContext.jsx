import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api, setAccessToken, getAccessToken } from '../api/client.js';
import { ROLE_HOME } from '@aone/shared';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [needsSetup, setNeedsSetup] = useState(null);

  const checkSetup = useCallback(async () => {
    try {
      const data = await api.get('/setup/status');
      setNeedsSetup(data.needsSetup);
      return data.needsSetup;
    } catch {
      setNeedsSetup(true);
      return true;
    }
  }, []);

  const refreshUser = useCallback(async () => {
    const token = getAccessToken();
    if (!token) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const data = await api.get('/auth/me');
      setUser(data.user);
    } catch {
      setAccessToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    (async () => {
      await checkSetup();
      await refreshUser();
    })();
  }, [checkSetup, refreshUser]);

  const login = async (email, password) => {
    const data = await api.post('/auth/login', { email, password });
    setAccessToken(data.accessToken);
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      /* ignore */
    }
    setAccessToken(null);
    setUser(null);
  };

  const roleHome = user ? ROLE_HOME[user.role] : '/login';

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        needsSetup,
        isAuthenticated: !!user,
        login,
        logout,
        refreshUser,
        checkSetup,
        roleHome,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
