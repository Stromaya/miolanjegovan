import React, { useState } from 'react';
import { MOCK_SPORTS_MATCHES } from '../../data/mockData';
import { SportMatch } from '../../types/casino';
import { useCasino } from '../../context/CasinoContext';
import { BetslipDrawer } from './BetslipDrawer';
import { Trophy, Flame, Play, Clock, Sparkles } from 'lucide-react';

export const SportsbookView: React.FC = () => {
  const { addToBetslip, betslip, setIsBetslipOpen } = useCasino();
  const [selectedSport, setSelectedSport] = useState<string>('All');

  const sports = ['All', 'Soccer', 'Basketball', 'Tennis', 'Esports', 'MMA'];

  const filteredMatches = selectedSport === 'All' 
    ? MOCK_SPORTS_MATCHES 
    : MOCK_SPORTS_MATCHES.filter(m => m.sport === selectedSport);

  return (
    <div className="space-y-6">
      
      {/* Sports Hero Banner */}
      <div className="bg-gradient-to-r from-[#0f172a] via-[#1e293b] to-[#0f172a] rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden border border-slate-800 shadow-lg">
        <div className="relative z-10 space-y-2 max-w-xl">
          <span className="bg-[#00d285] text-slate-950 text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded-full">
            DAILYSPINS SPORTSBOOK
          </span>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Live Global Sports & In-Play Betting
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Bet crypto on over 50,000+ live events monthly with the fastest bet settlement and highest limits.
          </p>
        </div>
        <div className="absolute right-6 top-1/2 -translate-y-1/2 text-7xl opacity-20 hidden md:block">
          ⚽ 🏀 🎾
        </div>
      </div>

      {/* Sport Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 custom-scrollbar">
        {sports.map((s) => (
          <button
            key={s}
            onClick={() => setSelectedSport(s)}
            className={`px-4 py-2 rounded-full text-xs font-bold transition-all flex-shrink-0 ${
              selectedSport === s
                ? 'bg-[#00d285] text-white shadow-sm'
                : 'bg-white hover:bg-slate-50 text-slate-700 border border-[#d6ecf0]'
            }`}
          >
            {s}
          </button>
        ))}
      </div>

      {/* Matches Grid / List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-base font-black text-slate-800">
              Live & Upcoming Matches
            </h2>
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
            </span>
          </div>
          <span className="text-xs font-bold text-slate-400">High Odds Guaranteed</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
          {filteredMatches.map((match) => (
            <div
              key={match.id}
              className="bg-white border border-[#d6ecf0] hover:border-[#00d285] rounded-2xl p-4 shadow-sm hover:shadow-md transition-all space-y-3"
            >
              {/* Match Header */}
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-slate-500">{match.league}</span>
                {match.isLive ? (
                  <span className="flex items-center gap-1 text-[10px] font-black text-red-600 bg-red-50 px-2 py-0.5 rounded-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse" />
                    LIVE {match.time}
                  </span>
                ) : (
                  <span className="text-[10px] text-slate-400 font-medium flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {match.time}
                  </span>
                )}
              </div>

              {/* Teams & Scores */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-sm">{match.teamHome}</span>
                  {match.isLive && (
                    <span className="font-mono font-black text-slate-900 text-sm">{match.scoreHome}</span>
                  )}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 text-sm">{match.teamAway}</span>
                  {match.isLive && (
                    <span className="font-mono font-black text-slate-900 text-sm">{match.scoreAway}</span>
                  )}
                </div>
              </div>

              {/* Odds Buttons */}
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => addToBetslip({
                    matchId: `${match.id}-home`,
                    matchTitle: `${match.teamHome} vs ${match.teamAway}`,
                    selection: 'Home',
                    odds: match.odds.home
                  })}
                  className="p-2 bg-slate-50 hover:bg-[#eef9f5] border border-slate-200 hover:border-[#00d285] rounded-xl flex flex-col items-center transition-all"
                >
                  <span className="text-[10px] text-slate-500 font-semibold truncate max-w-[80px]">1 ({match.teamHome})</span>
                  <span className="font-mono font-black text-xs text-slate-900">{match.odds.home.toFixed(2)}</span>
                </button>

                {match.odds.draw !== undefined ? (
                  <button
                    onClick={() => addToBetslip({
                      matchId: `${match.id}-draw`,
                      matchTitle: `${match.teamHome} vs ${match.teamAway}`,
                      selection: 'Draw',
                      odds: match.odds.draw!
                    })}
                    className="p-2 bg-slate-50 hover:bg-[#eef9f5] border border-slate-200 hover:border-[#00d285] rounded-xl flex flex-col items-center transition-all"
                  >
                    <span className="text-[10px] text-slate-500 font-semibold">X (Draw)</span>
                    <span className="font-mono font-black text-xs text-slate-900">{match.odds.draw.toFixed(2)}</span>
                  </button>
                ) : (
                  <div className="p-2 bg-slate-50/50 rounded-xl flex items-center justify-center text-[10px] text-slate-400">
                    N/A
                  </div>
                )}

                <button
                  onClick={() => addToBetslip({
                    matchId: `${match.id}-away`,
                    matchTitle: `${match.teamHome} vs ${match.teamAway}`,
                    selection: 'Away',
                    odds: match.odds.away
                  })}
                  className="p-2 bg-slate-50 hover:bg-[#eef9f5] border border-slate-200 hover:border-[#00d285] rounded-xl flex flex-col items-center transition-all"
                >
                  <span className="text-[10px] text-slate-500 font-semibold truncate max-w-[80px]">2 ({match.teamAway})</span>
                  <span className="font-mono font-black text-xs text-slate-900">{match.odds.away.toFixed(2)}</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Betslip Widget */}
      <BetslipDrawer />

    </div>
  );
};
