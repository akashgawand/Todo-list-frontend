import axios from 'axios';

const API_BASE_URL ='http://localhost:5000/api';

const authApi = axios.create({
  baseURL: `${API_BASE_URL}/auth`,
  headers: {
    'Content-Type': 'application/json'
  }
});

export const register = (data) => authApi.post('/register', data);
export const login = (data) => authApi.post('/login', data);
export const getProfile = (token) => authApi.get('/profile', {
  headers: { Authorization: `Bearer ${token}` }
});
export const updateProfile = (data, token) => authApi.put('/profile', data, {
  headers: { Authorization: `Bearer ${token}` }
});

export default authApi;
