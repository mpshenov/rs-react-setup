import { describe, it, expect, vi, beforeEach } from 'vitest';
import { useProductsStore } from './useProductsStore';
import * as api from '../api/products';

describe('useProductsStore', () => {
  beforeEach(() => {
    useProductsStore.setState({ products: [], status: 'idle', error: null });
    vi.restoreAllMocks();
  });

  it('fetches products on success', async () => {
    vi.spyOn(api, 'fetchProducts').mockResolvedValue([
      { id: 1, title: 'A', price: 10, description: '', category: '', image: '' },
    ]);
    await useProductsStore.getState().fetchProducts();
    expect(useProductsStore.getState().status).toBe('success');
    expect(useProductsStore.getState().products).toHaveLength(1);
  });

  it('sets error on failure', async () => {
    vi.spyOn(api, 'fetchProducts').mockRejectedValue(new Error('boom'));
    await useProductsStore.getState().fetchProducts();
    expect(useProductsStore.getState().status).toBe('error');
  });

  it('does not refetch if already success', async () => {
    const spy = vi.spyOn(api, 'fetchProducts').mockResolvedValue([]);
    useProductsStore.setState({ status: 'success', products: [] });
    await useProductsStore.getState().fetchProducts();
    expect(spy).not.toHaveBeenCalled();
  });
});
