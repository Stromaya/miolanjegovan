import React, { useState } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { Copy, Check, QrCode, AlertCircle, ShieldCheck, CreditCard, Sparkles } from 'lucide-react';

export const DepositTab: React.FC = () => {
  const { wallets, selectedWallet, setSelectedWallet, addBalance, addTransaction } = useCasino();
  const [copied, setCopied] = useState(false);
  const [isSimulatingDeposit, setIsSimulatingDeposit] = useState(false);
  const [depositAmount, setDepositAmount] = useState(100);

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedWallet.depositAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimulateDeposit = () => {
    setIsSimulatingDeposit(true);
    setTimeout(() => {
      const cryptoAmount = selectedWallet.symbol === 'BTC' ? 0.005 : selectedWallet.symbol === 'ETH' ? 0.1 : 100;
      addBalance(cryptoAmount);
      addTransaction({
        type: 'Deposit',
        currency: selectedWallet.symbol,
        amount: cryptoAmount,
        usdValue: depositAmount,
        status: 'Completed',
        txHash: `0x${Math.random().toString(16).substr(2, 8)}...${Math.random().toString(16).substr(2, 4)}`
      });
      setIsSimulatingDeposit(false);
      alert(`🎉 Deposit Successful! Credited ${cryptoAmount} ${selectedWallet.symbol} to your balance.`);
    }, 1200);
  };

  return (
    <div className="space-y-5 text-slate-800">
      
      {/* 1. Currency Selector Pills */}
      <div>
        <label className="block text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Select Deposit Currency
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

      {/* 2. Deposit Address & QR Code Box */}
      <div className="bg-[#f7fafc] border border-[#d6ecf0] rounded-2xl p-4 space-y-4">
        
        <div className="flex flex-col sm:flex-row items-center gap-4">
          {/* QR Code graphic */}
          <div className="w-28 h-28 bg-white p-2 rounded-xl border border-slate-200 shadow-xs flex items-center justify-center flex-shrink-0">
            {/* SVG QR Code Simulation */}
            <svg viewBox="0 0 100 100" className="w-full h-full text-slate-900 fill-current">
              <rect x="0" y="0" width="30" height="30" rx="4" />
              <rect x="70" y="0" width="30" height="30" rx="4" />
              <rect x="0" y="70" width="30" height="30" rx="4" />
              <rect x="8" y="8" width="14" height="14" fill="white" />
              <rect x="78" y="8" width="14" height="14" fill="white" />
              <rect x="8" y="78" width="14" height="14" fill="white" />
              <rect x="36" y="10" width="10" height="10" />
              <rect x="52" y="10" width="10" height="10" />
              <rect x="36" y="36" width="28" height="28" />
              <rect x="70" y="52" width="10" height="10" />
              <rect x="52" y="70" width="10" height="10" />
              <rect x="70" y="70" width="20" height="20" />
            </svg>
          </div>

          <div className="flex-1 w-full space-y-2 text-center sm:text-left">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-500">
                Deposit Network: <span className="text-slate-800 font-bold">{selectedWallet.network}</span>
              </span>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                0% Deposit Fee
              </span>
            </div>

            {/* Address bar */}
            <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-xl p-2">
              <span className="font-mono text-xs text-slate-700 truncate flex-1 select-all">
                {selectedWallet.depositAddress}
              </span>
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 bg-slate-900 hover:bg-[#00d285] text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex-shrink-0"
              >
                {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <p className="text-[11px] text-slate-500">
              Send only <span className="font-bold text-slate-800">{selectedWallet.symbol}</span> on the <span className="font-bold text-slate-800">{selectedWallet.network}</span> network.
            </p>
          </div>
        </div>

      </div>

      {/* 3. Interactive Instant Demo Deposit (For prototype testing) */}
      <div className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-300 rounded-2xl p-4 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-black text-emerald-950">
            <Sparkles className="w-4 h-4 text-emerald-600" />
            <span>Prototype Instant Deposit Simulator</span>
          </div>
          <span className="text-[10px] text-emerald-700 font-bold font-mono">Instant Blockchain Sync</span>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex gap-1.5 flex-1">
            {[50, 100, 500, 1000].map((amt) => (
              <button
                key={amt}
                onClick={() => setDepositAmount(amt)}
                className={`flex-1 py-1.5 rounded-xl text-xs font-bold font-mono transition-all ${
                  depositAmount === amt ? 'bg-emerald-600 text-white shadow-xs' : 'bg-white text-emerald-900 border border-emerald-200'
                }`}
              >
                ${amt}
              </button>
            ))}
          </div>

          <button
            onClick={handleSimulateDeposit}
            disabled={isSimulatingDeposit}
            className="py-2 px-5 bg-[#00d285] hover:bg-[#00ba76] text-white rounded-xl text-xs font-bold shadow-sm shadow-[#00d285]/30 active:scale-98 transition-all flex-shrink-0"
          >
            {isSimulatingDeposit ? 'Confirming...' : 'Simulate Deposit'}
          </button>
        </div>
      </div>

    </div>
  );
};
