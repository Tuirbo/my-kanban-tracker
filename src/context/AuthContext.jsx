import { useState } from 'react';
import { AuthContext } from './authContext';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem('user_data');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [loading, setLoading] = useState(false);

  const login = async (email, _password) => {
    setLoading(true);
    void _password;

    return new Promise((resolve) => {
      setTimeout(() => {
        const mockUser = { id: '1', email, name: email.split('@')[0] };
        localStorage.setItem('user_data', JSON.stringify(mockUser));
        localStorage.setItem('user_token', 'fake-jwt-token');

        setUser(mockUser);
        setLoading(false);
        resolve(mockUser);
      }, 1000);
    });
  };

  const logout = () => {
    localStorage.removeItem('user_data');
    localStorage.removeItem('user_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout }}>{children}</AuthContext.Provider>
  );
};
