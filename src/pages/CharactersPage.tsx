import { useEffect } from 'react';
import { Outlet, useSearchParams } from 'react-router-dom';
import { CharacterCard } from '../components/CharacterCard';
import { SearchInput } from '../components/SearchInput';
import { useCharacters } from '../hooks/useCharacters';
import { usePagination } from '../hooks/usePagination';

export const CharactersPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const pageNumber = Number(searchParams.get('page')) || 1;

  const { data, isLoading, error } = useCharacters(pageNumber, searchQuery);
  const { handleNextPage, handlePrevPage } = usePagination(pageNumber);

  useEffect(() => {
    if (!searchParams.get('page')) {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          next.set('page', '1');
          return next;
        },
        { replace: true },
      );
    }
  }, [searchParams, setSearchParams]);

  return (
    <div className="page-container master-detail">
      <div className="list-column">
        <SearchInput />
        {isLoading && <p>Loading...</p>}
        {error && <p>{error}</p>}
        {!isLoading && data && (
          <>
            <div className="cards-grid">
              {data.results.map((c) => (
                <CharacterCard key={c.id} character={c} />
              ))}
            </div>
            <div className="pagination">
              <button onClick={handlePrevPage} disabled={pageNumber <= 1}>
                Previous
              </button>
              <button onClick={handleNextPage} disabled={!data.info.next}>
                Next
              </button>
            </div>
          </>
        )}
      </div>
      <div className="detail-column">
        <Outlet />
      </div>
    </div>
  );
};
