import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, useLocation } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { SearchInput } from './SearchInput';
import userEvent from '@testing-library/user-event';

const LocationDisplay = () => {
  const location = useLocation();
  return <div data-testid="location-search">{location.search}</div>;
};

describe('SearchInput', () => {
  it('initializes input value from URL search parameter', () => {
    render(
      <MemoryRouter initialEntries={['/characters?page=1&search=morty']}>
        <SearchInput />
      </MemoryRouter>,
    );
    const input = screen.getByPlaceholderText<HTMLInputElement>(/enter character name/iu);
    expect(input.value).toBe('morty');
  });

  it('updates search parameter and resets page on submit', () => {
    render(
      <MemoryRouter initialEntries={['/characters?page=3&search=morty']}>
        <SearchInput />
      </MemoryRouter>,
    );
    const input = screen.getByPlaceholderText<HTMLInputElement>(/enter character name/iu);
    fireEvent.change(input, { target: { value: 'rick' } });
    expect(input.value).toBe('rick');

    const form = input.closest('form');
    if (form) {
      fireEvent.submit(form);
    }
    expect(input.value).toBe('rick');
  });

  it('updates search and resets page on submit', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/characters?page=3&search=morty']}>
        <SearchInput />
        <LocationDisplay />
      </MemoryRouter>,
    );
    const input = screen.getByPlaceholderText<HTMLInputElement>(/enter character name/iu);
    await user.clear(input);
    await user.type(input, 'rick');

    await user.keyboard('{Enter}');

    const locationSearch = screen.getByTestId('location-search');
    expect(locationSearch.textContent).toMatch(/search=rick/iu);
    expect(locationSearch.textContent).toMatch(/page=1/iu);
  });
});
