import { Link } from 'react-router-dom';
import type { Character } from '../types';

type CharacterCardProps = {
  character: Character;
  page: number;
};

export const CharacterCard = ({ character, page }: CharacterCardProps) => (
  <Link to={`/characters/${character.id}?page=${page}`}>
    <div>
      <h3>{character.name}</h3>
      <p>{character.status}</p>
    </div>
  </Link>
);
