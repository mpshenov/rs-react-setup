import { useState, useEffect } from 'react';
import { fetchCharacters } from '../api/fetchCharacters';
import { HttpError, type CharacterResponse } from '../types';

export function useCharacters(page: number, search: string) {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<CharacterResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetchCharacters(page, search, controller.signal);
        setData(response);
      } catch (err) {
        setData(null);
        if (err instanceof Error && err.name === 'AbortError') {
          return;
        }
        if (err instanceof HttpError && err.status === 404) {
          setError('Not found');
        } else if (err instanceof Error) {
          setError(err.message);
        } else {
          setError('Unknown Error');
        }
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadData();
    return () => {
      controller.abort();
    };
  }, [page, search]);

  return { data, isLoading, error };
}
