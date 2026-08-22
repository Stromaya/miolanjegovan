import React, { useState } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { ShieldCheck, AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';

export const WithdrawTab: React.FC = () => {
  const { wallets, selectedWallet, setSelectedWallet, deductBalance, addTransaction } = useCasino();
  const [address, setAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const handleWithdraw = (e: React.FormEvent) => {
    e.preventDefault();
    const withdrawValue = parseFloat(amount);
    if (!withdrawValue || withdrawValue <= 0) {
      alert("Please enter a valid withdrawal amount.");
      return;
    }
    if (!address || address.length < 10) {
      alert("Please enter a valid crypto destination address.");
      return;
    }

    if (withdrawValue > selectedWallet.balance) {
      alert(`Insufficient balance! Your ${selectedWallet.symbol} balance is ${selectedWallet.balance}`);
      return;
    }

    setIsProcessing(true);
    setSuccessMsg(null);

    setTimeout(() => {
      deductBalance(withdrawValue);
      addTransaction({
        type: 'Withdraw',
        currency: selectedWallet.symbol,
        amount: withdrawValue,
        usdValue: withdrawValue * (selectedWallet.usdValue / (selectedWallet.balance || 1)),
        status: 'Completed',
        txHash: `0x${Math.random().toString(16).substr(2, 10)}`
      });
      setIsProcessing(false);
      setSuccessMsg(`Instant payout of ${withdrawValue} ${selectedWallet.symbol} sent to ${address.slice(0, 8)}...!`);
      setAmount('');
      setAddress('');
    }, 1500);
  };

  return (
    <div className="space-y-5 text-slate-800">
      
      {/* 1. Currency selector */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Select Currency to Withdraw
        </label>
        <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
          {wallets.map((w) => (
            <button
              key={w.symbol}
              onClick={() => setSelectedWallet(w)}
              className={`p-2.5 rounded-2xl flex flex-col items-center gap-1 border text-xs font-bold transition-all ${
                selectedWallet.symbol === w.symbol
                  ? 'border-[#00d285] bg-[#eef9f5] text-slate-900 ring-2 ring-[#00d285]/20 shadow-xs'
                  : 'border-[#d6ecf0] hover:border-slate-300 bg-white text-slate-600'
              }`}
            >
              <span className="text-base">{w.icon}</span>
              <span>{w.symbol}</span>
            </button>
          ))}
        </div>
      </div>

      {successMsg && (
        <div className="p-3 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-2xl text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      {/* 2. Withdrawal Form */}
      <form onSubmit={handleWithdraw} className="space-y-4">
        
        {/* Address Input */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1.5">
            Destination {selectedWallet.symbol} Address ({selectedWallet.network})
          </label>
          <input
            type="text"
            required
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder={`Enter your ${selectedWallet.symbol} address...`}
            className="w-full bg-white border border-[#d6ecf0] focus:border-[#00d285] focus:ring-2 focus:ring-[#00d285]/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-mono text-slate-800 placeholder-slate-400 outline-none"
          />
        </div>

        {/* Amount Input */}
        <div>
          <div className="flex justify-between text-xs font-bold text-slate-600 mb-1.5">
            <span>Withdraw Amount</span>
            <span>
              Available: <span className="font-mono text-slate-900">{selectedWallet.balance} {selectedWallet.symbol}</span>
            </span>
          </div>
          <div className="relative">
            <input
              type="number"
              step="any"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="w-full bg-white border border-[#d6ecf0] focus:border-[#00d285] focus:ring-2 focus:ring-[#00d285]/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-mono text-slate-800 placeholder-slate-400 outline-none"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
              <button
                type="button"
                onClick={() => setAmount((selectedWallet.balance * 0.5).toFixed(6))}
                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-[10px] font-bold rounded-lg text-slate-700"
              >
                50%
              </button>
              <button
                type="button"
                onClick={() => setAmount(selectedWallet.balance.toString())}
                className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-[10px] font-bold rounded-lg text-slate-700"
              >
                MAX
              </button>
            </div>
          </div>
        </div>

        {/* Estimated Gas & Network Details */}
        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 text-xs text-slate-600">
          <div className="flex justify-between">
            <span>Estimated Network Fee:</span>
            <span className="font-mono font-bold text-slate-900">0.00005 {selectedWallet.symbol} (Instant)</span>
          </div>
          <div className="flex justify-between">
            <span>Processing Time:</span>
            <span className="font-bold text-emerald-600">Instant (0-5 mins)</span>
          </div>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          disabled={isProcessing}
          className="w-full py-3 bg-[#00d285] hover:bg-[#00ba76] text-white rounded-2xl font-black text-sm uppercase tracking-wider shadow-sm shadow-[#00d285]/30 active:scale-98 transition-all"
        >
          {isProcessing ? 'Processing Instant Payout...' : `Withdraw ${selectedWallet.symbol}`}
        </button>

      </form>

    </div>
  );
};
