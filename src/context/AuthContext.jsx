import { useState, useEffect } from 'react';
import { AuthContext } from './authContext';
import api from '../service/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(false);

  // const [user, setUser] = useState(() => {
  //   const savedUser = localStorage.getItem('user_data');
  //   return savedUser ? JSON.parse(savedUser) : null;
  // });

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedToken = localStorage.getItem('token');

    if (savedUser && savedToken) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, _password) => {
    try {
      const loginData = { email, password: _password };
      console.log('Отправка данных входа:', loginData);
      const response = await api.post('auth/login', loginData);

      const userData = response.data.user;
      const token = userData.accessToken;
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(userData));

      setUser(userData);
    } catch (error) {
      console.error('Ошибка при входе в систему:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  };

  const register = async (username, email, _password) => {
    try {
      const registerData = { username, email, password: _password };
      console.log('Отправка данных регистрации:', registerData);
      const response = await api.post('auth/register', registerData);

      if (response.data.user && response.data.user.accessToken) {
        const userData = response.data.user;
        const token = userData.accessToken;
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(userData));

        setUser(userData);
      }
    } catch (error) {
      console.error('Ошибка при регистрации:', {
        status: error.response?.status,
        data: error.response?.data,
        message: error.message
      });
      throw error;
    }
  };

  const logout = () => {
    try {
      const response = api.post('auth/logout', { refreshToken: localStorage.getItem('token') });
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      setUser(null);
    } catch (error) {
      console.error('Ошибка при выходе из системы', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>{children}</AuthContext.Provider>
  );
};
