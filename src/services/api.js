import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL ='http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});


api.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle 401 errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      Cookies.remove('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);


export const getAllLists = () => api.get('/lists');
export const getListById = (id) => api.get(`/lists/${id}`);
export const createList = (data) => api.post('/lists', data);
export const updateList = (id, data) => api.put(`/lists/${id}`, data);
export const deleteList = (id) => api.delete(`/lists/${id}`);

// Todo API calls
export const addTodoItem = (listId, data) => api.post(`/lists/${listId}/todos`, data);
export const updateTodoItem = (id, data) => api.put(`/todos/${id}`, data);
export const deleteTodoItem = (id) => api.delete(`/todos/${id}`);

export default api;
