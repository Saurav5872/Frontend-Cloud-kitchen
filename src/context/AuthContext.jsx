import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};

const API_URL = 'https://backend-cloud-kitchen.onrender.com/api';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');
    
    if (token && userRole) {
      try {
        const endpoint = userRole === 'admin' ? '/admin/profile' : '/users/profile';
        const response = await axios.get(`${API_URL}${endpoint}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser({ ...response.data, role: userRole });
      } catch (error) {
        localStorage.removeItem('token');
        localStorage.removeItem('userRole');
        setUser(null);
      }
    }
    setLoading(false);
  };

  const loginUser = async (email, password) => {
    const response = await axios.post(`${API_URL}/users/login`, { email, password });
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('userRole', 'user');
    setUser({ ...response.data, role: 'user' });
    return response.data;
  };

  const loginAdmin = async (email, password) => {
    const response = await axios.post(`${API_URL}/admin/login`, { email, password });
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('adminToken', response.data.token);
    localStorage.setItem('userRole', 'admin');
    setUser({ ...response.data, role: 'admin' });
    return response.data;
  };

  const register = async (name, email, password, phone, address) => {
    const response = await axios.post(`${API_URL}/users/register`, {
      name,
      email,
      password,
      phone,
      address
    });
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('userRole', 'user');
    setUser({ ...response.data, role: 'user' });
    return response.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('adminToken');
    localStorage.removeItem('userRole');
    setUser(null);
  };

  const value = {
    user,
    loading,
    loginUser,
    loginAdmin,
    register,
    logout,
    isAuthenticated: !!user
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};
