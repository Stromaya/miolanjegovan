import React from 'react';
import { MOCK_TOURNAMENTS } from '../../data/mockData';
import { Trophy, Clock, Users, Flame, Sparkles } from 'lucide-react';

export const TournamentsPage: React.FC = () => {
  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      <div className="space-y-2">
        <span className="bg-amber-500 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
          ACTIVE LEADERBOARD RACES
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          DailySpins Tournaments & Races
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Play designated games, climb the real-time leaderboard, and share huge cash and crypto prize pools.
        </p>
      </div>

      <div className="space-y-6">
        {MOCK_TOURNAMENTS.map((t) => (
          <div
            key={t.id}
            className="bg-white border border-[#d6ecf0] rounded-3xl overflow-hidden shadow-sm hover:shadow-md transition-all space-y-4 p-6"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                  Time Left: {t.timeLeft}
                </span>
                <h2 className="text-xl font-black text-slate-900 mt-1">{t.title}</h2>
              </div>
              <div className="text-right">
                <div className="text-2xl font-black text-amber-500 font-mono">{t.prizePool}</div>
                <div className="text-xs text-slate-400">Total Prize Pool</div>
              </div>
            </div>

            {/* Leaderboard preview table */}
            <div className="space-y-1.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Live Top Players</h4>
              <div className="grid grid-cols-1 gap-1.5">
                {t.leaderboard.map((row) => (
                  <div
                    key={row.rank}
                    className="p-2.5 bg-slate-50 rounded-xl flex items-center justify-between text-xs font-medium"
                  >
                    <div className="flex items-center gap-3">
                      <span className={`w-6 h-6 rounded-full flex items-center justify-center font-black text-xs ${
                        row.rank === 1 ? 'bg-amber-400 text-slate-950' : row.rank === 2 ? 'bg-slate-300 text-slate-950' : 'bg-orange-300 text-slate-950'
                      }`}>
                        #{row.rank}
                      </span>
                      <span className="font-bold text-slate-800">{row.player}</span>
                    </div>

                    <div className="flex items-center gap-4">
                      <span className="font-mono text-slate-500">{row.points.toLocaleString()} pts</span>
                      <span className="font-mono font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                        {row.prize}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full py-3 bg-[#00d285] hover:bg-[#00ba76] text-white font-black text-xs uppercase tracking-wider rounded-2xl shadow-sm transition-transform active:scale-98">
              Play Qualifying Games Now
            </button>
          </div>
        ))}
      </div>

    </div>
  );
};
