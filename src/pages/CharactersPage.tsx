import { useSearchParams } from 'react-router-dom';
import { SearchInput } from '../components/SearchInput';
import { useCharacters } from '../hooks/useCharacters';
import { CharacterCard } from '../components/CharacterCard';

export const CharactersPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const pageNumber = Number(searchParams.get('page')) || 1;

  const { data, isLoading, error } = useCharacters(pageNumber, searchQuery);

  const handleNextPage = () => {
    setSearchParams((prev: URLSearchParams) => {
      prev.set('page', String(pageNumber + 1));
      return prev;
    });
  };
  const handlePrevPage = () => {
    setSearchParams((prev: URLSearchParams) => {
      prev.set('page', String(Math.max(1, pageNumber - 1)));
      return prev;
    });
  };

  return (
    <div>
      <SearchInput />
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {data &&
        data.results.map((c) => <CharacterCard key={c.id} character={c} page={pageNumber} />)}

      <button onClick={handlePrevPage} disabled={pageNumber <= 1}>
        Previous
      </button>
      <button onClick={handleNextPage} disabled={!data?.info?.next}>
        Next
      </button>
    </div>
  );
};
