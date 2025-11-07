import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Juego {
  _id: string;
  nombre: string;
  descripcion: string;
  costo: number;
  icono: string;
  categoria: string;
  esGratuito: boolean;
  createdAt: string;
}

interface CarritoItem {
  juego: Juego;
  cantidad: number;
}

interface CartStore {
  items: CarritoItem[];
  addItem: (juego: Juego) => void;
  removeItem: (juegoId: string) => void;
  clearCart: () => void;
  getTotal: () => number;
  getItemCount: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (juego) => {
        const exists = get().items.some(item => item.juego._id === juego._id);
        if (exists) return;
        set(state => ({ items: [...state.items, { juego, cantidad: 1 }] }));
      },

      removeItem: (juegoId) => {
        set(state => ({
          items: state.items.filter(item => item.juego._id !== juegoId),
        }));
      },

      clearCart: () => set({ items: [] }),

      getTotal: () => get().items.reduce((sum, item) => sum + item.juego.costo, 0),

      getItemCount: () => get().items.length,
    }),
    { name: 'cart-storage' }
  )
);