import axios from 'axios';

const API_URL = 'https://backend-cloud-kitchen.onrender.com/api';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add auth token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Product APIs
export const getProducts = (category = '') => {
  const url = category ? `/products?category=${category}` : '/products';
  return api.get(url);
};

export const getProduct = (id) => api.get(`/products/${id}`);

export const createProduct = (productData) => api.post('/products', productData);

export const updateProduct = (id, productData) => api.put(`/products/${id}`, productData);

export const deleteProduct = (id) => api.delete(`/products/${id}`);

export const uploadImage = (formData) => {
  return api.post('/products/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

// Order APIs
export const createOrder = (orderData) => api.post('/orders', orderData);

export const getOrders = () => api.get('/orders');

export const getOrder = (id) => api.get(`/orders/${id}`);

export const updateOrderStatus = (id, status) => api.put(`/orders/${id}/status`, { status });

export const getTodayOrdersCount = () => api.get('/orders/stats/today');

// Admin APIs
export const adminLogin = (credentials) => api.post('/admin/login', credentials);

export const getAdminProfile = () => api.get('/admin/profile');

export default api;
