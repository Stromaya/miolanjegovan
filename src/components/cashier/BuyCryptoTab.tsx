import React, { useState } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { CreditCard, ShieldCheck, ArrowRight, Sparkles } from 'lucide-react';

export const BuyCryptoTab: React.FC = () => {
  const { addBalance, addTransaction, selectedWallet } = useCasino();
  const [fiatAmount, setFiatAmount] = useState(200);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple' | 'google'>('card');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleBuy = () => {
    setIsProcessing(true);
    setTimeout(() => {
      const cryptoAmount = fiatAmount / (selectedWallet.symbol === 'BTC' ? 65000 : selectedWallet.symbol === 'ETH' ? 3200 : 1);
      addBalance(cryptoAmount);
      addTransaction({
        type: 'Deposit',
        currency: selectedWallet.symbol,
        amount: parseFloat(cryptoAmount.toFixed(6)),
        usdValue: fiatAmount,
        status: 'Completed',
        txHash: `MoonPay Fiat Gateway: ${paymentMethod.toUpperCase()}`
      });
      setIsProcessing(false);
      alert(`🎉 Payment Successful! $${fiatAmount} worth of ${selectedWallet.symbol} has been credited to your balance.`);
    }, 1500);
  };

  return (
    <div className="space-y-5 text-slate-800">
      <div className="bg-[#f0fbf7] border border-[#a7f3d0] rounded-2xl p-3.5 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-emerald-600" />
          <span className="font-bold text-emerald-950">Buy Crypto instantly with Fiat Currency</span>
        </div>
        <span className="text-[10px] bg-white border border-emerald-200 text-emerald-700 px-2 py-0.5 rounded-full font-bold">
          Powered by MoonPay & Banxa
        </span>
      </div>

      <div className="space-y-3">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
          I want to spend (USD)
        </label>
        <div className="grid grid-cols-4 gap-2">
          {[50, 100, 200, 500].map((amt) => (
            <button
              key={amt}
              type="button"
              onClick={() => setFiatAmount(amt)}
              className={`py-2 rounded-xl font-bold font-mono text-xs transition-all ${
                fiatAmount === amt ? 'bg-slate-900 text-white shadow-xs' : 'bg-white border border-slate-200 text-slate-700'
              }`}
            >
              ${amt}
            </button>
          ))}
        </div>
      </div>

      {/* Payment methods */}
      <div className="space-y-2">
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
          Payment Method
        </label>
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={() => setPaymentMethod('card')}
            className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
              paymentMethod === 'card' ? 'border-[#00d285] bg-[#eef9f5] text-slate-900 ring-2 ring-[#00d285]/20' : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            <CreditCard className="w-5 h-5 text-[#00d285]" />
            <span>Visa / MC</span>
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('apple')}
            className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
              paymentMethod === 'apple' ? 'border-[#00d285] bg-[#eef9f5] text-slate-900 ring-2 ring-[#00d285]/20' : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            <span className="text-lg"></span>
            <span>Apple Pay</span>
          </button>
          <button
            type="button"
            onClick={() => setPaymentMethod('google')}
            className={`p-3 rounded-2xl border text-xs font-bold flex flex-col items-center gap-1.5 transition-all ${
              paymentMethod === 'google' ? 'border-[#00d285] bg-[#eef9f5] text-slate-900 ring-2 ring-[#00d285]/20' : 'border-slate-200 bg-white text-slate-600'
            }`}
          >
            <span className="text-lg">G</span>
            <span>Google Pay</span>
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={handleBuy}
        disabled={isProcessing}
        className="w-full py-3 bg-[#00d285] hover:bg-[#00ba76] text-white rounded-2xl font-black text-sm uppercase tracking-wider shadow-sm shadow-[#00d285]/30 active:scale-98 transition-all"
      >
        {isProcessing ? 'Processing Payment...' : `Continue to Buy $${fiatAmount} ${selectedWallet.symbol}`}
      </button>
    </div>
  );
};
