import React from 'react';
import { Game } from '../../types/casino';
import { useCasino } from '../../context/CasinoContext';
import { Play, Heart, Sparkles, Flame, Eye } from 'lucide-react';

interface GameCardProps {
  game: Game;
}

export const GameCard: React.FC<GameCardProps> = ({ game }) => {
  const { setActiveGame, favourites, toggleFavourite } = useCasino();
  const isFav = favourites.includes(game.id);

  return (
    <div 
      onClick={() => setActiveGame(game)}
      className="group relative flex-shrink-0 w-36 sm:w-44 lg:w-48 aspect-[3/4] rounded-2xl overflow-hidden cursor-pointer bg-white border border-[#d6ecf0] hover:border-[#00d285] shadow-xs hover:shadow-xl transition-all duration-300 hover:-translate-y-1 select-none flex flex-col justify-between"
    >
      {/* Background Image */}
      <img
        src={game.thumbnail}
        alt={game.title}
        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        loading="lazy"
      />

      {/* Top Badges & Favorite Button */}
      <div className="relative z-10 p-2 sm:p-2.5 flex items-start justify-between">
        <div>
          {game.badge && (
            <span className={`inline-block text-[9px] font-black tracking-wider px-2 py-0.5 rounded-md uppercase shadow-xs ${
              game.badge === 'HOT' 
                ? 'bg-rose-500 text-white' 
                : game.badge === 'EXCLUSIVE'
                ? 'bg-purple-600 text-white'
                : game.badge === 'NEW'
                ? 'bg-emerald-500 text-white'
                : 'bg-amber-500 text-white'
            }`}>
              {game.badge}
            </span>
          )}
          {game.isLive && (
            <span className="inline-flex items-center gap-1 text-[9px] font-black tracking-wider px-1.5 py-0.5 rounded-md bg-red-600 text-white uppercase shadow-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
              LIVE
            </span>
          )}
        </div>

        {/* Favorite Heart Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleFavourite(game.id);
          }}
          className={`w-7 h-7 rounded-full backdrop-blur-md flex items-center justify-center transition-all ${
            isFav 
              ? 'bg-white text-red-500 shadow-md' 
              : 'bg-black/30 text-white hover:bg-white hover:text-red-500 opacity-0 group-hover:opacity-100'
          }`}
          aria-label="Add to favourites"
        >
          <Heart className={`w-3.5 h-3.5 ${isFav ? 'fill-red-500 text-red-500' : ''}`} />
        </button>
      </div>

      {/* Hover Action Overlay */}
      <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-all duration-300 flex flex-col items-center justify-center p-3 z-20 space-y-2">
        <h4 className="text-white font-black text-xs sm:text-sm text-center leading-tight">
          {game.title}
        </h4>
        {game.rtp && (
          <span className="text-[10px] font-mono text-emerald-400 font-bold">
            RTP {game.rtp}%
          </span>
        )}
        <div className="flex flex-col gap-1.5 w-full max-w-[130px]">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setActiveGame(game);
            }}
            className="w-full py-2 bg-[#00d285] hover:bg-[#00ba76] text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md shadow-[#00d285]/40 transition-transform active:scale-95"
          >
            <Play className="w-3.5 h-3.5 fill-white" />
            Play
          </button>
          <button 
            onClick={(e) => {
              e.stopPropagation();
              setActiveGame(game);
            }}
            className="w-full py-1.5 bg-white/20 hover:bg-white/30 text-white rounded-xl text-[11px] font-semibold transition-colors"
          >
            Demo Mode
          </button>
        </div>
      </div>

      {/* Bottom Violet/Purple Gradient Banner ("PROVIDER NAME" as in wireframe) */}
      <div className="relative z-10 w-full bg-gradient-to-r from-[#9333ea] via-[#a855f7] to-[#c084fc] py-1.5 px-2 text-center text-[10px] font-extrabold uppercase tracking-wider text-white truncate shadow-sm">
        {game.provider}
      </div>
    </div>
  );
};
