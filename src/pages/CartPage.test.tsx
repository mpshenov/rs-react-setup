import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CartPage } from './CartPage';
import { useCartStore } from '../store/useCartStore';

const product = { id: 1, title: 'A', price: 10, description: '', category: '', image: '' };

describe('CartPage', () => {
  it('shows empty message', () => {
    useCartStore.setState({ items: [] });
    render(<CartPage />);
    expect(screen.getByText(/empty/i)).toBeInTheDocument();
  });

  it('renders items and total', () => {
    useCartStore.setState({ items: [{ ...product, quantity: 2 }] });
    render(<CartPage />);
    expect(screen.getByText(/A/)).toBeInTheDocument();
    expect(screen.getByText(/Total: 20/)).toBeInTheDocument();
  });

  it('increments quantity', async () => {
    useCartStore.setState({ items: [{ ...product, quantity: 1 }] });
    render(<CartPage />);
    await userEvent.click(screen.getByRole('button', { name: '+' }));
    expect(useCartStore.getState().items[0].quantity).toBe(2);
  });
});
