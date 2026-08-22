import React, { createContext, useContext, useState } from 'react';
import { Game, GameCategory, MainView, CryptoWallet, BetSelection, Transaction } from '../types/casino';
import { MOCK_WALLETS, MOCK_GAMES, MOCK_TRANSACTIONS } from '../data/mockData';

interface CasinoContextType {
  // Navigation & Filtering
  mainView: MainView;
  setMainView: (view: MainView) => void;
  selectedCategory: GameCategory;
  setSelectedCategory: (cat: GameCategory) => void;
  selectedProvider: string | null;
  setSelectedProvider: (provider: string | null) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;

  // Wallets & Balances
  wallets: CryptoWallet[];
  selectedWallet: CryptoWallet;
  setSelectedWallet: (wallet: CryptoWallet) => void;
  addBalance: (amount: number, symbol?: string) => void;
  deductBalance: (amount: number, symbol?: string) => boolean;

  // Cashier Modal
  isCashierOpen: boolean;
  setIsCashierOpen: (open: boolean) => void;
  cashierTab: 'deposit' | 'withdraw' | 'buy' | 'history';
  setCashierTab: (tab: 'deposit' | 'withdraw' | 'buy' | 'history') => void;
  transactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id' | 'timestamp'>) => void;

  // Active Game Modal
  activeGame: Game | null;
  setActiveGame: (game: Game | null) => void;

  // Favourites
  favourites: string[];
  toggleFavourite: (gameId: string) => void;

  // Sports & Betslip
  betslip: BetSelection[];
  addToBetslip: (bet: Omit<BetSelection, 'stake'>) => void;
  removeFromBetslip: (matchId: string) => void;
  clearBetslip: () => void;
  isBetslipOpen: boolean;
  setIsBetslipOpen: (open: boolean) => void;
  placeBet: (totalStake: number) => boolean;

  // Mobile Drawer
  isMobileSidebarOpen: boolean;
  setIsMobileSidebarOpen: (open: boolean) => void;

  // User Profile & VIP
  user: {
    username: string;
    avatar: string;
    level: number;
    tier: string;
    xpProgress: number; // 0 to 100
    rakebackAvailable: number;
    totalWagered: number;
    notificationsCount: number;
  };
  claimRakeback: () => void;
}

const CasinoContext = createContext<CasinoContextType | undefined>(undefined);

