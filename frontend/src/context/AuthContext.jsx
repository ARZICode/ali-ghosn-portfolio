import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  clearStoredToken,
  getCurrentUser,
  getStoredToken,
  login as loginRequest,
  logout as logoutRequest,
} from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(() => getStoredToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(() => Boolean(getStoredToken()));
  const [error, setError] = useState('');

  const verifySession = useCallback(async (activeToken) => {
    if (!activeToken) {
      setUser(null);
      setLoading(false);
      return null;
    }

    setLoading(true);
    setError('');
    try {
      const res = await getCurrentUser(activeToken);
      const currentUser = res?.data?.user || res?.user || null;
      setUser(currentUser);
      return currentUser;
    } catch (err) {
      clearStoredToken();
      setToken('');
      setUser(null);
      setError(err.message || 'Session expired');
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    verifySession(token);
  }, [token, verifySession]);

  const login = useCallback(async ({ email, password }) => {
    setLoading(true);
    setError('');
    try {
      const res = await loginRequest({ email, password });
      const nextToken = res?.data?.token || getStoredToken();
      const loggedInUser = res?.data?.user || null;

      setToken(nextToken);
      if (loggedInUser) {
        setUser(loggedInUser);
      } else if (nextToken) {
        await verifySession(nextToken);
      }

      return res;
    } catch (err) {
      const msg = err.message || 'Invalid credentials';
      setError(msg);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [verifySession]);

  const logout = useCallback(() => {
    logoutRequest();
    setToken('');
    setUser(null);
    setError('');
  }, []);

  const isAuthenticated = Boolean(token);
  const isAdmin = Boolean(
    user?.role === 'admin' || user?.is_admin === true || (isAuthenticated && !user)
  );

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        error,
        isAuthenticated,
        isAdmin,
        login,
        logout,
        refreshUser: () => verifySession(token),
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuthContext must be used inside AuthProvider');
  }
  return ctx;
};

export default AuthContext;