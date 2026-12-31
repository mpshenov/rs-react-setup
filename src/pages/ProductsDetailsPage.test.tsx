import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { ProductDetailsPage } from './ProductDetailsPage';
import { useProductsStore } from '../store/useProductsStore';
import { useCartStore } from '../store/useCartStore';

const product = { id: 1, title: 'A', price: 10, description: 'd', category: '', image: '' };

function renderAt(id: number) {
  return render(
    <MemoryRouter initialEntries={[`/products/${id}`]}>
      <Routes>
        <Route path="/products/:id" element={<ProductDetailsPage />} />
      </Routes>
    </MemoryRouter>,
  );
}

describe('ProductDetailsPage', () => {
  it('renders product from store', async () => {
    useProductsStore.setState({ products: [product], status: 'success', error: null });
    renderAt(1);
    expect(await screen.findByText('A')).toBeInTheDocument();
  });

  it('adds to cart on click', async () => {
    useProductsStore.setState({ products: [product], status: 'success', error: null });
    useCartStore.setState({ items: [] });
    renderAt(1);
    await userEvent.click(await screen.findByRole('button', { name: /add to cart/iu }));
    expect(useCartStore.getState().items).toHaveLength(1);
  });

  it('shows not found for unknown id', async () => {
    useProductsStore.setState({ products: [product], status: 'success', error: null });
    renderAt(999);
    expect(await screen.findByText(/not found/iu)).toBeInTheDocument();
  });
});
