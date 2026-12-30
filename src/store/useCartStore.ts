import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, CartState } from '../types/types';

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      add: (product: Product) =>
        set((state) => {
          const exists = state.items.some((i) => i.id === product.id);
          if (exists) {
            return {
              items: state.items.map((i) =>
                i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i,
              ),
            };
          }
          return { items: [...state.items, { ...product, quantity: 1 }] };
        }),

      remove: (id: number) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),

      changeQuantity: (id: number, quantity: number) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((i) => i.id !== id)
              : state.items.map((i) => (i.id === id ? { ...i, quantity } : i)),
        })),

      clearCart: () => set({ items: [] }),
    }),
    { name: 'mini-shop-cart' },
  ),
);

export const selectTotal = (state: CartState) =>
  state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

export const selectCount = (state: CartState) =>
  state.items.reduce((sum, i) => sum + i.quantity, 0);
