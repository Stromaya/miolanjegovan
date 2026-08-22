import React, { useState, useEffect } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { GameCategory, MainView } from '../../types/casino';
import { 
  Search, 
  Home, 
  Heart, 
  ChevronDown, 
  ChevronRight, 
  Trophy, 
  Gift, 
  Crown, 
  Sparkles, 
  Flame, 
  Dices, 
  Gamepad2, 
  CircleDot, 
  Layers, 
  Download, 
  Zap, 
  Clock, 
  TrendingUp,
  X,
  Target
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { 
    mainView, 
    setMainView, 
    selectedCategory, 
    setSelectedCategory,
    searchQuery,
    setSearchQuery,
    isMobileSidebarOpen,
    setIsMobileSidebarOpen,
    favourites
  } = useCasino();

  // Collapsible accordion states
  const [isStartHereOpen, setIsStartHereOpen] = useState(true);
  const [isCasinoOpen, setIsCasinoOpen] = useState(true);
  const [isOriginalsOpen, setIsOriginalsOpen] = useState(true);
  const [isPromosOpen, setIsPromosOpen] = useState(false);

  // Live countdown timer for "Last Chance" promo widget
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 0, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTimer = () => {
    const pad = (n: number) => n.toString().padStart(2, '0');
    return `${pad(timeLeft.hours)}h ${pad(timeLeft.minutes)}m ${pad(timeLeft.seconds)}s`;
  };

  const handleNavClick = (view: MainView, category?: GameCategory) => {
    setMainView(view);
    if (category) setSelectedCategory(category);
    setIsMobileSidebarOpen(false);
  };

  const sidebarContent = (
    <div className="flex flex-col h-full bg-[#f4fafc] text-slate-700 text-xs select-none">
      
      {/* Mobile Header with Close Button */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-[#e1eff2] bg-white">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#00d285] to-[#00e5be] flex items-center justify-center text-white font-black text-sm">
            ⚡
          </div>
          <span className="font-extrabold text-base tracking-tight text-slate-800">
            DAILY<span className="text-[#00c57c]">SPINS</span>
          </span>
        </div>
        <button 
          onClick={() => setIsMobileSidebarOpen(false)}
          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 custom-scrollbar">
        
        {/* Search Games Input */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search games..."
            className="w-full bg-white border border-[#d6ecf0] focus:border-[#00d285] focus:outline-none pl-8 pr-3 py-2 rounded-xl text-xs text-slate-800 placeholder-slate-400 transition-all shadow-sm"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')} 
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Top Direct Items */}
        <div className="space-y-0.5">
          <button
            onClick={() => handleNavClick('casino', 'lobby')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-semibold transition-all ${
              mainView === 'casino' && selectedCategory === 'lobby' && !searchQuery
                ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
            }`}
          >
            <Home className="w-4 h-4 text-[#00d285]" />
            <span>Home</span>
          </button>

          <button
            onClick={() => handleNavClick('favourites')}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-xl font-semibold transition-all ${
              mainView === 'favourites'
                ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <Heart className={`w-4 h-4 ${favourites.length > 0 ? 'text-red-500 fill-red-500' : 'text-slate-400'}`} />
              <span>Favourites</span>
            </div>
            {favourites.length > 0 && (
              <span className="text-[10px] bg-red-100 text-red-600 font-bold px-1.5 py-0.2 rounded-full">
                {favourites.length}
              </span>
            )}
          </button>
        </div>

        {/* Start Here Section (with promo widgets as in screenshot) */}
        <div className="pt-1">
          <button
            onClick={() => setIsStartHereOpen(!isStartHereOpen)}
            className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800"
          >
            <div className="flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-amber-500" />
              <span>Start Here</span>
            </div>
            {isStartHereOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {isStartHereOpen && (
            <div className="mt-1.5 space-y-1.5">
              
              {/* $50,000 Weekly Leaderboard Card */}
              <div 
                onClick={() => handleNavClick('leaderboards')}
                className="group relative overflow-hidden bg-gradient-to-r from-[#d1fae5] via-[#a7f3d0] to-[#6ee7b7] p-2.5 rounded-xl cursor-pointer border border-[#6ee7b7]/60 shadow-sm hover:shadow-md transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center gap-2">
                  <span className="text-base">🤑</span>
                  <div>
                    <div className="text-[11px] font-black text-emerald-950 leading-tight">
                      $50,000
                    </div>
                    <div className="text-[9px] font-bold text-emerald-800">
                      Weekly Leaderboard
                    </div>
                  </div>
                </div>
              </div>

              {/* $30,000 Monthly Leaderboard Card */}
              <div 
                onClick={() => handleNavClick('tournaments')}
                className="group relative overflow-hidden bg-gradient-to-r from-[#fed7aa] via-[#fdba74] to-[#fb923c] p-2.5 rounded-xl cursor-pointer border border-[#fb923c]/50 shadow-sm hover:shadow-md transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-base">🏆</span>
                    <div>
                      <div className="text-[11px] font-black text-orange-950 leading-tight">
                        $30,000
                      </div>
                      <div className="text-[9px] font-bold text-orange-900">
                        Monthly Leaderboard
                      </div>
                    </div>
                  </div>
                  <span className="text-[9px] bg-red-600 text-white font-black px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                    HOT
                  </span>
                </div>
              </div>

              {/* Countdown Flash Card */}
              <div 
                onClick={() => handleNavClick('tournaments')}
                className="group relative overflow-hidden bg-gradient-to-r from-[#bae6fd] via-[#7dd3fc] to-[#38bdf8] p-2.5 rounded-xl cursor-pointer border border-[#38bdf8]/50 shadow-sm hover:shadow-md transition-all hover:scale-[1.02]"
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sky-900 animate-pulse" />
                  <div>
                    <div className="text-[10px] font-black text-sky-950 font-mono tracking-tight">
                      {formatTimer()}
                    </div>
                    <div className="text-[9px] font-bold text-sky-900">
                      Last Chance
                    </div>
                  </div>
                </div>
              </div>

              {/* Rewards */}
              <button
                onClick={() => handleNavClick('daily-drop')}
                className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl hover:bg-white text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Gift className="w-4 h-4 text-pink-500" />
                  <span>Rewards</span>
                </div>
                <span className="text-[9px] bg-pink-100 text-pink-600 font-bold px-1.5 py-0.5 rounded">Spin</span>
              </button>

              {/* VIP */}
              <button
                onClick={() => handleNavClick('vip')}
                className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl hover:bg-white text-slate-700 font-semibold transition-colors"
              >
                <div className="flex items-center gap-2">
                  <Crown className="w-4 h-4 text-amber-500" />
                  <span>VIP Club</span>
                </div>
                <span className="text-[9px] bg-amber-100 text-amber-700 font-bold px-1.5 py-0.5 rounded">Gold</span>
              </button>

            </div>
          )}
        </div>

        {/* Casino Submenu Accordion */}
        <div className="pt-1">
          <button
            onClick={() => setIsCasinoOpen(!isCasinoOpen)}
            className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800"
          >
            <div className="flex items-center gap-1.5">
              <Gamepad2 className="w-3.5 h-3.5 text-[#00d285]" />
              <span>Casino</span>
            </div>
            {isCasinoOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {isCasinoOpen && (
            <div className="mt-1 space-y-0.5">
              <button
                onClick={() => handleNavClick('casino', 'lobby')}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                  mainView === 'casino' && selectedCategory === 'lobby'
                    ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                    : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-slate-400" />
                <span>Lobby</span>
              </button>

              <button
                onClick={() => handleNavClick('casino', 'popular')}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                  mainView === 'casino' && selectedCategory === 'popular'
                    ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                    : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-orange-500" />
                <span>Popular</span>
              </button>

              <button
                onClick={() => handleNavClick('casino', 'new')}
                className={`w-full flex items-center justify-between px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                  mainView === 'casino' && selectedCategory === 'new'
                    ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                    : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-500" />
                  <span>New Games</span>
                </div>
                <span className="text-[9px] bg-emerald-100 text-emerald-700 font-bold px-1.5 py-0.2 rounded">
                  HOT
                </span>
              </button>

              <button
                onClick={() => handleNavClick('casino', 'slots')}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                  mainView === 'casino' && selectedCategory === 'slots'
                    ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                    : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Dices className="w-3.5 h-3.5 text-blue-500" />
                <span>Slots</span>
              </button>

              <button
                onClick={() => handleNavClick('casino', 'live-blackjack')}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                  mainView === 'casino' && selectedCategory === 'live-blackjack'
                    ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                    : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="text-xs">♠️</span>
                <span>Live Blackjack</span>
              </button>

              <button
                onClick={() => handleNavClick('casino', 'game-shows')}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                  mainView === 'casino' && selectedCategory === 'game-shows'
                    ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                    : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="text-xs">🎡</span>
                <span>Game Shows</span>
              </button>

              <button
                onClick={() => handleNavClick('casino', 'live-casino')}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                  mainView === 'casino' && selectedCategory === 'live-casino'
                    ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                    : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
                }`}
              >
                <CircleDot className="w-3.5 h-3.5 text-red-500" />
                <span>Live Casino</span>
              </button>

              <button
                onClick={() => handleNavClick('casino', 'providers')}
                className={`w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                  mainView === 'casino' && selectedCategory === 'providers'
                    ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                    : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
                }`}
              >
                <span className="text-xs">🏢</span>
                <span>Providers</span>
              </button>
            </div>
          )}
        </div>

        {/* Originals Submenu Accordion */}
        <div className="pt-1">
          <button
            onClick={() => setIsOriginalsOpen(!isOriginalsOpen)}
            className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800"
          >
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-purple-500" />
              <span>Originals</span>
            </div>
            {isOriginalsOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {isOriginalsOpen && (
            <div className="mt-1 space-y-0.5">
              <button
                onClick={() => handleNavClick('casino', 'originals')}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/60 text-slate-600 font-semibold transition-colors"
              >
                <span>🚀</span>
                <span>Crash</span>
              </button>
              <button
                onClick={() => handleNavClick('casino', 'originals')}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/60 text-slate-600 font-semibold transition-colors"
              >
                <span>📍</span>
                <span>Plinko</span>
              </button>
              <button
                onClick={() => handleNavClick('casino', 'originals')}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/60 text-slate-600 font-semibold transition-colors"
              >
                <span>💣</span>
                <span>Mines</span>
              </button>
              <button
                onClick={() => handleNavClick('casino', 'originals')}
                className="w-full flex items-center gap-2.5 px-3 py-1.5 rounded-xl hover:bg-white/60 text-slate-600 font-semibold transition-colors"
              >
                <span>🎲</span>
                <span>Dice</span>
              </button>
            </div>
          )}
        </div>

        {/* Promotions Accordion */}
        <div className="pt-1">
          <button
            onClick={() => setIsPromosOpen(!isPromosOpen)}
            className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-500 hover:text-slate-800"
          >
            <div className="flex items-center gap-1.5">
              <Gift className="w-3.5 h-3.5 text-pink-500" />
              <span>Promotions</span>
            </div>
            {isPromosOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
          </button>

          {isPromosOpen && (
            <div className="mt-1 space-y-0.5">
              <div className="p-2.5 bg-gradient-to-tr from-purple-500/10 to-pink-500/10 rounded-xl border border-purple-200">
                <div className="text-[11px] font-black text-purple-900">100% Up to 1 BTC</div>
                <div className="text-[9px] text-purple-700">+ 100 Free Daily Spins</div>
              </div>
            </div>
          )}
        </div>

        {/* Standalone Retention Items */}
        <div className="pt-2 border-t border-[#e1eff2] space-y-0.5">
          <button
            onClick={() => handleNavClick('leaderboards')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-semibold transition-all ${
              mainView === 'leaderboards'
                ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
            }`}
          >
            <Trophy className="w-4 h-4 text-amber-500" />
            <span>Leaderboards</span>
          </button>

          <button
            onClick={() => handleNavClick('daily-drop')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-semibold transition-all ${
              mainView === 'daily-drop'
                ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
            }`}
          >
            <Gift className="w-4 h-4 text-emerald-500" />
            <span>Daily Drop</span>
          </button>

          <button
            onClick={() => handleNavClick('level-up')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-semibold transition-all ${
              mainView === 'level-up'
                ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
            }`}
          >
            <TrendingUp className="w-4 h-4 text-blue-500" />
            <span>Level Up</span>
          </button>

          <button
            onClick={() => handleNavClick('predictions')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl font-semibold transition-all ${
              mainView === 'predictions'
                ? 'bg-white text-slate-900 shadow-sm border border-[#d6ecf0]'
                : 'hover:bg-white/60 text-slate-600 hover:text-slate-900'
            }`}
          >
            <Target className="w-4 h-4 text-indigo-500" />
            <span>Predictions</span>
          </button>
        </div>

      </div>

      {/* Pinned Bottom "Install App" button */}
      <div className="p-3 border-t border-[#e1eff2] bg-[#eef7f9]">
        <button
          onClick={() => alert("DailySpins App install package ready for iOS/Android/Desktop (PWA)!")}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-3 bg-white hover:bg-slate-50 border border-[#d6ecf0] rounded-xl font-bold text-slate-700 shadow-sm transition-all hover:shadow"
        >
          <Download className="w-4 h-4 text-[#00d285]" />
          <span>Install App</span>
        </button>
      </div>

    </div>
  );

  return (
    <>
      {/* Desktop Sidebar (Permanent) */}
      <aside className="hidden lg:block w-64 h-[calc(100vh-57px)] sticky top-[57px] border-r border-[#e1eff2] flex-shrink-0 z-20">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer (Slide over) */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/40 backdrop-blur-xs transition-opacity"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          {/* Drawer content */}
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10 animate-in slide-in-from-left duration-200">
            {sidebarContent}
          </div>
        </div>
      )}
    </>
  );
};
