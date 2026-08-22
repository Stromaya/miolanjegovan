import React, { useState, useRef, useEffect } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { 
  Flame, 
  Trophy, 
  Bell, 
  ChevronDown, 
  Menu, 
  Plus, 
  Search,
  Wallet,
  Sparkles,
  ShieldCheck
} from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    mainView, 
    setMainView, 
    wallets, 
    selectedWallet, 
    setSelectedWallet, 
    setIsCashierOpen, 
    setCashierTab,
    isMobileSidebarOpen,
    setIsMobileSidebarOpen,
    user 
  } = useCasino();

  const [isWalletDropdownOpen, setIsWalletDropdownOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsWalletDropdownOpen(false);
        setIsUserMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-[#f4fafc]/95 backdrop-blur-md border-b border-[#e1eff2] px-3 sm:px-6 py-2.5">
      <div className="max-w-[1920px] mx-auto flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Mobile Menu Toggle + Mode Switcher (Casino / Sports) + Logo */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
            className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-white/80 transition-colors"
            aria-label="Toggle Sidebar"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Mode Pill Toggle (Casino / Sports) as shown in Figma top-left */}
          <div className="hidden sm:flex items-center bg-[#e5f3f6] p-1 rounded-xl border border-[#d2eaef]">
            <button
              onClick={() => setMainView('casino')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mainView === 'casino'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="text-sm">🎰</span>
              <span>Casino</span>
            </button>
            <button
              onClick={() => setMainView('sports')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                mainView === 'sports'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span className="text-sm">⚽</span>
              <span>Sports</span>
            </button>
          </div>

          {/* Brand Logo */}
          <div 
            onClick={() => setMainView('casino')}
            className="flex items-center gap-2 cursor-pointer select-none group"
          >
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#00d285] to-[#00e5be] flex items-center justify-center text-white font-black text-base shadow-sm shadow-[#00e5be]/40 group-hover:scale-105 transition-transform">
              ⚡
            </div>
            <div className="flex items-center">
              <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-800">
                DAILY<span className="text-[#00c57c]">SPINS</span>
              </span>
            </div>
          </div>
        </div>

        {/* Right Area: Balance Picker, Cashier Button, Profile & Notifications */}
        <div className="flex items-center gap-2 sm:gap-3" ref={dropdownRef}>
          
          {/* Crypto Balance Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsWalletDropdownOpen(!isWalletDropdownOpen)}
              className="flex items-center gap-2 bg-white hover:bg-slate-50 border border-[#d6ecf0] hover:border-[#bde2e9] px-2.5 sm:px-3.5 py-1.5 rounded-full shadow-sm transition-all"
            >
              <div className="w-5 h-5 rounded-full bg-amber-500/10 text-amber-600 flex items-center justify-center font-bold text-xs">
                {selectedWallet.icon}
              </div>
              <div className="text-left hidden xs:block">
                <span className="text-xs sm:text-sm font-bold text-slate-800 font-mono">
                  {selectedWallet.balance.toFixed(selectedWallet.symbol === 'BTC' ? 8 : 2)}
                </span>
                <span className="text-[10px] text-slate-400 font-semibold ml-1">
                  {selectedWallet.symbol}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {/* Dropdown Menu */}
            {isWalletDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                <div className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
                  <span>Your Balances</span>
                  <span className="text-[#00d285]">Instant Swap</span>
                </div>
                <div className="space-y-1">
                  {wallets.map((wallet) => (
                    <button
                      key={wallet.symbol}
                      onClick={() => {
                        setSelectedWallet(wallet);
                        setIsWalletDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between p-2 rounded-xl transition-all ${
                        selectedWallet.symbol === wallet.symbol
                          ? 'bg-[#eef9f5] border border-[#a7f3d0] text-slate-900'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-slate-100 flex items-center justify-center text-sm font-bold">
                          {wallet.icon}
                        </div>
                        <div className="text-left">
                          <div className="text-xs font-bold">{wallet.currency}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{wallet.symbol}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs font-bold font-mono">
                          {wallet.balance.toFixed(wallet.symbol === 'BTC' ? 6 : 2)}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          ≈ ${wallet.usdValue.toLocaleString()}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="pt-2 mt-2 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setIsWalletDropdownOpen(false);
                      setCashierTab('deposit');
                      setIsCashierOpen(true);
                    }}
                    className="w-full py-2 bg-[#00d285]/10 hover:bg-[#00d285]/20 text-[#00a86b] rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" /> Deposit Funds
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Cashier CTA Button (Icon + Green badge as in wireframe) */}
          <button
            onClick={() => {
              setCashierTab('deposit');
              setIsCashierOpen(true);
            }}
            className="flex items-center gap-1.5 bg-[#00d285] hover:bg-[#00ba76] text-white px-3 sm:px-4 py-1.5 rounded-full font-bold text-xs sm:text-sm shadow-sm shadow-[#00d285]/30 hover:shadow-[#00d285]/50 transition-all hover:scale-[1.02] active:scale-[0.98]"
          >
            <Wallet className="w-4 h-4" />
            <span className="hidden xs:inline">Cashier</span>
          </button>

          {/* Notifications */}
          <div className="relative">
            <button 
              onClick={() => setMainView('vip')}
              className="w-9 h-9 rounded-full bg-white hover:bg-slate-50 border border-[#d6ecf0] flex items-center justify-center text-slate-600 transition-colors relative"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {user.notificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                  {user.notificationsCount}
                </span>
              )}
            </button>
          </div>

          {/* User Profile Avatar with Level & Dropdown */}
          <div className="relative">
            <button
              onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              className="flex items-center gap-1.5 p-1 bg-white hover:bg-slate-50 border border-[#d6ecf0] rounded-full transition-all"
            >
              <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center text-base shadow-sm">
                {user.avatar}
              </div>
              <span className="hidden md:inline text-xs font-bold text-slate-700 pr-1">
                Lvl {user.level}
              </span>
            </button>

            {isUserMenuOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 z-50 animate-in fade-in zoom-in-95 duration-100">
                <div className="flex items-center gap-3 pb-3 border-b border-slate-100">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center text-xl">
                    {user.avatar}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-800">{user.username}</div>
                    <div className="text-xs font-semibold text-amber-500 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> {user.tier} (Level {user.level})
                    </div>
                  </div>
                </div>

                {/* Level Progress Bar */}
                <div className="py-2.5">
                  <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-1">
                    <span>VIP Progress</span>
                    <span>{user.xpProgress}% to Level {user.level + 1}</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-amber-400 to-orange-500 h-full rounded-full transition-all duration-500"
                      style={{ width: `${user.xpProgress}%` }}
                    />
                  </div>
                </div>

                {/* Quick Profile Links */}
                <div className="space-y-1 pt-1 text-xs font-semibold text-slate-700">
                  <button 
                    onClick={() => { setMainView('vip'); setIsUserMenuOpen(false); }}
                    className="w-full text-left p-2 rounded-xl hover:bg-slate-50 flex items-center justify-between"
                  >
                    <span>👑 VIP Club & Perks</span>
                    <span className="text-[10px] bg-amber-100 text-amber-700 font-bold px-1.5 py-0.5 rounded">Gold</span>
                  </button>
                  <button 
                    onClick={() => { setCashierTab('history'); setIsCashierOpen(true); setIsUserMenuOpen(false); }}
                    className="w-full text-left p-2 rounded-xl hover:bg-slate-50 flex items-center justify-between"
                  >
                    <span>📜 Transaction History</span>
                  </button>
                  <button 
                    onClick={() => { setMainView('daily-drop'); setIsUserMenuOpen(false); }}
                    className="w-full text-left p-2 rounded-xl hover:bg-[#eef9f5] text-[#00a86b] flex items-center justify-between"
                  >
                    <span>🎡 Daily Drop Wheel</span>
                    <span className="text-[10px] bg-[#00d285] text-white font-bold px-1.5 py-0.5 rounded">Ready!</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
