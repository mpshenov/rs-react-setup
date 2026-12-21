import { useState, useEffect } from 'react';
import { HttpError, type Character } from '../types';

export function useCharacterDetails(id: string | undefined) {
  const [isLoading, setIsLoading] = useState(true);
  const [data, setData] = useState<Character | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadData() {
      try {
        setIsLoading(true);
        setError(null);
        const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
          signal: controller.signal,
        });
        if (!response.ok) {
          throw new HttpError(response.status, `Error status: ${response.status}`);
        }
        const result: Character = await response.json();
        setData(result);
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
  }, [id]);

  return { data, isLoading, error };
}
