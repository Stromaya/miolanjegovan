import React from 'react';
import { CasinoProvider, useCasino } from './context/CasinoContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Footer } from './components/layout/Footer';

import { HeroBannerCarousel } from './components/casino/HeroBannerCarousel';
import { BigWinsFeed } from './components/casino/BigWinsFeed';
import { GameSearchBar } from './components/casino/GameSearchBar';
import { GameRowCarousel } from './components/casino/GameRowCarousel';
import { ProviderList } from './components/casino/ProviderList';
import { TournamentsSection } from './components/casino/TournamentsSection';
import { GameModal } from './components/casino/GameModal';

import { SportsbookView } from './components/sports/SportsbookView';
import { VipRewardsView } from './components/vip/VipRewardsView';
import { DailyDropWheel } from './components/promotions/DailyDropWheel';
import { TournamentsPage } from './components/promotions/TournamentsPage';
import { PredictionsView } from './components/predictions/PredictionsView';
import { CashierModal } from './components/cashier/CashierModal';

import { MOCK_GAMES } from './data/mockData';
import { Sparkles, Flame, Dices, CircleDot, Zap, Trophy, Heart } from 'lucide-react';

const CasinoContent: React.FC = () => {
  const { 
    mainView, 
    selectedCategory, 
    selectedProvider, 
    searchQuery,
    favourites 
  } = useCasino();

  // Filter games based on search, selected provider, and category
  const filteredAllGames = MOCK_GAMES.filter(game => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return game.title.toLowerCase().includes(q) || game.provider.toLowerCase().includes(q);
    }
    if (selectedProvider) {
      return game.provider.toLowerCase().includes(selectedProvider.toLowerCase());
    }
    if (mainView === 'favourites') {
      return favourites.includes(game.id);
    }
    if (selectedCategory === 'all' || selectedCategory === 'lobby') {
      return true;
    }
    return game.category.includes(selectedCategory);
  });

  const originalsGames = MOCK_GAMES.filter(g => g.category.includes('originals'));
  const slotGames = MOCK_GAMES.filter(g => g.category.includes('slots'));
  const liveGames = MOCK_GAMES.filter(g => g.category.includes('live-casino') || g.category.includes('live-blackjack') || g.category.includes('game-shows'));

  return (
    <div className="min-h-screen flex flex-col bg-[#eef7f9]">
      <Header />

      <div className="flex-1 flex max-w-[1920px] w-full mx-auto">
        {/* Left Desktop Sidebar / Mobile Drawer */}
        <Sidebar />

        {/* Central Content Canvas */}
        <main className="flex-1 min-w-0 p-3 sm:p-6 lg:p-8">
          
          {/* 1. CASINO & HOME VIEW */}
          {(mainView === 'casino' || mainView === 'favourites') && (
            <div className="max-w-[1400px] mx-auto space-y-6">
              
              {/* Only show Hero & BigWins if not actively searching */}
              {!searchQuery && !selectedProvider && selectedCategory === 'lobby' && mainView !== 'favourites' && (
                <>
                  <HeroBannerCarousel />
                  <BigWinsFeed />
                </>
              )}

              {/* Favourites Header */}
              {mainView === 'favourites' && (
                <div className="flex items-center gap-2 mb-4">
                  <Heart className="w-6 h-6 text-red-500 fill-red-500" />
                  <h1 className="text-xl font-black text-slate-800">Your Favourite Games</h1>
                  <span className="text-xs font-bold text-slate-400">({filteredAllGames.length})</span>
                </div>
              )}

              {/* Game Search & Category Pills */}
              <GameSearchBar />

              {/* If user searched or filtered by a specific category */}
              {(searchQuery || selectedProvider || (selectedCategory !== 'lobby' && selectedCategory !== 'all') || mainView === 'favourites') ? (
                <GameRowCarousel
                  title={
                    searchQuery
                      ? `Search Results for "${searchQuery}"`
                      : selectedProvider
                      ? `${selectedProvider} Games`
                      : mainView === 'favourites'
                      ? 'Favourite Games'
                      : `${selectedCategory.toUpperCase()} Games`
                  }
                  games={filteredAllGames}
                />
              ) : (
                /* Default Full Lobby Section Rows (Matching exact Figma layout) */
                <div className="space-y-6">
                  {/* Row 1: DailySpins Originals (as in wireframe "Metaspins Originals") */}
                  <GameRowCarousel
                    title="DailySpins Originals"
                    games={originalsGames}
                    icon={<Zap className="w-5 h-5 text-purple-600" />}
                  />

                  {/* Row 2: Popular Slots */}
                  <GameRowCarousel
                    title="Popular Slots & Megaways"
                    games={slotGames}
                    icon={<Flame className="w-5 h-5 text-orange-500" />}
                  />

                  {/* Row 3: Live Casino & Blackjack */}
                  <GameRowCarousel
                    title="Live Casino & Game Shows"
                    games={liveGames}
                    icon={<CircleDot className="w-5 h-5 text-red-500" />}
                  />

                  {/* Row 4: Game Providers Showcase (as in wireframe "Game Providers") */}
                  <ProviderList />

                  {/* Row 5: Tournaments Preview (as in wireframe "All Tournaments") */}
                  <TournamentsSection />

                  {/* Row 6: All Games Showcase */}
                  <GameRowCarousel
                    title="Featured Hot Releases"
                    games={MOCK_GAMES.slice(0, 8)}
                    icon={<Sparkles className="w-5 h-5 text-emerald-500" />}
                  />
                </div>
              )}
            </div>
          )}

          {/* 2. SPORTSBOOK VIEW */}
          {mainView === 'sports' && <SportsbookView />}

          {/* 3. VIP & REWARDS VIEW */}
          {(mainView === 'vip' || mainView === 'level-up') && <VipRewardsView />}

          {/* 4. DAILY DROP WHEEL VIEW */}
          {mainView === 'daily-drop' && <DailyDropWheel />}

          {/* 5. TOURNAMENTS & LEADERBOARDS VIEW */}
          {(mainView === 'tournaments' || mainView === 'leaderboards') && <TournamentsPage />}

          {/* 6. PREDICTIONS VIEW */}
          {mainView === 'predictions' && <PredictionsView />}

        </main>
      </div>

      {/* Rich Informational SEO Footer */}
      <Footer />

      {/* Mobile Sticky Bottom Navigation */}
      <MobileBottomNav />

      {/* Global Modals */}
      <CashierModal />
      <GameModal />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <CasinoProvider>
      <CasinoContent />
    </CasinoProvider>
  );
};

export default App;
