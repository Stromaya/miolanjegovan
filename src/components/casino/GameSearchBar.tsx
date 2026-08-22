import React from 'react';
import { useCasino } from '../../context/CasinoContext';
import { GameCategory } from '../../types/casino';
import { Search, X, Flame, Sparkles, Dices, CircleDot, Zap, SlidersHorizontal } from 'lucide-react';

interface FilterOption {
  id: GameCategory;
  label: string;
  icon?: string;
}

const CATEGORY_FILTERS: FilterOption[] = [
  { id: 'lobby', label: 'All Games', icon: '🎰' },
  { id: 'popular', label: 'Popular', icon: '🔥' },
  { id: 'new', label: 'New', icon: '✨' },
  { id: 'slots', label: 'Slots', icon: '🎲' },
  { id: 'live-blackjack', label: 'Live Blackjack', icon: '♠️' },
  { id: 'game-shows', label: 'Game Shows', icon: '🎡' },
  { id: 'live-casino', label: 'Live Casino', icon: '🔴' },
  { id: 'originals', label: 'Originals', icon: '⚡' },
  { id: 'bonus-buy', label: 'Bonus Buy', icon: '💎' },
  { id: 'megaways', label: 'Megaways', icon: '💥' },
  { id: 'providers', label: 'Providers', icon: '🏢' },
];

export const GameSearchBar: React.FC = () => {
  const { 
    searchQuery, 
    setSearchQuery, 
    selectedCategory, 
    setSelectedCategory,
    selectedProvider,
    setSelectedProvider
  } = useCasino();

  return (
    <div className="mb-6 space-y-3">
      
      {/* Search Input Bar (Matching wireframe pill search bar) */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search games, providers, categories..."
          className="w-full bg-white border border-[#d6ecf0] focus:border-[#00d285] focus:ring-2 focus:ring-[#00d285]/20 focus:outline-none pl-11 pr-10 py-3 rounded-full text-xs sm:text-sm text-slate-800 placeholder-slate-400 shadow-sm transition-all"
        />
        {searchQuery && (
          <button
            onClick={() => setSearchQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Category Pill Buttons (Horizontal scrollable pills matching "Button" row in wireframe) */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
        {CATEGORY_FILTERS.map((cat) => (
          <button
            key={cat.id}
            onClick={() => {
              setSelectedCategory(cat.id);
              if (selectedProvider) setSelectedProvider(null);
            }}
            className={`flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold transition-all ${
              selectedCategory === cat.id && !selectedProvider
                ? 'bg-[#00d285] text-white shadow-sm shadow-[#00d285]/30'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-[#d6ecf0]'
            }`}
          >
            {cat.icon && <span>{cat.icon}</span>}
            <span>{cat.label}</span>
          </button>
        ))}

        {selectedProvider && (
          <div className="flex-shrink-0 flex items-center gap-1.5 px-3 py-2 bg-purple-100 text-purple-800 border border-purple-200 rounded-full text-xs font-bold">
            <span>Provider: {selectedProvider}</span>
            <button onClick={() => setSelectedProvider(null)} className="hover:text-purple-950">
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

    </div>
  );
};
