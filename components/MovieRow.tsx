import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Movie } from '../types';
import MovieCard from './MovieCard';

interface MovieRowProps {
  title: string;
  movies: Movie[];
  isOriginal?: boolean;
  watchlist?: Set<string>;
  onToggleWatchlist?: (id: string) => void;
}

const MovieRow: React.FC<MovieRowProps> = ({ title, movies, isOriginal, watchlist, onToggleWatchlist }) => {
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  if (movies.length === 0) return null;

  return (
    <div className="mb-8 px-4 md:px-12 relative group/row">
      <h2 className={`text-lg md:text-xl font-bold mb-3 ${isOriginal ? 'text-prime-blue' : 'text-white'}`}>
        {title}
      </h2>
      
      <div className="relative">
        <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/70 w-12 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity rounded-r-md"
        >
            <ChevronLeft className="text-white w-8 h-8" />
        </button>

        <div 
            ref={rowRef}
            className="flex gap-4 overflow-x-auto no-scrollbar pb-8 pt-4 -mx-4 px-4 md:-mx-12 md:px-12 scroll-smooth"
        >
            {movies.map(movie => (
            <MovieCard 
              key={movie.id} 
              movie={movie} 
              isInWatchlist={watchlist?.has(movie.id)}
              onToggleWatchlist={onToggleWatchlist}
            />
            ))}
        </div>

        <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-0 bottom-0 z-40 bg-black/50 hover:bg-black/70 w-12 flex items-center justify-center opacity-0 group-hover/row:opacity-100 transition-opacity rounded-l-md"
        >
            <ChevronRight className="text-white w-8 h-8" />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;