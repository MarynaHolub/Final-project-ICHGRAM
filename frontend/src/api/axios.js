import axios from 'axios';

const api = axios.create({
  baseURL: '/api',
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;

// withCredentials: true - настройка разрешает браузеру отправлять cookie с запросами к другому origin (в нашем случае другой порт).
// Никаких localStorage, Authorization и request interceptors для JWT не требуется

// baseURL: 'http://localhost:3000/api',
