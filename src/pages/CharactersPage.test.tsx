import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CharactersPage } from './CharactersPage';

describe('CharactersPage', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('renders loading indicator and then displays characters', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          info: { count: 2, pages: 1, next: null, prev: null },
          results: [
            { id: 1, name: 'Rick Sanchez', status: 'Alive', species: 'Human', image: 'rick.png' },
          ],
        }),
    } as Response);

    render(
      <MemoryRouter initialEntries={['/characters?page=1']}>
        <CharactersPage />
      </MemoryRouter>,
    );

    expect(screen.getByText(/loading/iu)).toBeTruthy();
    expect(await screen.findByText('Rick Sanchez')).toBeTruthy();
  });

  it('displays error message when API returns 404', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: false,
      status: 404,
    } as Response);

    render(
      <MemoryRouter initialEntries={['/characters?page=1&search=unknown']}>
        <CharactersPage />
      </MemoryRouter>,
    );

    expect(await screen.findByText(/not found/iu)).toBeTruthy();
  });
});