export const CasinoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mainView, setMainView] = useState<MainView>('casino');
  const [selectedCategory, setSelectedCategory] = useState<GameCategory>('lobby');
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [wallets, setWallets] = useState<CryptoWallet[]>(MOCK_WALLETS);
  const [selectedWallet, setSelectedWallet] = useState<CryptoWallet>(MOCK_WALLETS[0]);

  const [isCashierOpen, setIsCashierOpen] = useState<boolean>(false);
  const [cashierTab, setCashierTab] = useState<'deposit' | 'withdraw' | 'buy' | 'history'>('deposit');
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);

  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const [favourites, setFavourites] = useState<string[]>(['orig-1', 'slot-1', 'live-1']);

  const [betslip, setBetslip] = useState<BetSelection[]>([]);
  const [isBetslipOpen, setIsBetslipOpen] = useState<boolean>(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState<boolean>(false);

  const [user, setUser] = useState({
    username: 'CryptoLion',
    avatar: '🦁',
    level: 18,
    tier: 'Gold VIP',
    xpProgress: 68,
    rakebackAvailable: 142.50,
    totalWagered: 184500,
    notificationsCount: 22
  });

  const addBalance = (amount: number, symbol = selectedWallet.symbol) => {
    setWallets(prev => prev.map(w => {
      if (w.symbol === symbol) {
        const newBalance = w.balance + amount;
        return {
          ...w,
          balance: parseFloat(newBalance.toFixed(8)),
          usdValue: parseFloat((newBalance * (w.usdValue / (w.balance || 1))).toFixed(2))
        };
      }
      return w;
    }));
  };

  const deductBalance = (amount: number, symbol = selectedWallet.symbol): boolean => {
    const targetWallet = wallets.find(w => w.symbol === symbol);
    if (!targetWallet || targetWallet.balance < amount) {
      return false;
    }
    setWallets(prev => prev.map(w => {
      if (w.symbol === symbol) {
        const newBalance = Math.max(0, w.balance - amount);
        return {
          ...w,
          balance: parseFloat(newBalance.toFixed(8)),
          usdValue: parseFloat((newBalance * (w.usdValue / (w.balance || 1))).toFixed(2))
        };
      }
      return w;
    }));
    return true;
  };

  const addTransaction = (tx: Omit<Transaction, 'id' | 'timestamp'>) => {
    const newTx: Transaction = {
      ...tx,
      id: `tx-${Date.now()}`,
      timestamp: new Date().toISOString().replace('T', ' ').slice(0, 16)
    };
    setTransactions(prev => [newTx, ...prev]);
  };

  const toggleFavourite = (gameId: string) => {
    setFavourites(prev => 
      prev.includes(gameId) ? prev.filter(id => id !== gameId) : [...prev, gameId]
    );
  };

  const addToBetslip = (bet: Omit<BetSelection, 'stake'>) => {
    setBetslip(prev => {
      const exists = prev.find(b => b.matchId === bet.matchId);
      if (exists) {
        return prev.map(b => b.matchId === bet.matchId ? { ...b, selection: bet.selection, odds: bet.odds } : b);
      }
      return [...prev, { ...bet, stake: 25 }];
    });
    setIsBetslipOpen(true);
  };

  const removeFromBetslip = (matchId: string) => {
    setBetslip(prev => prev.filter(b => b.matchId !== matchId));
  };

  const clearBetslip = () => setBetslip([]);

  const placeBet = (totalStake: number): boolean => {
    if (deductBalance(totalStake / 65000, 'BTC')) {
      clearBetslip();
      setIsBetslipOpen(false);
      addTransaction({
        type: 'Withdraw',
        currency: 'BTC',
        amount: totalStake / 65000,
        usdValue: totalStake,
        status: 'Completed',
        txHash: 'Sports Bet Slip Placed'
      });
      return true;
    }
    return false;
  };

  const claimRakeback = () => {
    if (user.rakebackAvailable > 0) {
      addBalance(user.rakebackAvailable, 'USDT');
      addTransaction({
        type: 'Cashback',
        currency: 'USDT',
        amount: user.rakebackAvailable,
        usdValue: user.rakebackAvailable,
        status: 'Completed',
        txHash: 'VIP Instant Rakeback Claim'
      });
      setUser(prev => ({ ...prev, rakebackAvailable: 0 }));
    }
  };

  return (
    <CasinoContext.Provider
      value={{
        mainView,
        setMainView,
        selectedCategory,
        setSelectedCategory,
        selectedProvider,
        setSelectedProvider,
        searchQuery,
        setSearchQuery,
        wallets,
        selectedWallet,
        setSelectedWallet,
        addBalance,
        deductBalance,
        isCashierOpen,
        setIsCashierOpen,
        cashierTab,
        setCashierTab,
        transactions,
        addTransaction,
        activeGame,
        setActiveGame,
        favourites,
        toggleFavourite,
        betslip,
        addToBetslip,
        removeFromBetslip,
        clearBetslip,
        isBetslipOpen,
        setIsBetslipOpen,
        isMobileSidebarOpen,
        setIsMobileSidebarOpen,
        user,
        claimRakeback
      }}
    >
      {children}
    </CasinoContext.Provider>
  );
};

export const useCasino = () => {
  const context = useContext(CasinoContext);
  if (!context) {
    throw new Error('useCasino must be used within a CasinoProvider');
  }
  return context;
};
