import React, { useRef } from 'react';
import { MOCK_PROVIDERS } from '../../data/mockData';
import { useCasino } from '../../context/CasinoContext';
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react';

export const ProviderList: React.FC = () => {
  const { setSelectedProvider, setSelectedCategory, selectedProvider } = useCasino();
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const amount = direction === 'left' ? -300 : 300;
      rowRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <section className="mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-indigo-500" />
          <h2 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
            Game Providers
          </h2>
          <span className="text-xs font-bold text-slate-400">({MOCK_PROVIDERS.length})</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSelectedCategory('providers')}
            className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-[#d6ecf0] transition-colors"
          >
            All Providers
          </button>
          <div className="hidden sm:flex items-center gap-1">
            <button
              onClick={() => scroll('left')}
              className="w-7 h-7 rounded-full bg-white hover:bg-slate-50 border border-[#d6ecf0] text-slate-600 flex items-center justify-center transition-colors shadow-xs"
              aria-label="Previous providers"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-7 h-7 rounded-full bg-white hover:bg-slate-50 border border-[#d6ecf0] text-slate-600 flex items-center justify-center transition-colors shadow-xs"
              aria-label="Next providers"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Provider Cards Carousel (Matching the tile logo + "00 Games" in wireframe) */}
      <div
        ref={rowRef}
        className="flex items-center gap-3 overflow-x-auto pb-2 custom-scrollbar scroll-smooth"
      >
        {MOCK_PROVIDERS.map((provider) => (
          <div
            key={provider.id}
            onClick={() => {
              setSelectedProvider(provider.name);
              setSelectedCategory('all');
            }}
            className={`flex-shrink-0 w-44 sm:w-52 bg-white hover:bg-slate-50 border rounded-2xl p-4 flex flex-col items-center justify-center text-center cursor-pointer shadow-sm hover:shadow-md transition-all group ${
              selectedProvider === provider.name
                ? 'border-[#00d285] ring-2 ring-[#00d285]/20 bg-[#f0fbf7]'
                : 'border-[#d6ecf0] hover:border-[#00d285]'
            }`}
          >
            {/* Logo Graphic Container (Matching block letters in wireframe) */}
            <div className="h-10 px-3 bg-gradient-to-r from-slate-100 to-slate-200 rounded-xl flex items-center justify-center mb-2 group-hover:scale-105 transition-transform">
              <span className="text-xs font-black tracking-wider text-slate-800 font-mono">
                {provider.logo}
              </span>
            </div>

            {/* Provider Name */}
            <h4 className="text-xs font-bold text-slate-800 group-hover:text-[#00a86b] transition-colors">
              {provider.name}
            </h4>

            {/* Game Count (e.g. "120 Games" as in wireframe) */}
            <span className="text-[11px] font-semibold text-slate-400 mt-0.5">
              {provider.gameCount} Games
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};
