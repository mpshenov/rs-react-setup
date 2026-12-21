export interface Info {
  count: number;
  pages: number;
  next: string;
  prev: string | null;
}

export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead';
}

export interface CharacterResponse {
  info: Info;
  results: Character[];
}

export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}
