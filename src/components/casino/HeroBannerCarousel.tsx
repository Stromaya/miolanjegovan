import React, { useState, useEffect } from 'react';
import { useCasino } from '../../context/CasinoContext';
import { ChevronLeft, ChevronRight, Sparkles, Gift, Flame, Trophy } from 'lucide-react';

interface Banner {
  id: string;
  tag: string;
  tagBg: string;
  title: string;
  subtitle: string;
  ctaText: string;
  gradient: string;
  image: string;
  onClick: () => void;
}

export const HeroBannerCarousel: React.FC = () => {
  const { setMainView, setIsCashierOpen, setCashierTab } = useCasino();
  const [currentSlide, setCurrentSlide] = useState(0);

  const banners: Banner[] = [
    {
      id: 'b1',
      tag: 'WELCOME OFFER',
      tagBg: 'bg-emerald-500 text-white',
      title: '100% Up to 1 BTC',
      subtitle: '+ 100 Free Daily Spins with Zero Wager on Winnings',
      ctaText: 'Claim Bonus',
      gradient: 'from-[#00d285]/20 via-[#00e5be]/15 to-white',
      image: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=800&auto=format&fit=crop&q=80',
      onClick: () => { setCashierTab('deposit'); setIsCashierOpen(true); }
    },
    {
      id: 'b2',
      tag: 'WEEKLY RACE',
      tagBg: 'bg-amber-500 text-white',
      title: '$50,000 Grand Prize',
      subtitle: 'Climb the live leaderboard by playing your favourite slots',
      ctaText: 'View Leaderboard',
      gradient: 'from-amber-400/20 via-orange-300/15 to-white',
      image: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
      onClick: () => setMainView('leaderboards')
    },
    {
      id: 'b3',
      tag: 'DAILY REWARDS',
      tagBg: 'bg-purple-500 text-white',
      title: 'Spin & Win Crypto',
      subtitle: 'Free daily spin for all active players every 24 hours',
      ctaText: 'Spin Now',
      gradient: 'from-purple-500/20 via-indigo-300/15 to-white',
      image: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&auto=format&fit=crop&q=80',
      onClick: () => setMainView('daily-drop')
    },
    {
      id: 'b4',
      tag: 'VIP PROGRAM',
      tagBg: 'bg-cyan-500 text-white',
      title: 'Up to 25% Instant Rakeback',
      subtitle: 'Level up your tier and receive dedicated VIP host privileges',
      ctaText: 'Explore VIP',
      gradient: 'from-cyan-400/20 via-teal-300/15 to-white',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80',
      onClick: () => setMainView('vip')
    }
  ];

  // Auto slide on mobile/desktop
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % banners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [banners.length]);

  return (
    <div className="relative mb-6">
      {/* Desktop 3-Card Grid view (as seen on desktop PNG) / Mobile Carousel */}
      <div className="hidden lg:grid grid-cols-3 gap-4">
        {banners.slice(0, 3).map((banner, index) => (
          <div
            key={banner.id}
            onClick={banner.onClick}
            className={`group relative h-48 rounded-2xl overflow-hidden cursor-pointer border border-[#d6ecf0] hover:border-[#00d285] bg-gradient-to-br ${banner.gradient} p-5 flex flex-col justify-between shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5`}
          >
            <div className="relative z-10 space-y-1">
              <span className={`inline-block text-[10px] font-black tracking-wider px-2 py-0.5 rounded-full ${banner.tagBg}`}>
                {banner.tag}
              </span>
              <h3 className="text-xl font-black text-slate-900 leading-tight group-hover:text-[#00a86b] transition-colors">
                {banner.title}
              </h3>
              <p className="text-xs text-slate-600 line-clamp-2 max-w-[220px]">
                {banner.subtitle}
              </p>
            </div>

            <div className="relative z-10 flex items-center">
              <button className="bg-slate-900 group-hover:bg-[#00d285] text-white px-3.5 py-1.5 rounded-full text-xs font-bold transition-all shadow-sm">
                {banner.ctaText} →
              </button>
            </div>

            {/* Subtle background art */}
            <img 
              src={banner.image} 
              alt={banner.title}
              className="absolute right-0 bottom-0 w-36 h-36 object-cover rounded-tl-full opacity-25 group-hover:opacity-40 group-hover:scale-110 transition-all duration-500 pointer-events-none"
            />
          </div>
        ))}
      </div>

      {/* Mobile & Tablet Slider (as seen on mobile PNG) */}
      <div className="lg:hidden relative overflow-hidden rounded-2xl border border-[#d6ecf0] shadow-sm">
        <div 
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {banners.map((banner) => (
            <div
              key={banner.id}
              onClick={banner.onClick}
              className={`w-full flex-shrink-0 h-44 sm:h-48 p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br ${banner.gradient} relative cursor-pointer`}
            >
              <div className="relative z-10 space-y-1">
                <span className={`inline-block text-[9px] font-black tracking-wider px-2 py-0.5 rounded-full ${banner.tagBg}`}>
                  {banner.tag}
                </span>
                <h3 className="text-lg sm:text-xl font-black text-slate-900 leading-tight">
                  {banner.title}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2 max-w-[240px]">
                  {banner.subtitle}
                </p>
              </div>

              <div className="relative z-10">
                <button className="bg-slate-900 text-white px-3.5 py-1.5 rounded-full text-xs font-bold">
                  {banner.ctaText} →
                </button>
              </div>

              <img 
                src={banner.image} 
                alt={banner.title}
                className="absolute right-0 bottom-0 w-32 h-32 object-cover rounded-tl-full opacity-30 pointer-events-none"
              />
            </div>
          ))}
        </div>

        {/* Carousel Prev/Next Overlay Buttons */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setCurrentSlide(prev => (prev === 0 ? banners.length - 1 : prev - 1));
          }}
          className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm text-slate-700 flex items-center justify-center shadow-sm"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setCurrentSlide(prev => (prev + 1) % banners.length);
          }}
          className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-white/80 backdrop-blur-sm text-slate-700 flex items-center justify-center shadow-sm"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Pagination Indicator Dots (Pill dots matching PNG wireframe `● ○ ○ ○`) */}
      <div className="flex items-center justify-center gap-1.5 mt-3">
        {banners.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`transition-all duration-300 rounded-full ${
              currentSlide === idx
                ? 'w-6 h-1.5 bg-[#00d285]'
                : 'w-1.5 h-1.5 bg-slate-300 hover:bg-slate-400'
            }`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
