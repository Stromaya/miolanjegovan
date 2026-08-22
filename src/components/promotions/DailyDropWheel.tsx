import React, { useState } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { Gift, Sparkles, Trophy, CheckCircle, RotateCw } from 'lucide-react';

export const DailyDropWheel: React.FC = () => {
  const { addBalance, addTransaction } = useCasino();
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wonPrize, setWonPrize] = useState<string | null>(null);

  const prizes = [
    { label: '50 Free Spins', amount: 50, type: 'Spins' },
    { label: '$25 USDT', amount: 25, type: 'USDT' },
    { label: '100 Free Spins', amount: 100, type: 'Spins' },
    { label: '$50 USDT', amount: 50, type: 'USDT' },
    { label: '0.002 BTC', amount: 0.002, type: 'BTC' },
    { label: '25 Free Spins', amount: 25, type: 'Spins' },
    { label: '$100 USDT', amount: 100, type: 'USDT' },
    { label: 'JACKPOT 1 BTC', amount: 1, type: 'BTC' }
  ];

  const handleSpinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWonPrize(null);

    const randomPrizeIndex = Math.floor(Math.random() * prizes.length);
    const extraTurns = 5 + Math.floor(Math.random() * 3);
    const degreesPerSlice = 360 / prizes.length;
    const targetDeg = extraTurns * 360 + (prizes.length - 1 - randomPrizeIndex) * degreesPerSlice + degreesPerSlice / 2;

    setRotation(prev => prev + targetDeg);

    setTimeout(() => {
      setIsSpinning(false);
      const prize = prizes[randomPrizeIndex];
      setWonPrize(prize.label);
      
      if (prize.type === 'USDT') {
        addBalance(prize.amount, 'USDT');
      } else if (prize.type === 'BTC') {
        addBalance(prize.amount, 'BTC');
      }

      addTransaction({
        type: 'Reward',
        currency: prize.type,
        amount: prize.amount,
        usdValue: prize.amount * (prize.type === 'BTC' ? 65000 : 1),
        status: 'Completed',
        txHash: `Daily Drop Reward: ${prize.label}`
      });
    }, 4000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 text-center">
      
      <div className="space-y-2">
        <span className="bg-[#00d285] text-slate-950 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
          DAILY FREE REWARD
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          DailySpins Wheel of Fortune
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Spin the lucky crypto wheel every 24 hours to win free spins, cash rewards, or up to 1 BTC Jackpot!
        </p>
      </div>

      {wonPrize && (
        <div className="p-4 bg-emerald-100 border border-emerald-300 rounded-2xl text-emerald-950 font-black text-sm animate-bounce flex items-center justify-center gap-2">
          <Sparkles className="w-5 h-5 text-emerald-600" />
          <span>CONGRATULATIONS! You won: {wonPrize}! (Credited to balance)</span>
        </div>
      )}

      {/* Spinning Wheel Graphic */}
      <div className="relative w-72 h-72 sm:w-84 sm:h-84 mx-auto flex items-center justify-center">
        
        {/* Pointer at Top */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[12px] border-l-transparent border-r-[12px] border-r-transparent border-t-[20px] border-t-rose-600 filter drop-shadow-md" />

        {/* Wheel Body */}
        <div
          className="w-full h-full rounded-full border-8 border-slate-900 shadow-2xl overflow-hidden relative transition-transform duration-[4000ms] ease-out"
          style={{ transform: `rotate(${rotation}deg)` }}
        >
          {/* Wheel background segments */}
          <div className="w-full h-full rounded-full bg-[conic-gradient(#00d285_0deg_45deg,#00e5be_45deg_90deg,#38bdf8_90deg_135deg,#818cf8_135deg_180deg,#c084fc_180deg_225deg,#f472b6_225deg_270deg,#fb923c_270deg_315deg,#facc15_315deg_360deg)]" />
        </div>

        {/* Center Spin Hub */}
        <button
          onClick={handleSpinWheel}
          disabled={isSpinning}
          className="absolute z-30 w-20 h-20 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-black text-xs uppercase tracking-wider flex flex-col items-center justify-center border-4 border-white shadow-xl hover:scale-105 active:scale-95 transition-all"
        >
          {isSpinning ? <RotateCw className="w-5 h-5 animate-spin text-[#00d285]" /> : 'SPIN'}
        </button>

      </div>

      {/* Spin CTA */}
      <div>
        <button
          onClick={handleSpinWheel}
          disabled={isSpinning}
          className="px-8 py-3.5 bg-[#00d285] hover:bg-[#00ba76] text-white font-black text-sm uppercase tracking-wider rounded-full shadow-lg shadow-[#00d285]/30 hover:scale-105 active:scale-95 transition-all"
        >
          {isSpinning ? 'Wheel is Spinning...' : '🎡 SPIN DAILY WHEEL'}
        </button>
      </div>

    </div>
  );
};
