import { Game, BigWin, Provider, Tournament, SportMatch, CryptoWallet, Transaction } from '../types/casino';

export const MOCK_WALLETS: CryptoWallet[] = [
  {
    currency: 'Bitcoin',
    symbol: 'BTC',
    balance: 0.12345678,
    usdValue: 8124.50,
    icon: '₿',
    depositAddress: 'bc1q9x0z9r4e5k6l7m8n3p2q1w0e9r8t7y6u5i4o3p',
    network: 'Bitcoin Native'
  },
  {
    currency: 'Ethereum',
    symbol: 'ETH',
    balance: 1.4520,
    usdValue: 4650.20,
    icon: 'Ξ',
    depositAddress: '0x71C...3924D',
    network: 'ERC-20'
  },
  {
    currency: 'Tether USD',
    symbol: 'USDT',
    balance: 1250.00,
    usdValue: 1250.00,
    icon: '₮',
    depositAddress: 'TXy49q9P1m2k3L4m5n6p7q8r9s0t1u2v3w4x',
    network: 'TRC-20'
  },
  {
    currency: 'Solana',
    symbol: 'SOL',
    balance: 24.80,
    usdValue: 3420.00,
    icon: '◎',
    depositAddress: '7XqP...9kLm',
    network: 'Solana SPL'
  },
  {
    currency: 'Litecoin',
    symbol: 'LTC',
    balance: 8.50,
    usdValue: 710.00,
    icon: 'Ł',
    depositAddress: 'LTC8...29kL',
    network: 'Litecoin'
  }
];

export const MOCK_BIG_WINS: BigWin[] = [
  {
    id: 'w1',
    user: 'AlexCrypto',
    avatar: '🦁',
    flag: '🇨🇦',
    gameTitle: 'Sweet Bonanza 1000',
    gameThumbnail: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=200&auto=format&fit=crop&q=80',
    amount: 720.50,
    currency: 'USDT',
    multiplier: '1,440x',
    timeAgo: '1m ago'
  },
  {
    id: 'w2',
    user: 'SatoshiWinner',
    avatar: '🦊',
    flag: '🇩🇪',
    gameTitle: 'Gates of Olympus',
    gameThumbnail: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=200&auto=format&fit=crop&q=80',
    amount: 1450.00,
    currency: 'USDT',
    multiplier: '2,900x',
    timeAgo: '2m ago'
  },
  {
    id: 'w3',
    user: 'LuckyViper',
    avatar: '🐺',
    flag: '🇦🇺',
    gameTitle: 'Sugar Rush',
    gameThumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=200&auto=format&fit=crop&q=80',
    amount: 890.20,
    currency: 'USDT',
    multiplier: '890x',
    timeAgo: '3m ago'
  },
  {
    id: 'w4',
    user: 'SpinKing99',
    avatar: '👑',
    flag: '🇬🇧',
    gameTitle: 'Crash Originals',
    gameThumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=200&auto=format&fit=crop&q=80',
    amount: 3200.00,
    currency: 'USDT',
    multiplier: '15.4x',
    timeAgo: '4m ago'
  },
  {
    id: 'w5',
    user: 'CryptoNaut',
    avatar: '🚀',
    flag: '🇯🇵',
    gameTitle: 'Big Bass Splash',
    gameThumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=200&auto=format&fit=crop&q=80',
    amount: 540.00,
    currency: 'USDT',
    multiplier: '540x',
    timeAgo: '6m ago'
  },
  {
    id: 'w6',
    user: 'HighRollerPro',
    avatar: '💎',
    flag: '🇧🇷',
    gameTitle: 'Crazy Time Live',
    gameThumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=200&auto=format&fit=crop&q=80',
    amount: 4800.00,
    currency: 'USDT',
    multiplier: '500x',
    timeAgo: '8m ago'
  }
];

