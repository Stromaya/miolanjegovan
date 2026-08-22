import React from 'react';
import { useCasino } from '../../context/CasinoContext';
import { 
  Gamepad2, 
  Trophy, 
  Wallet, 
  Search, 
  Menu,
  Gift
} from 'lucide-react';

export const MobileBottomNav: React.FC = () => {
  const { 
    mainView, 
    setMainView, 
    setIsCashierOpen, 
    setCashierTab,
    isMobileSidebarOpen, 
    setIsMobileSidebarOpen,
    setSelectedCategory 
  } = useCasino();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-[#e1eff2] px-3 py-1.5 shadow-lg">
      <div className="flex items-center justify-around">
        
        {/* Casino / Lobby */}
        <button
          onClick={() => {
            setMainView('casino');
            setSelectedCategory('lobby');
          }}
          className={`flex flex-col items-center gap-0.5 p-1 transition-colors ${
            mainView === 'casino' ? 'text-[#00d285] font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Gamepad2 className="w-5 h-5" />
          <span className="text-[10px]">Casino</span>
        </button>

        {/* Sports */}
        <button
          onClick={() => setMainView('sports')}
          className={`flex flex-col items-center gap-0.5 p-1 transition-colors ${
            mainView === 'sports' ? 'text-[#00d285] font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Trophy className="w-5 h-5" />
          <span className="text-[10px]">Sports</span>
        </button>

        {/* Center Cashier Action */}
        <button
          onClick={() => {
            setCashierTab('deposit');
            setIsCashierOpen(true);
          }}
          className="flex flex-col items-center -mt-4"
        >
          <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-[#00d285] to-[#00e5be] text-white flex items-center justify-center shadow-lg shadow-[#00d285]/40 hover:scale-105 active:scale-95 transition-transform">
            <Wallet className="w-5 h-5" />
          </div>
          <span className="text-[10px] font-bold text-slate-800 mt-0.5">Cashier</span>
        </button>

        {/* Daily Drop Rewards */}
        <button
          onClick={() => setMainView('daily-drop')}
          className={`flex flex-col items-center gap-0.5 p-1 transition-colors ${
            mainView === 'daily-drop' ? 'text-pink-500 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Gift className="w-5 h-5" />
          <span className="text-[10px]">Rewards</span>
        </button>

        {/* Menu Toggle */}
        <button
          onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
          className="flex flex-col items-center gap-0.5 p-1 text-slate-500 hover:text-slate-800 transition-colors"
        >
          <Menu className="w-5 h-5" />
          <span className="text-[10px]">Menu</span>
        </button>

      </div>
    </div>
  );
};
