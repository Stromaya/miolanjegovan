import React, { useState } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { Trash2, X, Trophy, CheckCircle, ArrowRight } from 'lucide-react';

export const BetslipDrawer: React.FC = () => {
  const { betslip, removeFromBetslip, clearBetslip, isBetslipOpen, setIsBetslipOpen, placeBet } = useCasino();
  const [stake, setStake] = useState(25);
  const [betSuccess, setBetSuccess] = useState(false);

  if (!isBetslipOpen && betslip.length === 0) return null;

  const totalOdds = betslip.reduce((acc, curr) => acc * curr.odds, 1);
  const potentialPayout = (stake * totalOdds).toFixed(2);

  const handlePlaceBet = () => {
    if (placeBet(stake)) {
      setBetSuccess(true);
      setTimeout(() => {
        setBetSuccess(false);
      }, 3000);
    } else {
      alert("Insufficient balance! Please deposit in Cashier.");
    }
  };

  return (
    <div className="fixed bottom-14 sm:bottom-4 right-2 sm:right-4 z-40 w-80 sm:w-96 bg-white border border-[#d6ecf0] shadow-2xl rounded-3xl overflow-hidden flex flex-col animate-in slide-in-from-bottom-5 duration-200">
      
      {/* Header */}
      <div className="bg-[#f4fafc] px-4 py-3 border-b border-[#e1eff2] flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-[#00d285]" />
          <span className="font-extrabold text-xs text-slate-800">
            Betslip ({betslip.length})
          </span>
        </div>

        <div className="flex items-center gap-2">
          {betslip.length > 0 && (
            <button
              onClick={clearBetslip}
              className="text-[11px] text-slate-400 hover:text-red-500 font-semibold"
            >
              Clear
            </button>
          )}
          <button
            onClick={() => setIsBetslipOpen(false)}
            className="p-1 text-slate-400 hover:text-slate-700 rounded-lg"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {betSuccess && (
        <div className="p-3 bg-emerald-50 text-emerald-800 text-xs font-bold flex items-center gap-2 border-b border-emerald-200">
          <CheckCircle className="w-4 h-4 text-emerald-600" />
          <span>Bet Placed Successfully! Good luck!</span>
        </div>
      )}

      {/* Bets list */}
      <div className="p-3 space-y-2 max-h-56 overflow-y-auto custom-scrollbar">
        {betslip.length === 0 ? (
          <div className="text-center py-6 text-xs text-slate-400 font-medium">
            Click any match odds to add bets!
          </div>
        ) : (
          betslip.map((bet) => (
            <div
              key={bet.matchId}
              className="p-2.5 bg-[#fbfdfd] border border-[#d6ecf0] rounded-xl flex items-center justify-between text-xs"
            >
              <div>
                <div className="font-bold text-slate-800">{bet.matchTitle}</div>
                <div className="text-slate-500 text-[11px]">
                  Pick: <span className="font-bold text-[#00a86b]">{bet.selection}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="font-mono font-black text-slate-900 bg-slate-100 px-2 py-1 rounded-lg">
                  {bet.odds.toFixed(2)}
                </span>
                <button
                  onClick={() => removeFromBetslip(bet.matchId)}
                  className="text-slate-400 hover:text-red-500 p-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Stake & Payout summary */}
      {betslip.length > 0 && (
        <div className="p-3 bg-[#f8fcfe] border-t border-[#e1eff2] space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 font-semibold">Total Odds:</span>
            <span className="font-mono font-black text-slate-900">{totalOdds.toFixed(2)}x</span>
          </div>

          <div>
            <div className="flex justify-between text-xs text-slate-600 mb-1 font-semibold">
              <span>Stake (USD)</span>
              <span className="font-mono font-bold text-slate-900">${stake}</span>
            </div>
            <div className="grid grid-cols-4 gap-1.5">
              {[10, 25, 50, 100].map((amt) => (
                <button
                  key={amt}
                  onClick={() => setStake(amt)}
                  className={`py-1 rounded-lg text-xs font-mono font-bold ${
                    stake === amt ? 'bg-slate-900 text-white' : 'bg-white border text-slate-700'
                  }`}
                >
                  ${amt}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-xs pt-1">
            <span className="text-slate-500 font-semibold">Est. Payout:</span>
            <span className="font-mono font-black text-emerald-600 text-sm">
              ${potentialPayout}
            </span>
          </div>

          <button
            onClick={handlePlaceBet}
            className="w-full py-2.5 bg-[#00d285] hover:bg-[#00ba76] text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-sm shadow-[#00d285]/30 active:scale-98 transition-all"
          >
            Place Bet (${stake})
          </button>
        </div>
      )}

    </div>
  );
};