export const MOCK_GAMES: Game[] = [
  // Originals
  {
    id: 'orig-1',
    title: 'DailySpins Crash',
    provider: 'DailySpins Originals',
    category: ['all', 'lobby', 'popular', 'originals'],
    thumbnail: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: 99.2,
    maxMultiplier: '100,000x',
    isOriginal: true
  },
  {
    id: 'orig-2',
    title: 'Plinko Extreme',
    provider: 'DailySpins Originals',
    category: ['all', 'lobby', 'popular', 'originals'],
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
    badge: 'EXCLUSIVE',
    rtp: 99.0,
    maxMultiplier: '1,000x',
    isOriginal: true
  },
  {
    id: 'orig-3',
    title: 'Crypto Mines',
    provider: 'DailySpins Originals',
    category: ['all', 'lobby', 'originals'],
    thumbnail: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=600&auto=format&fit=crop&q=80',
    rtp: 99.0,
    maxMultiplier: '10,000x',
    isOriginal: true
  },
  {
    id: 'orig-4',
    title: 'Crypto Dice',
    provider: 'DailySpins Originals',
    category: ['all', 'lobby', 'originals'],
    thumbnail: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&auto=format&fit=crop&q=80',
    rtp: 99.5,
    maxMultiplier: '9,900x',
    isOriginal: true
  },
  {
    id: 'orig-5',
    title: 'Wheel of Spins',
    provider: 'DailySpins Originals',
    category: ['all', 'lobby', 'originals', 'game-shows'],
    thumbnail: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=600&auto=format&fit=crop&q=80',
    badge: 'DAILY DROP',
    rtp: 98.8,
    isOriginal: true
  },
  {
    id: 'orig-6',
    title: 'Limbo High Low',
    provider: 'DailySpins Originals',
    category: ['all', 'originals'],
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
    rtp: 99.0,
    isOriginal: true
  },

  // Popular Slots
  {
    id: 'slot-1',
    title: 'Gates of Olympus 1000',
    provider: 'Pragmatic Play',
    category: ['all', 'lobby', 'popular', 'slots', 'bonus-buy'],
    thumbnail: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=600&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: 96.5,
    maxMultiplier: '15,000x'
  },
  {
    id: 'slot-2',
    title: 'Sweet Bonanza Super',
    provider: 'Pragmatic Play',
    category: ['all', 'lobby', 'popular', 'slots', 'bonus-buy'],
    thumbnail: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=600&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: 96.48,
    maxMultiplier: '21,100x'
  },
  {
    id: 'slot-3',
    title: 'Wanted Dead or a Wild',
    provider: 'Hacksaw Gaming',
    category: ['all', 'lobby', 'popular', 'slots', 'bonus-buy'],
    thumbnail: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=600&auto=format&fit=crop&q=80',
    badge: 'HOT',
    rtp: 96.38,
    maxMultiplier: '12,500x'
  },
  {
    id: 'slot-4',
    title: 'Sugar Rush 1000',
    provider: 'Pragmatic Play',
    category: ['all', 'lobby', 'popular', 'slots', 'bonus-buy'],
    thumbnail: 'https://images.unsplash.com/photo-1527061011665-3652c757a4d4?w=600&auto=format&fit=crop&q=80',
    rtp: 96.53,
    maxMultiplier: '25,000x'
  },
  {
    id: 'slot-5',
    title: 'Rip City',
    provider: 'Hacksaw Gaming',
    category: ['all', 'lobby', 'slots'],
    thumbnail: 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?w=600&auto=format&fit=crop&q=80',
    rtp: 96.16,
    maxMultiplier: '12,500x'
  },
  {
    id: 'slot-6',
    title: 'San Quentin xWays',
    provider: 'Nolimit City',
    category: ['all', 'slots', 'megaways'],
    thumbnail: 'https://images.unsplash.com/photo-1563089145-599997674d42?w=600&auto=format&fit=crop&q=80',
    rtp: 96.03,
    maxMultiplier: '150,000x'
  },
  {
    id: 'slot-7',
    title: 'Big Bass Splash',
    provider: 'Pragmatic Play',
    category: ['all', 'lobby', 'slots', 'popular'],
    thumbnail: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&auto=format&fit=crop&q=80',
    badge: 'NEW',
    rtp: 96.71,
    maxMultiplier: '5,000x'
  },
  {
    id: 'slot-8',
    title: 'Book of Shadows',
    provider: 'Nolimit City',
    category: ['all', 'slots'],
    thumbnail: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&auto=format&fit=crop&q=80',
    rtp: 96.01,
    maxMultiplier: '30,338x'
  },

  // Live Casino & Blackjack
  {
    id: 'live-1',
    title: 'Lightning Roulette XXXTreme',
    provider: 'Evolution Gaming',
    category: ['all', 'lobby', 'live-casino', 'popular'],
    thumbnail: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?w=600&auto=format&fit=crop&q=80',
    badge: 'HOT',
    isLive: true,
    rtp: 97.3,
    maxMultiplier: '2,000x'
  },
  {
    id: 'live-2',
    title: 'DailySpins VIP Blackjack',
    provider: 'Evolution Gaming',
    category: ['all', 'lobby', 'live-blackjack', 'live-casino'],
    thumbnail: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?w=600&auto=format&fit=crop&q=80',
    badge: 'EXCLUSIVE',
    isLive: true,
    rtp: 99.5
  },
  {
    id: 'live-3',
    title: 'Crazy Time Show',
    provider: 'Evolution Gaming',
    category: ['all', 'lobby', 'game-shows', 'live-casino', 'popular'],
    thumbnail: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&auto=format&fit=crop&q=80',
    badge: 'HOT',
    isLive: true,
    rtp: 96.08,
    maxMultiplier: '25,000x'
  },
  {
    id: 'live-4',
    title: 'Speed Baccarat Super 6',
    provider: 'Pragmatic Live',
    category: ['all', 'live-casino'],
    thumbnail: 'https://images.unsplash.com/photo-1596838132731-3301c3fd4317?w=600&auto=format&fit=crop&q=80',
    isLive: true,
    rtp: 98.94
  },
  {
    id: 'live-5',
    title: 'Monopoly Live Big Baller',
    provider: 'Evolution Gaming',
    category: ['all', 'game-shows', 'live-casino'],
    thumbnail: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=600&auto=format&fit=crop&q=80',
    isLive: true,
    rtp: 96.1
  },
  {
    id: 'live-6',
    title: 'Infinite Blackjack',
    provider: 'Evolution Gaming',
    category: ['all', 'live-blackjack', 'live-casino'],
    thumbnail: 'https://images.unsplash.com/photo-1511193311914-0346f16efe90?w=600&auto=format&fit=crop&q=80',
    isLive: true,
    rtp: 99.47
  }
];

