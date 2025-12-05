import React, { useState, useEffect } from 'react';
import { X, Sparkles, Send, Loader2 } from 'lucide-react';
import { getGeminiRecommendations } from '../services/geminiService';
import { MOCK_MOVIES } from '../constants';
import MovieCard from './MovieCard';
import { Movie } from '../types';

interface GeminiModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GeminiModal: React.FC<GeminiModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Movie[]>([]);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState('');

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
        setQuery('');
        setResults([]);
        setHasSearched(false);
        setError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setResults([]);
    setError('');
    
    try {
        const ids = await getGeminiRecommendations(query);
        const recommendedMovies = MOCK_MOVIES.filter(m => ids.includes(m.id));
        setResults(recommendedMovies);
        if (recommendedMovies.length === 0) {
            setError("Couldn't find any perfect matches, but try searching for genres like 'Sci-Fi' or 'Comedy'.");
        }
    } catch (err) {
        setError('Something went wrong with the AI service. Please try again.');
    } finally {
        setLoading(false);
        setHasSearched(true);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-[#1b2530] w-full max-w-4xl rounded-xl shadow-2xl border border-white/10 overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-blue-900/20 to-purple-900/20">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg shadow-lg">
                    <Sparkles className="text-white w-6 h-6" />
                </div>
                <div>
                    <h2 className="text-xl font-bold text-white">Prime AI Assistant</h2>
                    <p className="text-xs text-gray-400">Powered by Gemini 2.5</p>
                </div>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                <X size={24} />
            </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
            {!hasSearched && !loading && (
                <div className="flex flex-col items-center justify-center h-48 text-center text-gray-400">
                    <Sparkles size={48} className="mb-4 text-gray-600 opacity-50" />
                    <p className="text-lg">Ask me anything!</p>
                    <p className="text-sm opacity-60">"Show me 90s action movies" or "I want to cry tonight"</p>
                </div>
            )}

            {loading && (
                <div className="flex flex-col items-center justify-center h-48">
                    <Loader2 className="w-12 h-12 text-prime-blue animate-spin mb-4" />
                    <p className="text-gray-300 animate-pulse">Analyzing library...</p>
                </div>
            )}

            {hasSearched && !loading && (
                <div>
                    <h3 className="text-lg font-medium text-white mb-4">
                        {results.length > 0 ? `Found ${results.length} recommendations:` : 'No results found.'}
                    </h3>
                    
                    {error && <p className="text-red-400 mb-4">{error}</p>}

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {results.map(movie => (
                            <div key={movie.id} className="scale-95 hover:scale-100 transition-transform">
                                <MovieCard movie={movie} />
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>

        {/* Footer / Input */}
        <div className="p-6 border-t border-white/10 bg-[#0f171e]">
            <form onSubmit={handleSearch} className="relative">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Describe what you want to watch..."
                    className="w-full bg-[#1b2530] text-white placeholder-gray-500 rounded-full py-4 pl-6 pr-14 focus:outline-none focus:ring-2 focus:ring-prime-blue border border-white/5 shadow-inner"
                    autoFocus
                />
                <button 
                    type="submit"
                    disabled={!query.trim() || loading}
                    className="absolute right-2 top-2 p-2 bg-prime-blue rounded-full text-white hover:bg-[#0090c1] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                    <Send size={20} className={loading ? 'opacity-0' : 'ml-0.5'} />
                    {loading && <div className="absolute inset-0 flex items-center justify-center"><Loader2 size={20} className="animate-spin" /></div>}
                </button>
            </form>
        </div>

      </div>
    </div>
  );
};

export default GeminiModal;