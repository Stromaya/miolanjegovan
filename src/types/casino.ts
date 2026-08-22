export type GameCategory = 
  | 'all'
  | 'lobby'
  | 'popular'
  | 'new'
  | 'slots'
  | 'live-blackjack'
  | 'game-shows'
  | 'live-casino'
  | 'originals'
  | 'table-games'
  | 'bonus-buy'
  | 'megaways'
  | 'jackpots'
  | 'providers';

export type MainView = 
  | 'casino'
  | 'sports'
  | 'vip'
  | 'tournaments'
  | 'leaderboards'
  | 'daily-drop'
  | 'level-up'
  | 'predictions'
  | 'favourites';

export interface Game {
  id: string;
  title: string;
  provider: string;
  category: GameCategory[];
  thumbnail: string;
  rtp?: number;
  badge?: 'HOT' | 'NEW' | 'EXCLUSIVE' | 'DAILY DROP';
  isLive?: boolean;
  minBet?: number;
  maxMultiplier?: string;
  isOriginal?: boolean;
}

export interface BigWin {
  id: string;
  user: string;
  avatar: string;
  flag: string;
  gameTitle: string;
  gameThumbnail: string;
  amount: number;
  currency: 'BTC' | 'ETH' | 'USDT' | 'SOL';
  multiplier: string;
  timeAgo: string;
}

export interface Provider {
  id: string;
  name: string;
  logo: string;
  gameCount: number;
  featured?: boolean;
}

export interface Tournament {
  id: string;
  title: string;
  prizePool: string;
  endDate: string;
  timeLeft: string;
  banner: string;
  participantsCount: number;
  minBet: string;
  leaderboard: { rank: number; player: string; points: number; prize: string }[];
}

export interface SportMatch {
  id: string;
  league: string;
  sport: 'Soccer' | 'Basketball' | 'Tennis' | 'Esports' | 'MMA';
  isLive: boolean;
  time: string;
  teamHome: string;
  teamAway: string;
  scoreHome?: number;
  scoreAway?: number;
  odds: {
    home: number;
    draw?: number;
    away: number;
  };
}

export interface BetSelection {
  matchId: string;
  matchTitle: string;
  selection: 'Home' | 'Draw' | 'Away';
  odds: number;
  stake: number;
}

export interface CryptoWallet {
  currency: string;
  symbol: string;
  balance: number;
  usdValue: number;
  icon: string;
  depositAddress: string;
  network: string;
}

export interface Transaction {
  id: string;
  type: 'Deposit' | 'Withdraw' | 'Reward' | 'Cashback';
  currency: string;
  amount: number;
  usdValue: number;
  status: 'Completed' | 'Pending' | 'Processing';
  timestamp: string;
  txHash?: string;
}
