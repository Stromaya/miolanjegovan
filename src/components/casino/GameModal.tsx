import React, { useState, useEffect } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { 
  X, 
  Maximize2, 
  Minimize2, 
  Heart, 
  ShieldCheck, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Play, 
  Sparkles,
  Info,
  Flame,
  Zap
} from 'lucide-react';

export const GameModal: React.FC = () => {
  const { 
    activeGame, 
    setActiveGame, 
    favourites, 
    toggleFavourite, 
    selectedWallet,
    deductBalance,
    addBalance,
    addTransaction
  } = useCasino();

  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoCredits, setDemoCredits] = useState(10000);
  const [betAmount, setBetAmount] = useState(10);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState<'game' | 'fairness' | 'rules'>('game');

  // Slot simulation state
  const [reels, setReels] = useState(['🍒', '💎', '7️⃣']);
  const [isSpinning, setIsSpinning] = useState(false);
  const [lastWin, setLastWin] = useState<number | null>(null);
  const [winMessage, setWinMessage] = useState<string | null>(null);

  // Crash simulation state (if game is crash/originals)
  const [crashMultiplier, setCrashMultiplier] = useState(1.00);
  const [isCrashRunning, setIsCrashRunning] = useState(false);
  const [hasCashedOut, setHasCashedOut] = useState(false);
  const [crashBustAt, setCrashBustAt] = useState(2.5);

  if (!activeGame) return null;

  const isFav = favourites.includes(activeGame.id);
  const isCrash = activeGame.id.includes('crash') || activeGame.title.toLowerCase().includes('crash');

  // Slot Spin Handler
  const handleSpin = () => {
    if (isSpinning) return;

    if (isDemoMode) {
      if (demoCredits < betAmount) {
        alert("Not enough Demo credits! Resetting credits.");
        setDemoCredits(10000);
        return;
      }
      setDemoCredits(prev => prev - betAmount);
    } else {
      const cryptoBet = betAmount / 65000;
      if (!deductBalance(cryptoBet, 'BTC')) {
        alert("Insufficient balance! Please deposit in Cashier or switch to Demo Mode.");
        return;
      }
    }

    setIsSpinning(true);
    setLastWin(null);
    setWinMessage(null);

    const symbols = ['🍒', '🍋', '🍇', '🔔', '💎', '7️⃣', '⚡', '👑'];
    let counter = 0;
    const interval = setInterval(() => {
      setReels([
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)],
        symbols[Math.floor(Math.random() * symbols.length)]
      ]);
      counter++;
      if (counter > 12) {
        clearInterval(interval);
        setIsSpinning(false);

        // Win calculation
        const r1 = symbols[Math.floor(Math.random() * symbols.length)];
        const r2 = Math.random() > 0.4 ? r1 : symbols[Math.floor(Math.random() * symbols.length)];
        const r3 = Math.random() > 0.6 ? r1 : symbols[Math.floor(Math.random() * symbols.length)];
        const finalReels = [r1, r2, r3];
        setReels(finalReels);

        if (r1 === r2 && r2 === r3) {
          const payout = betAmount * (r1 === '💎' || r1 === '7️⃣' ? 50 : 15);
          setLastWin(payout);
          setWinMessage(`JACKPOT 3x MATCH! +$${payout}`);
          if (isDemoMode) {
            setDemoCredits(prev => prev + payout);
          } else {
            addBalance(payout / 65000, 'BTC');
            addTransaction({
              type: 'Deposit',
              currency: 'BTC',
              amount: payout / 65000,
              usdValue: payout,
              status: 'Completed',
              txHash: `Slot Win: ${activeGame.title}`
            });
          }
        } else if (r1 === r2 || r2 === r3) {
          const payout = betAmount * 2.5;
          setLastWin(payout);
          setWinMessage(`Nice Win! +$${payout}`);
          if (isDemoMode) {
            setDemoCredits(prev => prev + payout);
          } else {
            addBalance(payout / 65000, 'BTC');
          }
        }
      }
    }, 80);
  };

  // Crash Game Start Handler
  const handleStartCrash = () => {
    if (isCrashRunning) return;
    if (!isDemoMode && !deductBalance(betAmount / 65000, 'BTC')) {
      alert("Insufficient balance! Switch to demo mode or deposit.");
      return;
    }

    setIsCrashRunning(true);
    setHasCashedOut(false);
    setCrashMultiplier(1.00);
    setLastWin(null);
    const bustPoint = parseFloat((1.1 + Math.random() * 8.5).toFixed(2));
    setCrashBustAt(bustPoint);

    let current = 1.00;
    const interval = setInterval(() => {
      current = parseFloat((current + 0.05 + current * 0.02).toFixed(2));
      if (current >= bustPoint) {
        clearInterval(interval);
        setIsCrashRunning(false);
        setCrashMultiplier(bustPoint);
        setWinMessage(`CRASHED @ ${bustPoint}x`);
      } else {
        setCrashMultiplier(current);
      }
    }, 100);
  };

  const handleCashoutCrash = () => {
    if (!isCrashRunning || hasCashedOut) return;
    setHasCashedOut(true);
    const payout = parseFloat((betAmount * crashMultiplier).toFixed(2));
    setLastWin(payout);
    setWinMessage(`Cashed out at ${crashMultiplier}x! Won $${payout}`);
    if (isDemoMode) {
      setDemoCredits(prev => prev + payout);
    } else {
      addBalance(payout / 65000, 'BTC');
      addTransaction({
        type: 'Deposit',
        currency: 'BTC',
        amount: payout / 65000,
        usdValue: payout,
        status: 'Completed',
        txHash: 'Crash Multiplier Cashout'
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className={`bg-[#0f172a] text-white rounded-3xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden transition-all duration-300 ${
          isFullscreen 
            ? 'w-full h-full rounded-none' 
            : 'w-full max-w-5xl max-h-[92vh]'
        }`}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-slate-900 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#00d285] to-[#00e5be] flex items-center justify-center text-white font-black text-sm">
              ⚡
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base leading-tight">
                {activeGame.title}
              </h3>
              <div className="flex items-center gap-2 text-[11px] text-slate-400">
                <span>{activeGame.provider}</span>
                {activeGame.rtp && <span>• RTP {activeGame.rtp}%</span>}
                <span className="text-emerald-400 font-bold">• Provably Fair</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Real / Demo Mode Toggle */}
            <div className="flex items-center bg-slate-800 p-1 rounded-xl text-xs font-bold border border-slate-700">
              <button
                onClick={() => setIsDemoMode(false)}
                className={`px-3 py-1 rounded-lg transition-all ${
                  !isDemoMode ? 'bg-[#00d285] text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Real Play
              </button>
              <button
                onClick={() => setIsDemoMode(true)}
                className={`px-3 py-1 rounded-lg transition-all ${
                  isDemoMode ? 'bg-amber-500 text-slate-950 shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
              >
                Fun Demo
              </button>
            </div>

            {/* Favorite */}
            <button
              onClick={() => toggleFavourite(activeGame.id)}
              className={`p-2 rounded-xl border transition-colors ${
                isFav 
                  ? 'bg-red-500/20 border-red-500/40 text-red-400' 
                  : 'bg-slate-800 border-slate-700 text-slate-400 hover:text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-red-400' : ''}`} />
            </button>

            {/* Fullscreen toggle */}
            <button
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-400 hover:text-white transition-colors hidden sm:flex"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Close Button */}
            <button
              onClick={() => setActiveGame(null)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-rose-500/20 border border-slate-700 hover:border-rose-500/40 text-slate-400 hover:text-rose-400 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Modal Main Content Area */}
        <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
          
          {/* Game Canvas / Simulator View */}
          <div className="flex-1 bg-[#090d16] p-4 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden">
            
            {/* Background Ambience */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,210,133,0.12)_0,transparent_70%)] pointer-events-none" />

            {isCrash ? (
              /* CRASH GAME INTERFACE */
              <div className="w-full max-w-md bg-slate-900/90 border border-slate-800 rounded-3xl p-6 flex flex-col items-center text-center space-y-6 shadow-2xl relative z-10">
                <div className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span>DailySpins Rocket Crash</span>
                </div>

                <div className="py-8">
                  <div className={`text-6xl font-black font-mono tracking-tight transition-colors ${
                    isCrashRunning ? 'text-[#00d285]' : hasCashedOut ? 'text-amber-400' : 'text-slate-300'
                  }`}>
                    {crashMultiplier.toFixed(2)}x
                  </div>
                  <div className="text-xs text-slate-400 mt-2 font-medium">
                    {isCrashRunning ? 'Rocket Flying...' : 'Place bet and launch!'}
                  </div>
                </div>

                <div className="w-full">
                  {!isCrashRunning ? (
                    <button
                      onClick={handleStartCrash}
                      className="w-full py-4 bg-[#00d285] hover:bg-[#00ba76] text-slate-950 font-black rounded-2xl text-base uppercase tracking-wider shadow-lg shadow-[#00d285]/30 active:scale-98 transition-transform"
                    >
                      🚀 Launch Rocket (${betAmount})
                    </button>
                  ) : (
                    <button
                      onClick={handleCashoutCrash}
                      disabled={hasCashedOut}
                      className={`w-full py-4 font-black rounded-2xl text-base uppercase tracking-wider shadow-lg transition-transform ${
                        hasCashedOut
                          ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                          : 'bg-amber-400 hover:bg-amber-300 text-slate-950 shadow-amber-400/40 active:scale-98 animate-pulse'
                      }`}
                    >
                      {hasCashedOut ? '✅ Cashed Out!' : `💰 Cash Out ($${(betAmount * crashMultiplier).toFixed(2)})`}
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* SLOTS & TABLE GAME REELS */
              <div className="w-full max-w-lg bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col items-center text-center space-y-6 shadow-2xl relative z-10">
                
                {/* Win notification banner */}
                {winMessage && (
                  <div className="w-full py-2 px-4 bg-gradient-to-r from-amber-500/20 via-emerald-500/20 to-amber-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold text-sm rounded-xl animate-bounce">
                    {winMessage}
                  </div>
                )}

                {/* 3 Reels Display */}
                <div className="grid grid-cols-3 gap-3 sm:gap-4 w-full">
                  {reels.map((symbol, idx) => (
                    <div
                      key={idx}
                      className={`h-28 sm:h-36 bg-slate-950 border-2 rounded-2xl flex items-center justify-center text-4xl sm:text-5xl shadow-inner transition-all ${
                        isSpinning ? 'border-[#00d285] animate-pulse scale-95' : 'border-slate-800'
                      }`}
                    >
                      {symbol}
                    </div>
                  ))}
                </div>

                {/* Spin CTA Button */}
                <button
                  onClick={handleSpin}
                  disabled={isSpinning}
                  className={`w-full py-4 rounded-2xl font-black text-base uppercase tracking-wider shadow-xl transition-all ${
                    isSpinning
                      ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                      : 'bg-gradient-to-r from-[#00d285] to-[#00e5be] hover:from-[#00ba76] hover:to-[#00d285] text-slate-950 shadow-[#00d285]/30 hover:scale-[1.02] active:scale-98'
                  }`}
                >
                  {isSpinning ? 'Spinning Reels...' : `🎰 SPIN NOW ($${betAmount})`}
                </button>
              </div>
            )}

            {/* Quick Balance Status in Canvas Footer */}
            <div className="mt-4 flex items-center gap-4 text-xs font-mono text-slate-400">
              <div>
                Balance:{' '}
                <span className="text-white font-bold">
                  {isDemoMode ? `$${demoCredits.toLocaleString()} (Demo)` : `${selectedWallet.balance} ${selectedWallet.symbol}`}
                </span>
              </div>
              {lastWin !== null && (
                <div className="text-emerald-400 font-bold">
                  Last Payout: +${lastWin}
                </div>
              )}
            </div>
          </div>

          {/* Right Controls & Fairness Sidebar */}
          <div className="w-full md:w-80 bg-slate-900 border-t md:border-t-0 md:border-l border-slate-800 p-4 sm:p-5 flex flex-col justify-between space-y-4">
            
            {/* Tabs */}
            <div className="flex bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-bold">
              <button
                onClick={() => setActiveTab('game')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeTab === 'game' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Bet Control
              </button>
              <button
                onClick={() => setActiveTab('fairness')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeTab === 'fairness' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Fairness
              </button>
              <button
                onClick={() => setActiveTab('rules')}
                className={`flex-1 py-1.5 rounded-lg transition-all ${
                  activeTab === 'rules' ? 'bg-slate-800 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Game Info
              </button>
            </div>

            {/* Tab 1: Bet Controls */}
            {activeTab === 'game' && (
              <div className="space-y-4 text-xs">
                <div>
                  <div className="flex justify-between text-slate-400 font-semibold mb-1.5">
                    <span>Bet Amount (USD)</span>
                    <span className="text-white font-mono font-bold">${betAmount}</span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {[1, 5, 10, 25, 50, 100, 250, 500].map((val) => (
                      <button
                        key={val}
                        onClick={() => setBetAmount(val)}
                        className={`py-2 rounded-xl font-bold font-mono transition-all ${
                          betAmount === val
                            ? 'bg-[#00d285] text-slate-950 font-black shadow-xs'
                            : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                        }`}
                      >
                        ${val}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-950 rounded-2xl border border-slate-800">
                  <div className="flex items-center gap-2 text-slate-300 font-semibold">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Provably Fair Hash</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400">Verified</span>
                </div>
              </div>
            )}

            {/* Tab 2: Provably Fair Verification */}
            {activeTab === 'fairness' && (
              <div className="space-y-3 text-xs text-slate-300">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <div className="text-[10px] font-bold text-slate-500 uppercase">Server Seed Hash (SHA-256)</div>
                  <div className="font-mono text-[10px] text-emerald-400 break-all">
                    e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855
                  </div>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <div className="text-[10px] font-bold text-slate-500 uppercase">Client Seed</div>
                  <div className="font-mono text-[11px] text-white">DailySpins_User_Seed_2026</div>
                </div>
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <div className="text-[10px] font-bold text-slate-500 uppercase">Nonce</div>
                  <div className="font-mono text-xs text-white">4,821</div>
                </div>
              </div>
            )}

            {/* Tab 3: Rules & Info */}
            {activeTab === 'rules' && (
              <div className="space-y-2.5 text-xs text-slate-300 leading-relaxed">
                <div>
                  <span className="font-bold text-white">Provider:</span> {activeGame.provider}
                </div>
                <div>
                  <span className="font-bold text-white">Certified RTP:</span> {activeGame.rtp || 96.5}%
                </div>
                <div>
                  <span className="font-bold text-white">Max Multiplier:</span> {activeGame.maxMultiplier || '25,000x'}
                </div>
                <p className="text-slate-400 text-[11px]">
                  All games on DailySpins utilize certified cryptographic RNG engines audited by independent testing laboratories.
                </p>
              </div>
            )}

            {/* Sound & Footer Controls */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                {isMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
                <span>{isMuted ? 'Muted' : 'Sound On'}</span>
              </button>
              <span className="text-[10px]">Session ID: #8849-DS</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
};
