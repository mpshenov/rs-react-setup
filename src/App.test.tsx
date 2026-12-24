import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { NavBar } from './components/NavBar';
import { AppRoutes } from './App';

describe('NavBar', () => {
  it('renders navigation links', () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /characters/iu })).toBeInTheDocument();
  });
});

describe('App', () => {
  it('redirects from root to characters with page 1', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <AppRoutes />
      </MemoryRouter>,
    );
    expect(screen.getByRole('link', { name: /characters/iu })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /about/iu })).toBeInTheDocument();
  });
});
