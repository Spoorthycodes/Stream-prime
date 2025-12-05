import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import MovieCard from './components/MovieCard';
import GeminiModal from './components/GeminiModal';
import { CATEGORIES, MOCK_MOVIES } from './constants';
import { ViewState, Movie } from './types';
import { Plus } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>(ViewState.HOME);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  // Initial watchlist with a couple of items
  const [watchlist, setWatchlist] = useState<Set<string>>(new Set(['2', '5']));

  const toggleWatchlist = (id: string) => {
    setWatchlist(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const getFilteredMovies = (type: 'movie' | 'series') => {
    return MOCK_MOVIES.filter(m => m.type === type);
  };

  const getMoviesByGenre = (movies: Movie[], genre: string) => {
    return movies.filter(m => m.genre.includes(genre));
  };
  
  // Hero Logic
  const heroMovie = activeView === ViewState.TV 
    ? MOCK_MOVIES.find(m => m.type === 'series') || MOCK_MOVIES[0]
    : MOCK_MOVIES.find(m => m.type === 'movie') || MOCK_MOVIES[0];

  return (
    <div className="min-h-screen bg-[#0f171e] text-[#f2f4f8] font-sans pb-20">
      
      <Navbar 
        onGeminiClick={() => setIsAiModalOpen(true)} 
        activeView={activeView}
        onViewChange={setActiveView}
      />
      
      <main>
        {/* Render Hero only for Home, Movies, and TV */}
        {(activeView === ViewState.HOME || activeView === ViewState.MOVIES || activeView === ViewState.TV) && (
             <Hero movie={heroMovie} />
        )}

        {/* --- HOME VIEW --- */}
        {activeView === ViewState.HOME && (
            <div className="relative z-20 mt-[-50px] md:mt-[-100px] space-y-4">
                {CATEGORIES.map((category) => (
                    <MovieRow 
                        key={category.id} 
                        title={category.title} 
                        movies={category.movies}
                        isOriginal={category.id === 'prime-originals'}
                        watchlist={watchlist}
                        onToggleWatchlist={toggleWatchlist} 
                    />
                ))}
                <MovieRow 
                  title="Recommended For You" 
                  movies={[...MOCK_MOVIES].reverse()} 
                  watchlist={watchlist}
                  onToggleWatchlist={toggleWatchlist}
                />
            </div>
        )}

        {/* --- MOVIES VIEW --- */}
        {activeView === ViewState.MOVIES && (
           <div className="relative z-20 mt-[-50px] md:mt-[-100px] space-y-4">
              <MovieRow 
                title="Top Rated Movies" 
                movies={getFilteredMovies('movie').filter(m => m.matchScore > 90)} 
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
              <MovieRow 
                title="Action Movies" 
                movies={getMoviesByGenre(getFilteredMovies('movie'), 'Action')} 
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
              <MovieRow 
                title="Comedy Movies" 
                movies={getMoviesByGenre(getFilteredMovies('movie'), 'Comedy')} 
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
              <MovieRow 
                title="Sci-Fi Movies" 
                movies={getMoviesByGenre(getFilteredMovies('movie'), 'Sci-Fi')} 
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
           </div>
        )}

        {/* --- TV SHOWS VIEW --- */}
        {activeView === ViewState.TV && (
           <div className="relative z-20 mt-[-50px] md:mt-[-100px] space-y-4">
              <MovieRow 
                title="Bingeworthy TV Series" 
                movies={getFilteredMovies('series')} 
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
              <MovieRow 
                title="TV Dramas" 
                movies={getMoviesByGenre(getFilteredMovies('series'), 'Drama')} 
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
              <MovieRow 
                title="Sci-Fi & Fantasy Series" 
                movies={getMoviesByGenre(getFilteredMovies('series'), 'Sci-Fi').concat(getMoviesByGenre(getFilteredMovies('series'), 'Fantasy'))} 
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
           </div>
        )}

        {/* --- MY STUFF VIEW --- */}
        {activeView === ViewState.MY_STUFF && (
            <div className="pt-24 px-4 md:px-12 min-h-screen">
                <div className="flex items-end justify-between mb-8 border-b border-gray-700 pb-4">
                    <h1 className="text-3xl font-bold text-white">My Stuff</h1>
                    <div className="flex gap-4 text-sm font-medium">
                        <button className="text-white border-b-2 border-white pb-4 -mb-4.5">Watchlist</button>
                        <button className="text-gray-400 hover:text-white pb-4">Purchases</button>
                        <button className="text-gray-400 hover:text-white pb-4">Rentals</button>
                    </div>
                </div>

                {watchlist.size === 0 ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                        <Plus size={48} className="mb-4 opacity-50" />
                        <p className="text-xl">Your Watchlist is empty</p>
                        <p className="text-sm">Add movies and TV shows to keep track of what you want to watch.</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
                        {MOCK_MOVIES.filter(m => watchlist.has(m.id)).map(movie => (
                            <div key={movie.id} className="scale-100 hover:scale-105 transition-transform">
                                <MovieCard 
                                    movie={movie} 
                                    isInWatchlist={true}
                                    onToggleWatchlist={toggleWatchlist}
                                />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        )}

        {/* --- CATEGORIES VIEW --- */}
        {activeView === ViewState.CATEGORIES && (
             <div className="pt-24 px-4 md:px-12 min-h-screen">
                 <h1 className="text-3xl font-bold text-white mb-8">Categories</h1>
                 <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                     {Array.from(new Set(MOCK_MOVIES.flatMap(m => m.genre))).sort().map(genre => (
                         <div 
                            key={genre} 
                            className="h-32 bg-[#1b2530] hover:bg-[#253240] rounded-lg flex items-center justify-center cursor-pointer transition-colors border border-white/5 hover:border-prime-blue group relative overflow-hidden"
                         >
                            <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/50"></div>
                            <span className="text-xl font-bold text-white z-10 group-hover:scale-110 transition-transform">{genre}</span>
                         </div>
                     ))}
                 </div>
                 
                 <div className="mt-12">
                    <h2 className="text-xl font-bold mb-4">Featured Collections</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="h-40 bg-gradient-to-r from-blue-900 to-indigo-900 rounded-lg flex items-center justify-center cursor-pointer hover:shadow-lg hover:shadow-blue-500/20 transition-all">
                             <span className="text-2xl font-bold">Prime Originals</span>
                        </div>
                        <div className="h-40 bg-gradient-to-r from-purple-900 to-pink-900 rounded-lg flex items-center justify-center cursor-pointer hover:shadow-lg hover:shadow-purple-500/20 transition-all">
                             <span className="text-2xl font-bold">4K UHD</span>
                        </div>
                        <div className="h-40 bg-gradient-to-r from-green-900 to-teal-900 rounded-lg flex items-center justify-center cursor-pointer hover:shadow-lg hover:shadow-green-500/20 transition-all">
                             <span className="text-2xl font-bold">Kids & Family</span>
                        </div>
                    </div>
                 </div>
             </div>
        )}

      </main>

      <GeminiModal 
        isOpen={isAiModalOpen} 
        onClose={() => setIsAiModalOpen(false)} 
      />

      <footer className="mt-20 pt-10 pb-20 border-t border-gray-800 text-center text-sm text-gray-500 bg-[#0f171e]">
        <div className="flex justify-center gap-6 mb-4">
            <span className="hover:underline cursor-pointer">Terms and Privacy Notice</span>
            <span className="hover:underline cursor-pointer">Send us feedback</span>
            <span className="hover:underline cursor-pointer">Help</span>
        </div>
        <p>&copy; 1996-2025, StreamPrime, Inc. or its affiliates</p>
      </footer>
    </div>
  );
};

export default App;