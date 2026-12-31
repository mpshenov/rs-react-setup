import { describe, it, expect, vi, beforeEach } from 'vitest';
import { fetchProducts } from './products';

describe('fetchProducts', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('returns products on success', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => [{ id: 1, title: 'A', price: 10 }],
      }),
    );
    const result = await fetchProducts();
    expect(result).toEqual([{ id: 1, title: 'A', price: 10 }]);
    expect(result[0]).toHaveProperty('id');
    expect(result[0]).toHaveProperty('title');
  });

  it('throws on HTTP error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue({ ok: false, status: 500 }));
    await expect(fetchProducts()).rejects.toThrow(/HTTP 500/);
  });

  it('throws on network error', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('network')));
    await expect(fetchProducts()).rejects.toThrow(/Failed to fetch products/);
  });
});
