import { describe, it, expect, beforeEach } from 'vitest';
import { useCartStore, selectTotal, selectCount } from './useCartStore';

const product = { id: 1, title: 'A', price: 10, description: '', category: '', image: '' };

beforeEach(() => {
  useCartStore.setState({ items: [] });
});

describe('useCartStore', () => {
  it('adds a new item with quantity 1', () => {
    useCartStore.getState().add(product);
    expect(useCartStore.getState().items).toEqual([{ ...product, quantity: 1 }]);
  });

  it('increments quantity for existing item', () => {
    useCartStore.getState().add(product);
    useCartStore.getState().add(product);
    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });

  it('removes item', () => {
    useCartStore.getState().add(product);
    useCartStore.getState().remove(1);
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('changeQuantity <= 0 removes item', () => {
    useCartStore.getState().add(product);
    useCartStore.getState().changeQuantity(1, 0);
    expect(useCartStore.getState().items).toEqual([]);
  });

  it('selectTotal and selectCount', () => {
    useCartStore.getState().add(product);
    useCartStore.getState().add(product);
    const state = useCartStore.getState();
    expect(selectTotal(state)).toBe(20);
    expect(selectCount(state)).toBe(2);
  });
});
