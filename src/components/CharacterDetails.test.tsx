import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CharacterDetails } from './CharacterDetails';

describe('CharacterDetails', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('displays name when data is loaded successfully', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: () =>
        Promise.resolve({
          id: 5,
          name: 'Jerry Smith',
          status: 'Alive',
          species: 'Human',
          image: 'jerry.png',
        }),
    } as Response);

    render(
      <MemoryRouter initialEntries={['/characters/5?page=2&search=jerry']}>
        <Routes>
          <Route path="/characters/:id" element={<CharacterDetails />} />
        </Routes>
      </MemoryRouter>,
    );

    expect(await screen.findByText(/Jerry Smith/iu)).toBeTruthy();

    const closeLink = screen.getByRole('link', { name: /close/iu });
    expect(closeLink.getAttribute('href')).toBe('/characters?page=2&search=jerry');
  });
});
