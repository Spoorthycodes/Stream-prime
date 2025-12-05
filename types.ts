export interface Movie {
  id: string;
  title: string;
  description: string;
  thumbnailUrl: string;
  heroUrl: string;
  genre: string[];
  rating: string;
  year: number;
  matchScore: number; // e.g. 98%
  isOriginal?: boolean;
  type: 'movie' | 'series';
}

export interface Category {
  id: string;
  title: string;
  movies: Movie[];
}

export enum ViewState {
  HOME = 'HOME',
  MOVIES = 'MOVIES',
  TV = 'TV',
  MY_STUFF = 'MY_STUFF',
  CATEGORIES = 'CATEGORIES'
}