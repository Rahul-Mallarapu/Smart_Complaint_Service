import { createContext, useContext, useState } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

  const getInitialAuth = () => {
    const token = localStorage.getItem('token');
    if (!token) return { token: null, role: null, email: null };
    try {
      const decoded = jwtDecode(token);
      return { token, role: decoded.role, email: decoded.sub };
    } catch {
      return { token: null, role: null, email: null };
    }
  };

  const [auth, setAuth] = useState(getInitialAuth);

  const login = (token) => {
    localStorage.setItem('token', token);
    const decoded = jwtDecode(token);
    setAuth({ token, role: decoded.role, email: decoded.sub });
  };

  const logout = () => {
    localStorage.removeItem('token');
    setAuth({ token: null, role: null, email: null });
  };

  return (
    <AuthContext.Provider value={{ auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);