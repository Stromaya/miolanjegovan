import React, { useRef } from 'react';
import { MOCK_TOURNAMENTS } from '../../data/mockData';
import { useCasino } from '../../context/CasinoContext';
import { Trophy, Clock, Users, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

export const TournamentsSection: React.FC = () => {
  const { setMainView } = useCasino();
  const rowRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (rowRef.current) {
      const amount = direction === 'left' ? -350 : 350;
      rowRef.current.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <section className="mb-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-3.5">
        <div className="flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-500" />
          <h2 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
            All Tournaments
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setMainView('tournaments')}
            className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-[#d6ecf0] transition-colors"
          >
            View All
          </button>
          <div className="hidden sm:flex items-center gap-1">
            <button
              onClick={() => scroll('left')}
              className="w-7 h-7 rounded-full bg-white hover:bg-slate-50 border border-[#d6ecf0] text-slate-600 flex items-center justify-center transition-colors shadow-xs"
              aria-label="Previous tournaments"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-7 h-7 rounded-full bg-white hover:bg-slate-50 border border-[#d6ecf0] text-slate-600 flex items-center justify-center transition-colors shadow-xs"
              aria-label="Next tournaments"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Tournament Cards Carousel */}
      <div
        ref={rowRef}
        className="flex items-center gap-4 overflow-x-auto pb-2 custom-scrollbar scroll-smooth"
      >
        {MOCK_TOURNAMENTS.map((t) => (
          <div
            key={t.id}
            onClick={() => setMainView('tournaments')}
            className="flex-shrink-0 w-80 sm:w-96 bg-white hover:bg-slate-50 border border-[#d6ecf0] hover:border-amber-400 rounded-2xl overflow-hidden cursor-pointer shadow-sm hover:shadow-md transition-all group flex flex-col justify-between"
          >
            {/* Top Banner Graphic */}
            <div className="h-32 relative overflow-hidden bg-gradient-to-tr from-amber-500/20 to-orange-500/30 p-4 flex flex-col justify-between">
              <img
                src={t.banner}
                alt={t.title}
                className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover:scale-105 transition-transform duration-500"
              />
              <div className="relative z-10 flex items-center justify-between">
                <span className="bg-amber-500 text-white text-[10px] font-black uppercase px-2 py-0.5 rounded-full shadow-xs">
                  Active Race
                </span>
                <span className="flex items-center gap-1 bg-black/50 backdrop-blur-sm text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded-full">
                  <Clock className="w-3 h-3 text-amber-400" />
                  {t.timeLeft}
                </span>
              </div>

              <div className="relative z-10">
                <div className="text-2xl font-black text-slate-900 drop-shadow-xs">
                  {t.prizePool}
                </div>
                <div className="text-[11px] font-semibold text-slate-700">
                  Total Prize Pool
                </div>
              </div>
            </div>

            {/* Bottom details */}
            <div className="p-4 space-y-3">
              <h3 className="font-extrabold text-sm text-slate-800 group-hover:text-amber-600 transition-colors">
                {t.title}
              </h3>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <div className="flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>{t.participantsCount.toLocaleString()} Players</span>
                </div>
                <div className="font-mono text-slate-700">
                  Min Bet: <span className="font-bold">{t.minBet}</span>
                </div>
              </div>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setMainView('tournaments');
                }}
                className="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-sm transition-transform active:scale-98"
              >
                Join Tournament
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
