import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: 'admin' | 'usuario';
  juegosComprados: string[];
  createdAt: string;
}

interface AuthState {
  usuario: Usuario | null;
  token: string | null;
  isAuthenticated: boolean;
}

interface AuthStore extends AuthState {
  login: (usuario: Usuario, token: string) => void;
  logout: () => void;
  updateUser: (usuario: Partial<Usuario>) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      usuario: null,
      token: null,
      isAuthenticated: false,

      login: (usuario, token) => {
        set({
          usuario: {
            ...usuario,
            juegosComprados: usuario.juegosComprados || [],
          },
          token,
          isAuthenticated: true,
        });
      },

      logout: () => {
        set({ usuario: null, token: null, isAuthenticated: false });
      },

      updateUser: (userData) => {
        set((state) => {
          if (!state.usuario) return state;
          return {
            usuario: { ...state.usuario, ...userData },
          };
        });
      },
    }),
    {
      name: 'auth-storage',
    }
  )
);