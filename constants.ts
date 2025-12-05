import { Movie, Category } from './types';

export const MOCK_MOVIES: Movie[] = [
  {
    id: '1',
    title: 'Interstellar Horizons',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
    thumbnailUrl: 'https://picsum.photos/seed/interstellar/400/225',
    heroUrl: 'https://picsum.photos/seed/interstellar_hero/1920/800',
    genre: ['Sci-Fi', 'Adventure', 'Drama'],
    rating: 'PG-13',
    year: 2024,
    matchScore: 98,
    isOriginal: true,
    type: 'movie'
  },
  {
    id: '2',
    title: 'The Silent Sea',
    description: 'During a perilous 24-hour mission on the moon, space explorers try to retrieve samples from an abandoned research facility.',
    thumbnailUrl: 'https://picsum.photos/seed/silentsea/400/225',
    heroUrl: 'https://picsum.photos/seed/silentsea_hero/1920/800',
    genre: ['Thriller', 'Sci-Fi'],
    rating: 'TV-MA',
    year: 2023,
    matchScore: 95,
    isOriginal: true,
    type: 'series'
  },
  {
    id: '3',
    title: 'Cyber Punk City',
    description: 'In a dystopian future, a mercenary outlaw chases a one-of-a-kind implant that is the key to immortality.',
    thumbnailUrl: 'https://picsum.photos/seed/cyber/400/225',
    heroUrl: 'https://picsum.photos/seed/cyber_hero/1920/800',
    genre: ['Action', 'Sci-Fi'],
    rating: 'R',
    year: 2077,
    matchScore: 89,
    type: 'movie'
  },
  {
    id: '4',
    title: 'Medieval Kingdom',
    description: 'Warring factions clash for control of the Iron Throne as an ancient enemy returns after being dormant for thousands of years.',
    thumbnailUrl: 'https://picsum.photos/seed/medieval/400/225',
    heroUrl: 'https://picsum.photos/seed/medieval_hero/1920/800',
    genre: ['Fantasy', 'Drama'],
    rating: 'TV-MA',
    year: 2019,
    matchScore: 99,
    type: 'series'
  },
  {
    id: '5',
    title: 'Laugh Out Loud',
    description: 'A stand-up comedy special that pushes boundaries and explores modern life with hilarious insights.',
    thumbnailUrl: 'https://picsum.photos/seed/laugh/400/225',
    heroUrl: 'https://picsum.photos/seed/laugh_hero/1920/800',
    genre: ['Comedy', 'Stand-up'],
    rating: 'TV-14',
    year: 2022,
    matchScore: 85,
    type: 'movie'
  },
  {
    id: '6',
    title: 'Ocean Deep',
    description: 'A documentary crew discovers a prehistoric shark while exploring the deepest part of the ocean.',
    thumbnailUrl: 'https://picsum.photos/seed/ocean/400/225',
    heroUrl: 'https://picsum.photos/seed/ocean_hero/1920/800',
    genre: ['Action', 'Horror', 'Documentary'],
    rating: 'PG-13',
    year: 2021,
    matchScore: 91,
    type: 'movie'
  },
  {
    id: '7',
    title: 'The Great Chef',
    description: 'A young chef from the fine dining world returns home to run his family sandwich shop.',
    thumbnailUrl: 'https://picsum.photos/seed/chef/400/225',
    heroUrl: 'https://picsum.photos/seed/chef_hero/1920/800',
    genre: ['Drama', 'Comedy'],
    rating: 'TV-MA',
    year: 2023,
    matchScore: 97,
    type: 'series'
  },
  {
    id: '8',
    title: 'Speed Racer',
    description: 'A young driver aspires to be champion of the racing world with the help of his high-tech car.',
    thumbnailUrl: 'https://picsum.photos/seed/speed/400/225',
    heroUrl: 'https://picsum.photos/seed/speed_hero/1920/800',
    genre: ['Action', 'Family'],
    rating: 'PG',
    year: 2008,
    matchScore: 88,
    type: 'movie'
  },
  {
    id: '9',
    title: 'Haunted Manor',
    description: 'A family moves into a secluded mansion, unaware of its dark history and the spirits that dwell within.',
    thumbnailUrl: 'https://picsum.photos/seed/haunted/400/225',
    heroUrl: 'https://picsum.photos/seed/haunted_hero/1920/800',
    genre: ['Horror', 'Mystery'],
    rating: 'R',
    year: 2020,
    matchScore: 82,
    type: 'movie'
  },
  {
    id: '10',
    title: 'Love in Paris',
    description: 'Two strangers meet in the city of lights and embark on a romantic journey that changes their lives forever.',
    thumbnailUrl: 'https://picsum.photos/seed/paris/400/225',
    heroUrl: 'https://picsum.photos/seed/paris_hero/1920/800',
    genre: ['Romance', 'Drama'],
    rating: 'PG-13',
    year: 2018,
    matchScore: 93,
    type: 'movie'
  },
  {
    id: '11',
    title: 'Space Frontier',
    description: 'The crew of the USS Enterprise explores the furthest reaches of uncharted space.',
    thumbnailUrl: 'https://picsum.photos/seed/startrek/400/225',
    heroUrl: 'https://picsum.photos/seed/startrek_hero/1920/800',
    genre: ['Sci-Fi', 'Adventure'],
    rating: 'TV-14',
    year: 2017,
    matchScore: 94,
    type: 'series'
  },
  {
    id: '12',
    title: 'Office Life',
    description: 'A mockumentary on a group of typical office workers, where the workday consists of ego clashes and inappropriate behavior.',
    thumbnailUrl: 'https://picsum.photos/seed/office/400/225',
    heroUrl: 'https://picsum.photos/seed/office_hero/1920/800',
    genre: ['Comedy'],
    rating: 'TV-14',
    year: 2005,
    matchScore: 98,
    type: 'series'
  }
];

export const CATEGORIES: Category[] = [
  {
    id: 'prime-originals',
    title: 'Prime Originals and Exclusives',
    movies: [MOCK_MOVIES[0], MOCK_MOVIES[1], MOCK_MOVIES[3], MOCK_MOVIES[6]]
  },
  {
    id: 'top-rated',
    title: 'Top Rated Movies',
    movies: [MOCK_MOVIES[0], MOCK_MOVIES[2], MOCK_MOVIES[4], MOCK_MOVIES[9], MOCK_MOVIES[7]]
  },
  {
    id: 'action',
    title: 'Action and Adventure',
    movies: [MOCK_MOVIES[2], MOCK_MOVIES[5], MOCK_MOVIES[7], MOCK_MOVIES[0], MOCK_MOVIES[3]]
  },
  {
    id: 'comedy',
    title: 'Comedy',
    movies: [MOCK_MOVIES[4], MOCK_MOVIES[6], MOCK_MOVIES[7], MOCK_MOVIES[11]]
  }
];