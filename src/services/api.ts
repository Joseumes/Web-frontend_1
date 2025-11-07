import axios from 'axios';
import { useAuthStore } from '../stores/useAuthStore';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});
api.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
interface AuthResponse {
  msg: string;
  token: string;
  usuario: any;
}

interface Juego {
  _id?: string;
  nombre: string;
  descripcion: string;
  costo: number;
  icono: string;
  categoria: string;
  esGratuito: boolean;
}

interface CartItem {
  juegoId: string;
  costo: number;
}
export const authAPI = {
  login: (email: string, password: string) =>
    api.post<AuthResponse>('/auth/login', { email, password }),

  register: (nombre: string, email: string, password: string) =>
    api.post<AuthResponse>('/auth/register', { nombre, email, password }),

  getProfile: () => api.get('/auth/profile'),
};

export const juegosAPI = {
  getAll: () => api.get<Juego[]>('/juegos'),
  getById: (id: string) => api.get<Juego>(`/juegos/${id}`),
  create: (juego: Omit<Juego, '_id'>) => api.post<Juego>('/juegos', juego),
  update: (id: string, juego: Partial<Juego>) => api.put<Juego>(`/juegos/${id}`, juego),
  delete: (id: string) => api.delete(`/juegos/${id}`),
};

export const comprasAPI = {
  create: (items: CartItem[]) => api.post('/compras', { items }),
  getUserCompras: () => api.get('/compras/usuario'),
};

export const rankingAPI = {
  create: (juegoId: string, puntaje: number, nombreUsuario: string) =>
    api.post(`/ranking/${juegoId}`, { puntaje, nombreUsuario }),

  getByGame: (juegoId: string) => api.get(`/ranking/${juegoId}`),
};

export default api;