export const MOCK_PROVIDERS: Provider[] = [
  { id: 'pragmatic', name: 'Pragmatic Play', logo: '🎰 PRAGMATIC', gameCount: 420, featured: true },
  { id: 'evolution', name: 'Evolution Gaming', logo: '🃏 EVOLUTION', gameCount: 185, featured: true },
  { id: 'hacksaw', name: 'Hacksaw Gaming', logo: '⚡ HACKSAW', gameCount: 94, featured: true },
  { id: 'nolimit', name: 'Nolimit City', logo: '💥 NOLIMIT', gameCount: 78, featured: true },
  { id: 'playngo', name: 'Play\'n GO', logo: '🎮 PLAY\'N GO', gameCount: 310, featured: true },
  { id: 'spribe', name: 'Spribe Aviator', logo: '✈️ SPRIBE', gameCount: 16, featured: true },
  { id: 'netent', name: 'NetEnt', logo: '✨ NETENT', gameCount: 215, featured: true },
  { id: 'relax', name: 'Relax Gaming', logo: '🌴 RELAX', gameCount: 130, featured: true },
  { id: 'push', name: 'Push Gaming', logo: '🔥 PUSH', gameCount: 65, featured: true }
];

export const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id: 'tourn-1',
    title: '$50,000 Weekly Grand Battle',
    prizePool: '$50,000',
    endDate: 'Sunday 23:59 UTC',
    timeLeft: '2d 14h 22m',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=800&auto=format&fit=crop&q=80',
    participantsCount: 1420,
    minBet: '$0.20',
    leaderboard: [
      { rank: 1, player: 'CryptoWhale99', points: 48920, prize: '$15,000' },
      { rank: 2, player: 'LuckyStriker', points: 41200, prize: '$8,000' },
      { rank: 3, player: 'ApeKing_ETH', points: 36450, prize: '$5,000' },
      { rank: 4, player: 'SolanaGod', points: 29800, prize: '$3,000' },
      { rank: 5, player: 'SpinMaster', points: 24100, prize: '$2,000' }
    ]
  },
  {
    id: 'tourn-2',
    title: '$30,000 Monthly Pragmatic Race',
    prizePool: '$30,000',
    endDate: 'Month End',
    timeLeft: '12d 08h 15m',
    banner: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?w=800&auto=format&fit=crop&q=80',
    participantsCount: 2840,
    minBet: '$0.50',
    leaderboard: [
      { rank: 1, player: 'VegasKing', points: 128400, prize: '$10,000' },
      { rank: 2, player: 'DiamondHands', points: 104200, prize: '$6,000' },
      { rank: 3, player: 'CasinoBoss', points: 89300, prize: '$4,000' }
    ]
  },
  {
    id: 'tourn-3',
    title: '$10,000 Daily Flash Tournament',
    prizePool: '$10,000',
    endDate: 'Today 23:59 UTC',
    timeLeft: '04h 18m 09s',
    banner: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?w=800&auto=format&fit=crop&q=80',
    participantsCount: 890,
    minBet: '$0.10',
    leaderboard: [
      { rank: 1, player: 'FastWinner', points: 14200, prize: '$3,500' },
      { rank: 2, player: 'NightOwl', points: 11900, prize: '$2,000' }
    ]
  }
];

