<<<<<<< HEAD
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080"
});

// Adiciona token automaticamente
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = token;
  return config;
});

export default api;
=======
import axios from 'axios'

const api = axios.create({
  baseURL: 'http://localhost:8080'
})

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export default api
>>>>>>> 4862de7bfa527678ecd78ecbd2412ced816ce68e
