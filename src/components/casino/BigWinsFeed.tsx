import React, { useEffect, useState } from 'react';
import { MOCK_BIG_WINS, MOCK_GAMES } from '../../data/mockData';
import { BigWin } from '../../types/casino';
import { useCasino } from '../../context/CasinoContext';
import { Sparkles, Trophy } from 'lucide-react';

export const BigWinsFeed: React.FC = () => {
  const { setActiveGame } = useCasino();
  const [wins, setWins] = useState<BigWin[]>(MOCK_BIG_WINS);

  // Periodic random simulation of new big wins in the live ticker
  useEffect(() => {
    const interval = setInterval(() => {
      const randomAmount = Math.floor(Math.random() * 2500) + 150;
      const multipliers = ['240x', '520x', '1,200x', '3,450x', '880x', '15.8x'];
      const users = ['CryptoWhale', 'VipLucky', 'SpinMaster', 'NovaPlayer', 'Satoshi_King', 'MoonHunter'];
      const flags = ['🇳🇴', '🇨🇦', '🇩🇪', '🇯🇵', '🇦🇺', '🇬🇧', '🇧🇷', '🇫🇮'];
      const games = [
        { title: 'Gates of Olympus 1000', thumb: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=200&auto=format&fit=crop&q=80' },
        { title: 'Sweet Bonanza', thumb: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=200&auto=format&fit=crop&q=80' },
        { title: 'DailySpins Crash', thumb: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80' },
        { title: 'Wanted Dead or a Wild', thumb: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=200&auto=format&fit=crop&q=80' }
      ];

      const pickedGame = games[Math.floor(Math.random() * games.length)];
      const newWin: BigWin = {
        id: `win-${Date.now()}`,
        user: users[Math.floor(Math.random() * users.length)],
        avatar: '🦁',
        flag: flags[Math.floor(Math.random() * flags.length)],
        gameTitle: pickedGame.title,
        gameThumbnail: pickedGame.thumb,
        amount: randomAmount,
        currency: 'USDT',
        multiplier: multipliers[Math.floor(Math.random() * multipliers.length)],
        timeAgo: 'Just now'
      };

      setWins(prev => [newWin, ...prev.slice(0, 7)]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2.5">
        <div className="flex items-center gap-2">
          <h2 className="text-base sm:text-lg font-extrabold text-slate-800 tracking-tight">
            Big Wins
          </h2>
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#00d285] opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#00d285]"></span>
          </span>
        </div>
        <span className="text-[11px] font-bold text-slate-400">Live Payouts</span>
      </div>

      {/* Horizontal List of Big Win Cards (matching exact wireframe style) */}
      <div className="flex items-center gap-2.5 overflow-x-auto pb-2 custom-scrollbar scroll-smooth">
        {wins.map((win) => (
          <div
            key={win.id}
            onClick={() => {
              const matched = MOCK_GAMES.find(g => g.title === win.gameTitle) || MOCK_GAMES[0];
              setActiveGame(matched);
            }}
            className="flex-shrink-0 w-28 sm:w-32 bg-white hover:bg-slate-50 border border-[#d6ecf0] hover:border-[#00d285] rounded-2xl p-2.5 flex flex-col items-center text-center cursor-pointer shadow-sm hover:shadow-md transition-all duration-200 group"
          >
            {/* Game Card Thumbnail */}
            <div className="w-14 h-16 sm:w-16 sm:h-18 rounded-xl overflow-hidden mb-2 relative shadow-xs group-hover:scale-105 transition-transform">
              <img
                src={win.gameThumbnail}
                alt={win.gameTitle}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent flex items-end justify-center p-1">
                <span className="text-[9px] font-black text-amber-300 font-mono">
                  {win.multiplier}
                </span>
              </div>
            </div>

            {/* User & Flag */}
            <div className="flex items-center gap-1 mb-1">
              <span className="text-xs">{win.flag}</span>
              <span className="text-[10px] font-semibold text-slate-600 truncate max-w-[65px]">
                {win.user}
              </span>
            </div>

            {/* Win Coin Amount (As in wireframe: `🪙 700` / `🪙 200`) */}
            <div className="flex items-center justify-center gap-1 bg-[#eef9f5] group-hover:bg-[#00d285] text-[#00a86b] group-hover:text-white px-2 py-0.5 rounded-full text-xs font-black font-mono transition-colors">
              <span>🪙</span>
              <span>{win.amount.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
