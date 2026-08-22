import React, { useState } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { 
  ShieldCheck, 
  Lock, 
  Sparkles, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  MessageSquare,
  Globe
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setMainView, setSelectedCategory } = useCasino();
  const [isFaqOpen, setIsFaqOpen] = useState(false);

  return (
    <footer className="bg-white border-t border-[#e1eff2] mt-12 pt-10 pb-20 lg:pb-10 px-4 sm:px-8 text-slate-600 text-xs">
      <div className="max-w-[1400px] mx-auto space-y-8">
        
        {/* SEO / Explanatory Text Block (As shown in Figma wireframe bottom) */}
        <div className="bg-[#f5fbfd] p-6 rounded-2xl border border-[#d6ecf0] space-y-3">
          <h2 className="text-base font-extrabold text-slate-800">
            DailySpins - The Premier Web3 & Crypto Casino Experience
          </h2>
          <p className="leading-relaxed text-slate-600 text-xs sm:text-sm">
            DailySpins is a next-generation crypto casino offering instant deposits and lightning-fast withdrawals across Bitcoin, Ethereum, Tether USDT, Solana, and more. Experience over 4,000+ certified provably fair casino games, immersive live blackjack, interactive game shows, high-RTP slots, and global sports betting with top odds.
          </p>
          
          <button 
            onClick={() => setIsFaqOpen(!isFaqOpen)}
            className="flex items-center gap-1.5 text-xs font-bold text-[#00a86b] hover:text-[#008f5a] pt-1"
          >
            <span>{isFaqOpen ? 'Hide FAQ & Rules' : 'Read Frequently Asked Questions'}</span>
            {isFaqOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
          </button>

          {isFaqOpen && (
            <div className="pt-3 border-t border-[#e1eff2] grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div>
                <h4 className="font-bold text-slate-800 mb-1">Are games provably fair?</h4>
                <p className="text-slate-500">Yes, every single bet on DailySpins can be independently verified on the blockchain using cryptographic hashes and client/server seeds.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">How fast are crypto withdrawals?</h4>
                <p className="text-slate-500">Withdrawals are processed instantly and automated within seconds, subject only to standard blockchain network confirmations.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">What is VIP Rakeback?</h4>
                <p className="text-slate-500">Earn up to 25% instant rakeback and weekly cashback on every bet you place, win or lose.</p>
              </div>
              <div>
                <h4 className="font-bold text-slate-800 mb-1">Can I buy crypto directly on DailySpins?</h4>
                <p className="text-slate-500">Yes, our cashier supports direct Visa, Mastercard, Apple Pay, and Google Pay purchases via MoonPay and Banxa.</p>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Link Columns */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-6 pt-2">
          
          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">Casino</h4>
            <ul className="space-y-1.5 font-medium">
              <li><button onClick={() => { setMainView('casino'); setSelectedCategory('lobby'); }} className="hover:text-[#00d285]">Lobby</button></li>
              <li><button onClick={() => { setMainView('casino'); setSelectedCategory('slots'); }} className="hover:text-[#00d285]">Slots</button></li>
              <li><button onClick={() => { setMainView('casino'); setSelectedCategory('live-casino'); }} className="hover:text-[#00d285]">Live Casino</button></li>
              <li><button onClick={() => { setMainView('casino'); setSelectedCategory('game-shows'); }} className="hover:text-[#00d285]">Game Shows</button></li>
              <li><button onClick={() => { setMainView('casino'); setSelectedCategory('originals'); }} className="hover:text-[#00d285]">Originals</button></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">Sportsbook</h4>
            <ul className="space-y-1.5 font-medium">
              <li><button onClick={() => setMainView('sports')} className="hover:text-[#00d285]">Soccer Live</button></li>
              <li><button onClick={() => setMainView('sports')} className="hover:text-[#00d285]">Basketball & NBA</button></li>
              <li><button onClick={() => setMainView('sports')} className="hover:text-[#00d285]">Tennis ATP</button></li>
              <li><button onClick={() => setMainView('sports')} className="hover:text-[#00d285]">Esports & CS2</button></li>
              <li><button onClick={() => setMainView('sports')} className="hover:text-[#00d285]">MMA / UFC</button></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">Promotions</h4>
            <ul className="space-y-1.5 font-medium">
              <li><button onClick={() => setMainView('daily-drop')} className="hover:text-[#00d285]">Daily Drop Wheel</button></li>
              <li><button onClick={() => setMainView('tournaments')} className="hover:text-[#00d285]">$50K Weekly Race</button></li>
              <li><button onClick={() => setMainView('vip')} className="hover:text-[#00d285]">VIP Club & Levels</button></li>
              <li><button onClick={() => setMainView('predictions')} className="hover:text-[#00d285]">Predictions</button></li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">Supported Crypto</h4>
            <div className="flex flex-wrap gap-2 text-base">
              <span title="Bitcoin" className="p-1.5 bg-slate-100 rounded-lg">₿</span>
              <span title="Ethereum" className="p-1.5 bg-slate-100 rounded-lg">Ξ</span>
              <span title="Tether USDT" className="p-1.5 bg-slate-100 rounded-lg">₮</span>
              <span title="Solana" className="p-1.5 bg-slate-100 rounded-lg">◎</span>
              <span title="Litecoin" className="p-1.5 bg-slate-100 rounded-lg">Ł</span>
              <span title="Dogecoin" className="p-1.5 bg-slate-100 rounded-lg">Ð</span>
            </div>
            <p className="text-[11px] text-slate-400">Zero deposit fees. Instant automated payouts.</p>
          </div>

          <div className="space-y-2.5 col-span-2 sm:col-span-4 lg:col-span-1">
            <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">Trust & Security</h4>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <ShieldCheck className="w-4 h-4 text-[#00d285]" />
              <span>Provably Fair Verified</span>
            </div>
            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <Lock className="w-4 h-4 text-sky-500" />
              <span>SSL 256-Bit Encrypted</span>
            </div>
            <div className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-100 text-red-700 font-black text-xs">
              18+
            </div>
          </div>

        </div>

        {/* Bottom copyright & disclaimer */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <div>
            © 2026 DailySpins. All rights reserved. Licensed & regulated under Curacao eGaming.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Responsible Gaming</a>
            <a href="#" className="hover:underline">Provably Fair</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
