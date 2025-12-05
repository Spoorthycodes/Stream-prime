import React, { useState, useEffect } from 'react';
import { Search, Bell, User, Menu, Sparkles } from 'lucide-react';
import { ViewState } from '../types';

interface NavbarProps {
  onGeminiClick: () => void;
  activeView: ViewState;
  onViewChange: (view: ViewState) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onGeminiClick, activeView, onViewChange }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', value: ViewState.HOME },
    { label: 'Movies', value: ViewState.MOVIES },
    { label: 'TV Shows', value: ViewState.TV },
    { label: 'My Stuff', value: ViewState.MY_STUFF },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-colors duration-300 ${scrolled ? 'bg-[#0f171e]' : 'bg-gradient-to-b from-black/80 to-transparent'}`}>
      <div className="flex items-center justify-between px-4 md:px-12 py-4">
        
        {/* Left Side: Logo & Links */}
        <div className="flex items-center gap-8">
          <div 
            onClick={() => onViewChange(ViewState.HOME)}
            className="text-2xl font-bold text-prime-blue tracking-tighter cursor-pointer flex items-center gap-1"
          >
            Stream<span className="text-white">Prime</span>
            <div className="text-xs text-prime-blue mt-2 border border-prime-blue rounded px-1">✓</div>
          </div>
          
          <div className="hidden md:flex gap-6">
            {navLinks.map((link) => (
              <button
                key={link.value}
                onClick={() => onViewChange(link.value)}
                className={`text-sm font-medium transition-colors ${activeView === link.value ? 'text-white border-b-2 border-white pb-1' : 'text-prime-gray hover:text-white'}`}
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => onViewChange(ViewState.CATEGORIES)}
              className={`text-sm font-medium transition-colors ${activeView === ViewState.CATEGORIES ? 'text-white border-b-2 border-white pb-1' : 'text-prime-gray hover:text-white'}`}
            >
              Categories
            </button>
          </div>
        </div>

        {/* Right Side: Icons */}
        <div className="flex items-center gap-4 md:gap-6">
          <button 
            onClick={onGeminiClick}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 px-3 py-1.5 rounded-full text-xs md:text-sm font-bold hover:scale-105 transition-transform text-white border border-white/20 shadow-[0_0_15px_rgba(59,130,246,0.5)]"
          >
            <Sparkles size={16} className="fill-white" />
            <span className="hidden md:inline">Ask AI</span>
          </button>

          <Search className="w-6 h-6 text-prime-gray cursor-pointer hover:text-white" />
          <div className="hidden md:block w-px h-6 bg-gray-700 mx-1"></div>
          <Bell className="hidden md:block w-6 h-6 text-prime-gray cursor-pointer hover:text-white" />
          <User className="w-8 h-8 p-1 bg-gray-700 rounded-full text-gray-300 cursor-pointer hover:bg-gray-600" />
          <Menu className="md:hidden w-6 h-6 text-white" />
        </div>

      </div>
    </nav>
  );
};

export default Navbar;