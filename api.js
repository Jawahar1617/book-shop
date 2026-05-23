import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const loginUser = (data) => API.post('/api/auth/login', data);
export const registerUser = (data) => API.post('/api/auth/register', data);
export const forgotPassword = (email) => API.post('/api/auth/forgot-password', { email });
export const verifyOTP = (email, otp) => API.post('/api/auth/verify-otp', { email, otp });
export const resetPassword = (email, otp, newPassword) => API.post('/api/auth/reset-password', { email, otp, newPassword });

// Books
export const getMyBooks = () => API.get('/api/books/my-books');
export const getPopularBooks = () => API.get('/api/books/popular');
export const getBookStats = () => API.get('/api/books/stats');
export const getBook = (id) => API.get(`/api/books/${id}`);
export const createBook = (data) => API.post('/api/books', data);
export const updateBook = (id, data) => API.put(`/api/books/${id}`, data);
export const deleteBook = (id) => API.delete(`/api/books/${id}`);
export const buyBook = (id) => API.post(`/api/books/${id}/buy`);

// User
export const getUserProfile = () => API.get('/api/user/profile');
export const updateProfile = (data) => API.put('/api/user/profile', data);
export const changePassword = (data) => API.put('/api/user/change-password', data);

export default API;