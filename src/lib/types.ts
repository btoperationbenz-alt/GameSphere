export type GameGenre = 'Strategy' | 'Action' | 'Puzzle' | 'RPG' | 'Sports' | 'Slots';

export interface Game {
  id: number;
  title: string;
  genre: GameGenre;
  description: string;
  imageUrl: string;
  imageHint: string;
  link: string;
  platforms: ('windows' | 'apple' | 'web')[];
  rating: number;
}

export interface NewsArticle {
  id: number;
  title: string;
  snippet: string;
  date: string;
  link: string;
  category: string;
}
