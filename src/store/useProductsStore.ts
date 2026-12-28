import { create } from 'zustand';
import { fetchProducts } from '../api/products';
import type { Product } from '../types/types';

type ProductsState = {
  products: Product[];
  status: 'idle' | 'loading' | 'success' | 'error';
  error: string | null;
  fetchProducts: () => Promise<void>;
};

export const useProductsStore = create<ProductsState>()((set, get) => ({
  products: [],
  status: 'idle',
  error: null,
  fetchProducts: async () => {
    if (get().status === 'success' || get().status === 'loading') return;
    set({ status: 'loading', error: null });
    try {
      const products = await fetchProducts();
      set({ products, status: 'success' });
    } catch (e) {
      set({ status: 'error', error: e instanceof Error ? e.message : 'Unknown' });
    }
  },
}));
