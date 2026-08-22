import React, { useRef, useState } from 'react';
import { Game } from '../../types/casino';
import { GameCard } from './GameCard';
import { ChevronLeft, ChevronRight, LayoutGrid, ListFilter } from 'lucide-react';

interface GameRowCarouselProps {
  title: string;
  games: Game[];
  icon?: React.ReactNode;
}

export const GameRowCarousel: React.FC<GameRowCarouselProps> = ({ title, games, icon }) => {
  const rowRef = useRef<HTMLDivElement>(null);
  const [isGridMode, setIsGridMode] = useState(false);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const scrollAmount = direction === 'left' ? -380 : 380;
      rowRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (games.length === 0) return null;

  return (
    <section className="mb-8">
      {/* Row Header (Title + Show All pill + < > arrows as in wireframe) */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          {icon}
          <h2 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
            {title}
          </h2>
          <span className="text-xs font-bold text-slate-400">({games.length})</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Show All Toggle Button (Matching wireframe pill button) */}
          <button
            onClick={() => setIsGridMode(!isGridMode)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all ${
              isGridMode
                ? 'bg-slate-800 text-white'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-[#d6ecf0]'
            }`}
          >
            {isGridMode ? 'Show Carousel' : 'Show All'}
          </button>

          {/* Prev / Next Arrows */}
          {!isGridMode && (
            <div className="hidden sm:flex items-center gap-1">
              <button
                onClick={() => scroll('left')}
                className="w-7 h-7 rounded-full bg-white hover:bg-slate-50 border border-[#d6ecf0] text-slate-600 flex items-center justify-center transition-colors shadow-xs"
                aria-label="Scroll left"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => scroll('right')}
                className="w-7 h-7 rounded-full bg-white hover:bg-slate-50 border border-[#d6ecf0] text-slate-600 flex items-center justify-center transition-colors shadow-xs"
                aria-label="Scroll right"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Content: Carousel Row OR Expanded Full Grid */}
      {isGridMode ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {games.map((game) => (
            <div key={game.id} className="w-full flex justify-center">
              <GameCard game={game} />
            </div>
          ))}
        </div>
      ) : (
        <div
          ref={rowRef}
          className="flex items-center gap-3 sm:gap-4 overflow-x-auto pb-2 custom-scrollbar scroll-smooth"
        >
          {games.map((game) => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      )}
    </section>
  );
};
