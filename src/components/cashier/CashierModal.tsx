import React from 'react';
import { useCasino } from '../../context/CasinoContext';
import { DepositTab } from './DepositTab';
import { WithdrawTab } from './WithdrawTab';
import { BuyCryptoTab } from './BuyCryptoTab';
import { TransactionsTab } from './TransactionsTab';
import { X, Wallet, ArrowDownLeft, ArrowUpRight, CreditCard, History } from 'lucide-react';

export const CashierModal: React.FC = () => {
  const { isCashierOpen, setIsCashierOpen, cashierTab, setCashierTab } = useCasino();

  if (!isCashierOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="bg-white w-full max-w-xl rounded-3xl border border-slate-200 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#e1eff2] bg-[#f4fafc]">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#00d285] to-[#00e5be] text-white flex items-center justify-center shadow-xs">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-base font-extrabold text-slate-800">
                DailySpins Cashier
              </h3>
              <p className="text-[11px] text-slate-400 font-medium">Instant automated crypto payments</p>
            </div>
          </div>

          <button
            onClick={() => setIsCashierOpen(false)}
            className="p-1.5 rounded-xl hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center border-b border-[#e1eff2] px-4 pt-2 bg-[#fafdfd]">
          <button
            onClick={() => setCashierTab('deposit')}
            className={`flex items-center gap-1.5 px-4 py-2.5 font-bold text-xs border-b-2 transition-all ${
              cashierTab === 'deposit'
                ? 'border-[#00d285] text-[#00a86b]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ArrowDownLeft className="w-3.5 h-3.5" />
            <span>Deposit</span>
          </button>

          <button
            onClick={() => setCashierTab('withdraw')}
            className={`flex items-center gap-1.5 px-4 py-2.5 font-bold text-xs border-b-2 transition-all ${
              cashierTab === 'withdraw'
                ? 'border-[#00d285] text-[#00a86b]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ArrowUpRight className="w-3.5 h-3.5" />
            <span>Withdraw</span>
          </button>

          <button
            onClick={() => setCashierTab('buy')}
            className={`flex items-center gap-1.5 px-4 py-2.5 font-bold text-xs border-b-2 transition-all ${
              cashierTab === 'buy'
                ? 'border-[#00d285] text-[#00a86b]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Buy Crypto</span>
          </button>

          <button
            onClick={() => setCashierTab('history')}
            className={`flex items-center gap-1.5 px-4 py-2.5 font-bold text-xs border-b-2 transition-all ${
              cashierTab === 'history'
                ? 'border-[#00d285] text-[#00a86b]'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>History</span>
          </button>
        </div>

        {/* Tab Content Body */}
        <div className="p-5 overflow-y-auto flex-1 custom-scrollbar">
          {cashierTab === 'deposit' && <DepositTab />}
          {cashierTab === 'withdraw' && <WithdrawTab />}
          {cashierTab === 'buy' && <BuyCryptoTab />}
          {cashierTab === 'history' && <TransactionsTab />}
        </div>

      </div>
    </div>
  );
};
