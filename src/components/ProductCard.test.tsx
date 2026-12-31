import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { ProductCard } from './ProductCard';
import { useCartStore } from '../store/useCartStore';

const product = {
  id: 1,
  title: 'Test Product',
  price: 42,
  description: 'desc',
  category: 'cat',
  image: 'img.png',
};

describe('ProductCard', () => {
  it('renders title and price', () => {
    render(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>,
    );
    expect(screen.getByText('Test Product')).toBeInTheDocument();
    expect(screen.getByText(/42/)).toBeInTheDocument();
  });

  it('adds product to cart on click', async () => {
    useCartStore.setState({ items: [] });
    render(
      <MemoryRouter>
        <ProductCard product={product} />
      </MemoryRouter>,
    );
    await userEvent.click(screen.getByRole('button', { name: /add to cart/i }));
    expect(useCartStore.getState().items).toHaveLength(1);
    expect(useCartStore.getState().items[0].id).toBe(1);
  });
});
