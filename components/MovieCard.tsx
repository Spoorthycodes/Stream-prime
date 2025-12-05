import React from 'react';
import { Play, Plus, Check, MoreHorizontal } from 'lucide-react';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
  isInWatchlist?: boolean;
  onToggleWatchlist?: (id: string) => void;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie, isInWatchlist = false, onToggleWatchlist }) => {
  return (
    <div className="group relative min-w-[200px] md:min-w-[280px] h-[112px] md:h-[157px] bg-[#1b2530] rounded-md transition-all duration-300 hover:z-20 hover:scale-110 origin-center cursor-pointer">
      <img 
        src={movie.thumbnailUrl} 
        alt={movie.title}
        className="w-full h-full object-cover rounded-md"
      />
      
      {/* Prime Label */}
      <div className="absolute top-2 left-2 z-10">
        <span className="text-[10px] font-bold text-prime-blue bg-white/10 backdrop-blur-md px-1 py-0.5 rounded">
          PRIME
        </span>
      </div>

      {/* Hover Info Overlay */}
      <div className="absolute inset-0 bg-black/80 opacity-0 group-hover:opacity-100 transition-opacity rounded-md flex flex-col justify-center items-center gap-2 p-2 shadow-2xl">
        <div className="flex gap-3">
            <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
                <Play size={16} fill="black" className="text-black ml-1"/>
            </div>
            
            <div 
              onClick={(e) => {
                e.stopPropagation();
                if (onToggleWatchlist) onToggleWatchlist(movie.id);
              }}
              className={`w-8 h-8 rounded-full border-2 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer ${isInWatchlist ? 'border-green-500 bg-green-500/20' : 'border-white/50'}`}
              title={isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
            >
                {isInWatchlist ? (
                  <Check size={16} className="text-green-500" />
                ) : (
                  <Plus size={16} className="text-white" />
                )}
            </div>
            
            <div className="w-8 h-8 rounded-full border border-white/50 flex items-center justify-center hover:bg-white/20 transition-colors cursor-pointer">
                <MoreHorizontal size={16} className="text-white"/>
            </div>
        </div>
        
        <p className="text-white font-bold text-sm text-center drop-shadow-md truncate w-full px-2">{movie.title}</p>
        
        <div className="flex gap-2 text-[10px] text-white/80 items-center">
            <span className="text-green-400 font-bold">{movie.matchScore}% match</span>
            <span className="border border-white/30 px-1 rounded">{movie.rating}</span>
            <span>{movie.type === 'series' ? 'TV Series' : 'Movie'}</span>
        </div>
        
        <div className="flex flex-wrap justify-center gap-1">
           {movie.genre.slice(0, 2).map(g => (
             <span key={g} className="text-[9px] text-gray-300">{g}</span>
           ))}
        </div>
      </div>
    </div>
  );
};

export default MovieCard;