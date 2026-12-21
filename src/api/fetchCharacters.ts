import type { CharacterResponse } from '../types';
import { HttpError } from '../types';

export async function fetchCharacters(
  page: number,
  search: string,
  signal?: AbortSignal,
): Promise<CharacterResponse> {
  const url = `https://rickandmortyapi.com/api/character`;
  const params = new URLSearchParams({ page: `${page}` });
  if (search) {
    params.set('name', search);
  }

  const urlPageSearch = `${url}?${params}`;
  const response = await fetch(urlPageSearch, { signal: signal });
  if (!response.ok) {
    throw new HttpError(response.status, `HTTP error! Status: ${response.status}`);
  }
  const data = await response.json();
  return data;
}
