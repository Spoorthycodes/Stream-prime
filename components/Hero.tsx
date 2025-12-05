import React from 'react';
import { Play, Plus, Info } from 'lucide-react';
import { Movie } from '../types';

interface HeroProps {
  movie: Movie;
}

const Hero: React.FC<HeroProps> = ({ movie }) => {
  return (
    <div className="relative w-full h-[55vh] md:h-[85vh]">
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img 
          src={movie.heroUrl} 
          alt={movie.title}
          className="w-full h-full object-cover object-center"
        />
        {/* Gradient Overlay - Left side fade and bottom fade */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0f171e] via-[#0f171e]/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f171e] via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-center h-full px-4 md:px-12 max-w-3xl pt-20">
        <div className="flex items-center gap-2 mb-2">
           {movie.isOriginal && (
             <span className="text-prime-blue uppercase text-xs font-bold tracking-widest">Original</span>
           )}
        </div>
        
        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg leading-tight">
          {movie.title}
        </h1>
        
        <div className="flex items-center gap-4 text-white/90 text-sm md:text-base mb-6 font-medium">
          <span className="text-green-400 font-bold">{movie.matchScore}% Match</span>
          <span>{movie.year}</span>
          <span className="border border-white/40 px-1 rounded text-xs">{movie.rating}</span>
          <span className="hidden md:inline">{movie.genre.join(', ')}</span>
        </div>

        <p className="text-white/80 text-sm md:text-lg mb-8 line-clamp-3 md:line-clamp-none max-w-2xl drop-shadow-md">
          {movie.description}
        </p>

        <div className="flex items-center gap-4">
          <button className="flex items-center gap-3 bg-white text-black px-6 md:px-8 py-3 rounded hover:bg-white/90 transition-colors font-bold text-base md:text-lg">
            <div className="bg-black text-white rounded-full p-1">
              <Play size={16} fill="white" />
            </div>
            Play
          </button>
          
          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors group border-2 border-transparent hover:border-white">
            <Plus size={24} className="text-white" />
          </button>
          
          <button className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm transition-colors group border-2 border-transparent hover:border-white">
            <Info size={24} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Hero;