export const MOCK_SPORTS_MATCHES: SportMatch[] = [
  {
    id: 'm1',
    league: 'UEFA Champions League',
    sport: 'Soccer',
    isLive: true,
    time: "74'",
    teamHome: 'Real Madrid',
    teamAway: 'Manchester City',
    scoreHome: 2,
    scoreAway: 2,
    odds: { home: 3.10, draw: 2.90, away: 2.25 }
  },
  {
    id: 'm2',
    league: 'English Premier League',
    sport: 'Soccer',
    isLive: true,
    time: "32'",
    teamHome: 'Arsenal',
    teamAway: 'Liverpool',
    scoreHome: 1,
    scoreAway: 0,
    odds: { home: 1.85, draw: 3.60, away: 4.20 }
  },
  {
    id: 'm3',
    league: 'NBA Basketball',
    sport: 'Basketball',
    isLive: true,
    time: 'Q3 04:21',
    teamHome: 'LA Lakers',
    teamAway: 'Golden State Warriors',
    scoreHome: 88,
    scoreAway: 84,
    odds: { home: 1.72, away: 2.15 }
  },
  {
    id: 'm4',
    league: 'ATP Tennis Championship',
    sport: 'Tennis',
    isLive: true,
    time: 'Set 2 (4-3)',
    teamHome: 'Carlos Alcaraz',
    teamAway: 'Jannik Sinner',
    scoreHome: 1,
    scoreAway: 0,
    odds: { home: 1.55, away: 2.45 }
  },
  {
    id: 'm5',
    league: 'CS2 ESL Pro League',
    sport: 'Esports',
    isLive: false,
    time: 'Today 20:00',
    teamHome: 'FaZe Clan',
    teamAway: 'Natus Vincere',
    odds: { home: 1.95, away: 1.85 }
  },
  {
    id: 'm6',
    league: 'UFC 305 Main Event',
    sport: 'MMA',
    isLive: false,
    time: 'Saturday 22:00',
    teamHome: 'Dricus Du Plessis',
    teamAway: 'Israel Adesanya',
    odds: { home: 2.10, away: 1.75 }
  }
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: 'tx-1',
    type: 'Deposit',
    currency: 'USDT',
    amount: 500,
    usdValue: 500,
    status: 'Completed',
    timestamp: '2026-08-22 17:45',
    txHash: '0x84f...c901'
  },
  {
    id: 'tx-2',
    type: 'Reward',
    currency: 'BTC',
    amount: 0.005,
    usdValue: 330,
    status: 'Completed',
    timestamp: '2026-08-22 12:30',
    txHash: 'Daily Drop Spin Reward'
  },
  {
    id: 'tx-3',
    type: 'Withdraw',
    currency: 'ETH',
    amount: 0.5,
    usdValue: 1600,
    status: 'Completed',
    timestamp: '2026-08-21 21:15',
    txHash: '0x2a1...78b4'
  },
  {
    id: 'tx-4',
    type: 'Cashback',
    currency: 'USDT',
    amount: 145.20,
    usdValue: 145.20,
    status: 'Completed',
    timestamp: '2026-08-20 00:00',
    txHash: 'VIP Weekly Rakeback 12%'
  }
];
