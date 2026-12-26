import { useEffect, useMemo, useState } from 'react';
import * as api from '../api';
import AuthContext from './authContext';

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => api.getToken());
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(api.getToken()));
  const [authMessage, setAuthMessage] = useState('');
  const [profileError, setProfileError] = useState('');

  useEffect(() => {
    const handleUnauthorized = () => {
      api.clearToken();
      setToken(null);
      setUser(null);
      setLoading(false);
      setAuthMessage('Your session has expired. Please log in again.');
    };
    api.setUnauthorizedHandler(handleUnauthorized);
    return () => api.setUnauthorizedHandler(null);
  }, []);

  useEffect(() => {
    if (!token) return undefined;

    let active = true;
    api
      .getProfile()
      .then((profile) => {
        if (active) {
          setUser(profile);
          setProfileError('');
        }
      })
      .catch((error) => {
        if (active) setProfileError(error.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const value = useMemo(
    () => ({
      token,
      user,
      loading,
      authMessage,
      profileError,
      updateUser: setUser,
      signIn: (nextToken) => {
        api.setToken(nextToken);
        setToken(nextToken);
        setLoading(true);
        setProfileError('');
        setAuthMessage('');
      },
      signOut: () => {
        api.clearToken();
        setToken(null);
        setUser(null);
        setLoading(false);
        setProfileError('');
        setAuthMessage('');
      },
    }),
    [token, user, loading, authMessage, profileError]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
