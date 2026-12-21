import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NavBar } from './components/NavBar';

it('renders navigation links', () => {
  render(
    <MemoryRouter>
      <NavBar />
    </MemoryRouter>,
  );
  expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /characters/iu })).toBeInTheDocument();
});
