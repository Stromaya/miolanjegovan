import React, { useState } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { ArrowDownLeft, ArrowUpRight, Gift, Sparkles, Clock } from 'lucide-react';

export const TransactionsTab: React.FC = () => {
  const { transactions } = useCasino();
  const [filter, setFilter] = useState<'All' | 'Deposit' | 'Withdraw' | 'Reward'>('All');

  const filtered = transactions.filter(t => filter === 'All' || t.type === filter);

  return (
    <div className="space-y-4 text-slate-800">
      
      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl text-xs font-bold">
        {['All', 'Deposit', 'Withdraw', 'Reward'].map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f as any)}
            className={`flex-1 py-1.5 rounded-lg transition-all ${
              filter === f ? 'bg-white text-slate-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="space-y-2 max-h-80 overflow-y-auto custom-scrollbar pr-1">
        {filtered.length === 0 ? (
          <div className="text-center py-8 text-xs text-slate-400 font-semibold">
            No transactions found.
          </div>
        ) : (
          filtered.map((tx) => (
            <div
              key={tx.id}
              className="p-3 bg-white border border-[#d6ecf0] rounded-2xl flex items-center justify-between shadow-2xs hover:shadow-xs transition-shadow"
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-sm font-bold ${
                  tx.type === 'Deposit'
                    ? 'bg-emerald-100 text-emerald-700'
                    : tx.type === 'Withdraw'
                    ? 'bg-rose-100 text-rose-700'
                    : 'bg-amber-100 text-amber-700'
                }`}>
                  {tx.type === 'Deposit' && <ArrowDownLeft className="w-4 h-4" />}
                  {tx.type === 'Withdraw' && <ArrowUpRight className="w-4 h-4" />}
                  {(tx.type === 'Reward' || tx.type === 'Cashback') && <Gift className="w-4 h-4" />}
                </div>

                <div>
                  <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                    <span>{tx.type}</span>
                    <span className="text-[10px] text-slate-400 font-mono">({tx.currency})</span>
                  </div>
                  <div className="text-[10px] text-slate-400 truncate max-w-[160px]">
                    {tx.txHash || tx.timestamp}
                  </div>
                </div>
              </div>

              <div className="text-right">
                <div className={`text-xs font-black font-mono ${
                  tx.type === 'Withdraw' ? 'text-rose-600' : 'text-emerald-600'
                }`}>
                  {tx.type === 'Withdraw' ? '-' : '+'}{tx.amount} {tx.currency}
                </div>
                <div className="text-[10px] text-slate-400">
                  ≈ ${tx.usdValue.toLocaleString()}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

    </div>
  );
};
