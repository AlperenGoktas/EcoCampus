import axios from 'axios';

// Backend ile iletişimi kuran ana yapı
const API = axios.create({
  baseURL: 'http://localhost:3000/api', // Backend'in çalıştığı adres
});

// Tarayıcı hafızasında token varsa her isteğe otomatik ekle
API.interceptors.request.use((req) => {
  const token = localStorage.getItem('token');
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;