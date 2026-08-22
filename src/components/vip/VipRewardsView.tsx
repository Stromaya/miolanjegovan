import React, { useState } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { Crown, Sparkles, Gift, Check, Shield, Zap, TrendingUp } from 'lucide-react';

export const VipRewardsView: React.FC = () => {
  const { user, claimRakeback } = useCasino();
  const [claimed, setClaimed] = useState(false);

  const tiers = [
    { name: 'Bronze', level: '1-10', rakeback: '5%', icon: '🥉', color: 'from-amber-700 to-amber-900', unlocked: true },
    { name: 'Silver', level: '11-15', rakeback: '8%', icon: '🥈', color: 'from-slate-400 to-slate-600', unlocked: true },
    { name: 'Gold', level: '16-25', rakeback: '12%', icon: '🥇', color: 'from-amber-400 to-yellow-600', active: true, unlocked: true },
    { name: 'Platinum', level: '26-40', rakeback: '18%', icon: '💎', color: 'from-cyan-400 to-blue-600', unlocked: false },
    { name: 'Diamond', level: '41-50', rakeback: '22%', icon: '👑', color: 'from-purple-500 to-indigo-700', unlocked: false },
    { name: 'DailySpins Elite', level: '50+', rakeback: '25%', icon: '⚡', color: 'from-emerald-400 to-teal-600', unlocked: false }
  ];

  const handleClaim = () => {
    claimRakeback();
    setClaimed(true);
    setTimeout(() => setClaimed(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      
      {/* Top VIP Status Card */}
      <div className="bg-gradient-to-r from-amber-500/20 via-orange-400/15 to-white border border-amber-300 rounded-3xl p-6 sm:p-8 shadow-sm relative overflow-hidden">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-400 to-orange-500 text-white flex items-center justify-center text-3xl shadow-lg shadow-amber-400/30">
              {user.avatar}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                  {user.username}
                </h1>
                <span className="bg-amber-500 text-white text-xs font-black px-2.5 py-0.5 rounded-full shadow-xs">
                  {user.tier}
                </span>
              </div>
              <p className="text-xs text-slate-600 mt-0.5">
                Current Level: <span className="font-bold text-slate-900">{user.level}</span> • Total Wagered: <span className="font-bold text-slate-900">${user.totalWagered.toLocaleString()}</span>
              </p>
            </div>
          </div>

          {/* Rakeback Claim Box */}
          <div className="bg-white border border-amber-200 rounded-2xl p-4 shadow-sm flex items-center gap-4 w-full md:w-auto">
            <div>
              <div className="text-[11px] font-bold text-slate-500">Available Instant Rakeback</div>
              <div className="text-xl font-black font-mono text-emerald-600">
                ${user.rakebackAvailable.toFixed(2)} USDT
              </div>
            </div>
            <button
              onClick={handleClaim}
              disabled={user.rakebackAvailable === 0}
              className={`px-5 py-2.5 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-sm ${
                user.rakebackAvailable > 0
                  ? 'bg-[#00d285] hover:bg-[#00ba76] text-white shadow-[#00d285]/30 active:scale-95'
                  : 'bg-slate-100 text-slate-400 cursor-not-allowed'
              }`}
            >
              {claimed ? 'Claimed!' : 'Claim Rakeback'}
            </button>
          </div>

        </div>

        {/* Progress Bar to next level */}
        <div className="mt-6 pt-5 border-t border-amber-200/60">
          <div className="flex justify-between text-xs font-bold text-slate-700 mb-1.5">
            <span>Progress to Level {user.level + 1}</span>
            <span>{user.xpProgress}% (Needs $3,200 wagered)</span>
          </div>
          <div className="w-full bg-white h-3 rounded-full overflow-hidden p-0.5 border border-amber-200">
            <div 
              className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-500"
              style={{ width: `${user.xpProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tier Roadmap Grid */}
      <div className="space-y-3">
        <h2 className="text-lg font-black text-slate-800">
          VIP Tiers & Level Progression
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`bg-white rounded-2xl p-5 border transition-all ${
                tier.active
                  ? 'border-amber-400 ring-2 ring-amber-400/20 shadow-md'
                  : 'border-[#d6ecf0]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2.5">
                  <span className="text-2xl">{tier.icon}</span>
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900">{tier.name}</h3>
                    <span className="text-[11px] text-slate-500">Level {tier.level}</span>
                  </div>
                </div>

                {tier.active ? (
                  <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                    Current Tier
                  </span>
                ) : tier.unlocked ? (
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                    Unlocked
                  </span>
                ) : (
                  <span className="text-[10px] bg-slate-100 text-slate-500 font-bold px-2 py-0.5 rounded-full">
                    Locked
                  </span>
                )}
              </div>

              <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
                <div className="flex justify-between">
                  <span>Instant Rakeback:</span>
                  <span className="font-bold text-slate-900">{tier.rakeback}</span>
                </div>
                <div className="flex justify-between">
                  <span>Weekly Cashback:</span>
                  <span className="font-bold text-slate-900">Up to 15%</span>
                </div>
                <div className="flex justify-between">
                  <span>VIP Host:</span>
                  <span className="font-bold text-slate-900">{tier.name === 'Diamond' || tier.name === 'DailySpins Elite' ? 'Dedicated 24/7' : 'Standard'}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
