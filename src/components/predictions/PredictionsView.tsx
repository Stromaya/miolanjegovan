import React, { useState, useEffect } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { TrendingUp, TrendingDown, Clock, Zap, Sparkles } from 'lucide-react';

export const PredictionsView: React.FC = () => {
  const { deductBalance, addBalance, addTransaction } = useCasino();
  const [btcPrice, setBtcPrice] = useState(65420.50);
  const [selectedPrediction, setSelectedPrediction] = useState<'UP' | 'DOWN' | null>(null);
  const [betStake, setBetStake] = useState(25);
  const [countdown, setCountdown] = useState(15);
  const [isRoundActive, setIsRoundActive] = useState(false);
  const [roundResult, setRoundResult] = useState<string | null>(null);

  // Price fluctuations
  useEffect(() => {
    const interval = setInterval(() => {
      const delta = (Math.random() - 0.49) * 20;
      setBtcPrice(prev => parseFloat((prev + delta).toFixed(2)));
    }, 1500);
    return () => clearInterval(interval);
  }, []);

  const handlePredict = (direction: 'UP' | 'DOWN') => {
    if (isRoundActive) return;
    if (!deductBalance(betStake / 65000, 'BTC')) {
      alert("Insufficient balance for prediction!");
      return;
    }

    setSelectedPrediction(direction);
    setIsRoundActive(true);
    setRoundResult(null);
    setCountdown(10);
    const startPrice = btcPrice;

    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setIsRoundActive(false);
          const endPrice = btcPrice;
          const isUp = endPrice >= startPrice;
          const won = (direction === 'UP' && isUp) || (direction === 'DOWN' && !isUp);

          if (won) {
            const winPayout = betStake * 1.95;
            setRoundResult(`WINNER! +$${winPayout.toFixed(2)}`);
            addBalance(winPayout / 65000, 'BTC');
            addTransaction({
              type: 'Reward',
              currency: 'BTC',
              amount: winPayout / 65000,
              usdValue: winPayout,
              status: 'Completed',
              txHash: `Prediction Won: ${direction}`
            });
          } else {
            setRoundResult('Prediction lost. Better luck next round!');
          }
          setSelectedPrediction(null);
          return 10;
        }
        return prev - 1;
      });
    }, 1000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6 text-center">
      <div className="space-y-2">
        <span className="bg-indigo-500 text-white text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full">
          CRYPTO SPEED PREDICTOR
        </span>
        <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          BTC 15-Second Price Predictions
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Predict whether Bitcoin price will go UP or DOWN over the next 15 seconds. Win 1.95x instant multiplier!
        </p>
      </div>

      {roundResult && (
        <div className={`p-3 rounded-2xl text-xs font-black animate-bounce ${
          roundResult.includes('WINNER') ? 'bg-emerald-100 text-emerald-900 border border-emerald-300' : 'bg-rose-100 text-rose-900 border border-rose-300'
        }`}>
          {roundResult}
        </div>
      )}

      {/* Price Ticker Card */}
      <div className="bg-slate-950 text-white p-6 sm:p-8 rounded-3xl border border-slate-800 shadow-xl space-y-4">
        <div className="flex items-center justify-between text-xs text-slate-400 font-bold uppercase">
          <span>Bitcoin / USDT</span>
          {isRoundActive && (
            <span className="text-amber-400 font-mono flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 animate-spin" /> Resolving in {countdown}s
            </span>
          )}
        </div>

        <div className="text-4xl sm:text-5xl font-black font-mono tracking-tight text-[#00d285]">
          ${btcPrice.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>

        <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-800">
          <button
            onClick={() => handlePredict('UP')}
            disabled={isRoundActive}
            className={`py-4 rounded-2xl font-black text-sm uppercase flex items-center justify-center gap-2 shadow-lg transition-all ${
              selectedPrediction === 'UP'
                ? 'bg-emerald-500 text-white ring-4 ring-emerald-400/40'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white active:scale-95'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            <span>PREDICT UP (1.95x)</span>
          </button>

          <button
            onClick={() => handlePredict('DOWN')}
            disabled={isRoundActive}
            className={`py-4 rounded-2xl font-black text-sm uppercase flex items-center justify-center gap-2 shadow-lg transition-all ${
              selectedPrediction === 'DOWN'
                ? 'bg-rose-500 text-white ring-4 ring-rose-400/40'
                : 'bg-rose-600 hover:bg-rose-500 text-white active:scale-95'
            }`}
          >
            <TrendingDown className="w-5 h-5" />
            <span>PREDICT DOWN (1.95x)</span>
          </button>
        </div>
      </div>

      {/* Stake Selector */}
      <div className="flex items-center justify-center gap-2">
        <span className="text-xs font-bold text-slate-500">Stake:</span>
        {[10, 25, 50, 100].map((amt) => (
          <button
            key={amt}
            onClick={() => setBetStake(amt)}
            className={`px-3 py-1.5 rounded-xl font-bold font-mono text-xs ${
              betStake === amt ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-700'
            }`}
          >
            ${amt}
          </button>
        ))}
      </div>

    </div>
  );
};
