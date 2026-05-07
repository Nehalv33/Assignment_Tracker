import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const loadUser = async (currentToken) => {
    if (currentToken) {
      try {
        const res = await axios.get('http://localhost:5000/api/auth/me', {
          headers: { Authorization: `Bearer ${currentToken}` }
        });
        setUser(res.data);
      } catch (err) {
        console.error('Failed to load user', err);
        logout();
      }
    }
  };

  useEffect(() => {
    const init = async () => {
      await loadUser(token);
      setLoading(false);
    };
    init();
  }, [token]);

  const login = async (email, password) => {
    const res = await axios.post('http://localhost:5000/api/auth/login', { email, password });
    localStorage.setItem('token', res.data.token);
    setToken(res.data.token);
    await loadUser(res.data.token);
  };

  const register = async (email, password, accessCode) => {
    // Only register to backend, don't save token to context or local storage
    await axios.post('http://localhost:5000/api/auth/register', { email, password, accessCode });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
