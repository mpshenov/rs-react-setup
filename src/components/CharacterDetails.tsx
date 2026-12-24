import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useCharacterDetails } from '../hooks/useCharacterDetails';

export function CharacterDetails() {
  const { id } = useParams<{ id: string }>();
  const [searchParams] = useSearchParams();

  const { data, isLoading, error } = useCharacterDetails(id);

  return (
    <div className="detail-card">
      {isLoading && <p>Loading...</p>}
      {error && <p>{error}</p>}
      {data && (
        <div>
          <p>Name: {data.name}</p>
          <img src={data.image} alt={data.name} />
          <p>Status: {data.status}</p>
          <p>Species: {data.species}</p>
        </div>
      )}
      <Link className="btn-close" to={{ pathname: '/characters', search: searchParams.toString() }}>
        Close
      </Link>
    </div>
  );
}
