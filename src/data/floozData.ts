import type {
  AnalystPrompt,
  FloozPersistedState,
  FloozScreenMeta,
  TrendingToken,
} from '../types/flooz';

export const FLOOZ_ASSETS = {
  meadowBackdrop: '/src/assets/images/meadow_sky_backdrop_1798229835724.jpg',
  cryptoBalloons: '/src/assets/images/crypto_balloon_collage_1798229836207.jpg',
  ethCoin: '/src/assets/images/eth_3d_coin_1798229836504.jpg',
  solanaCoin: '/src/assets/images/solana_3d_coin_1798229837344.jpg',
  solChart: '/src/assets/images/sol_chart_thumb_1798229837079.jpg',
  luckyCat: '/src/assets/images/lucky_cat_figurine_1798229839206.jpg',
} as const;

export const FLOOZ_SCREENS: FloozScreenMeta[] = [
  { index: 0, label: '01', shortTitle: 'Crypto Analyst' },
  { index: 1, label: '02', shortTitle: 'Strategies' },
  { index: 2, label: '03', shortTitle: 'Trade in Chat' },
  { index: 3, label: '04', shortTitle: 'Trending Tokens' },
];

export const ANALYST_PROMPTS: AnalystPrompt[] = [
  {
    id: 'btc-buy',
    token: 'BTC',
    question: 'Should i buy',
    answerLine1: 'Hold on. Price might drop.',
    answerLine2: 'Buy around $105,500.',
    confidence: 9,
  },
  {
    id: 'sol-breakout',
    token: 'SOL',
    question: 'Should I sell',
    answerLine1: 'Momentum looks bullish.',
    answerLine2: 'Target $198.76 & $203.44.',
    confidence: 8,
  },
  {
    id: 'hype-trend',
    token: 'HYPE',
    question: 'Is it early on',
    answerLine1: 'Strong perpetual volume.',
    answerLine2: 'Scale in near support.',
    confidence: 8,
  },
  {
    id: 'pnut-move',
    token: 'PNUT',
    question: 'Worth chasing',
    answerLine1: 'High volatility breakout.',
    answerLine2: 'Use tight stops only.',
    confidence: 6,
  },
];

export const TRENDING_TOKENS: TrendingToken[] = [
  {
    symbol: 'BTC',
    name: 'Bitcoin',
    price: 108420,
    priceDisplay: '$108,420',
    changePct: '2.62%',
    volume: '$58.79B',
    marketCap: '$2.21T',
    strategy: {
      verdict: 'Hold',
      sentiment: 'Bullish',
      stopLoss: '$102,800',
      takeProfit1: '$111,500',
      takeProfit2: '$115,000',
      riskReward: '1:2.6',
      timeframe: '4h',
      liquidity: 'Very High',
      suggestedSize: 'Medium',
      note: 'Wait for a clean retest near $105,500 before adding size.',
    },
  },
  {
    symbol: 'SOL',
    name: 'Solana',
    price: 196.42,
    priceDisplay: '$196.42',
    changePct: '1.29%',
    volume: '$5.61B',
    marketCap: '$104.71B',
    strategy: {
      verdict: 'Buy',
      sentiment: 'Bullish',
      stopLoss: '$191.74',
      takeProfit1: '$198.76',
      takeProfit2: '$203.44',
      riskReward: '1:3',
      timeframe: '8h',
      liquidity: 'High',
      suggestedSize: 'Medium',
      note: 'Higher lows holding firm with healthy perp funding on Hyperliquid.',
    },
  },
  {
    symbol: 'HYPE',
    name: 'Hyperliquid',
    price: 38.42,
    priceDisplay: '$38.42',
    changePct: '2.84%',
    volume: '$385.72M',
    marketCap: '$12.89B',
    strategy: {
      verdict: 'Buy',
      sentiment: 'Bullish',
      stopLoss: '$35.90',
      takeProfit1: '$41.20',
      takeProfit2: '$44.50',
      riskReward: '1:2.4',
      timeframe: '4h',
      liquidity: 'High',
      suggestedSize: 'Medium',
      note: 'Perp DEX volume continues expanding steadily across sessions.',
    },
  },
  {
    symbol: 'PUMP',
    name: 'Pump.fun',
    price: 0.0064,
    priceDisplay: '$0.0064',
    changePct: '4.65%',
    volume: '$321.84M',
    marketCap: '$1.44B',
    strategy: {
      verdict: 'Watch',
      sentiment: 'Bullish',
      stopLoss: '$0.0058',
      takeProfit1: '$0.0072',
      takeProfit2: '$0.0081',
      riskReward: '1:2.1',
      timeframe: '1h',
      liquidity: 'Medium',
      suggestedSize: 'Small',
      note: 'Fast intraday momentum; trim quickly into vertical spikes.',
    },
  },
  {
    symbol: 'PNUT',
    name: 'Pnut',
    price: 0.2115,
    priceDisplay: '$0.2115',
    changePct: '11.1%',
    volume: '$731.2K',
    marketCap: '$211.5M',
    strategy: {
      verdict: 'Watch',
      sentiment: 'Neutral',
      stopLoss: '$0.1840',
      takeProfit1: '$0.2420',
      takeProfit2: '$0.2680',
      riskReward: '1:2.0',
      timeframe: '1h',
      liquidity: 'Low',
      suggestedSize: 'Small',
      note: 'Meme velocity up 11.1% today; keep invalidation stops tight.',
    },
  },
];

export const DEFAULT_FLOOZ_STATE: FloozPersistedState = {
  selectedToken: 'SOL',
  promptIndex: 0,
  chatMessages: [
    {
      id: 'c-1',
      sender: 'assistant',
      text: 'Solana setup looks bullish at $196.42. Ready to prepare a simulated Hyperliquid order?',
      timestamp: '1:42 PM',
    },
  ],
  executedTrades: [],
};

export const FLOOZ_STORAGE_KEY = 'flooz_crypto_app_v1';

export function buildSimulatedReply(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes('btc') || lower.includes('bitcoin')) {
    return 'Bitcoin is consolidating below $108.5K. Waiting near $105,500 offers a cleaner risk/reward entry.';
  }
  if (lower.includes('sol') || lower.includes('solana')) {
    return 'Solana holds bullish structure above $191.74. Targets sit at $198.76 (20%) and $203.44 (50%).';
  }
  if (lower.includes('hype') || lower.includes('hyperliquid')) {
    return 'Hyperliquid shows steady +2.84% climb with $385.72M daily volume. Stop below $35.90.';
  }
  if (lower.includes('pump')) {
    return 'Pump.fun is up 4.65% today on strong turnover. Consider taking partial gains into spikes.';
  }
  if (lower.includes('pnut')) {
    return 'Pnut leads movers at +11.1%. Keep sizing small due to thinner liquidity ($731.2K vol).';
  }
  if (lower.includes('sell')) {
    return 'Take partial profit near +2% resistance and trail your stop right below recent swing lows.';
  }
  if (lower.includes('buy')) {
    return 'Scale in gradually rather than market-buying full size. Use the Execute button to simulate an order.';
  }
  return 'Order plan updated with a 1:3 risk/reward setup. Tap Execute anytime to simulate via Hyperliquid.';
}
