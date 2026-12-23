import { Link, useSearchParams } from 'react-router-dom';
import type { Character } from '../types';

type CharacterCardProps = {
  character: Character;
};

export const CharacterCard = ({ character }: CharacterCardProps) => {
  const [searchParams] = useSearchParams();

  return (
    <Link
      className="character-card"
      to={{
        pathname: `/characters/${character.id}`,
        search: searchParams.toString(),
      }}
    >
      <h3>{character.name}</h3>
      <p>{character.status}</p>
    </Link>
  );
};
