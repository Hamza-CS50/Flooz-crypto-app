export type TokenSymbol = 'BTC' | 'SOL' | 'HYPE' | 'PUMP' | 'PNUT';

export interface TokenStrategy {
  verdict: 'Buy' | 'Hold' | 'Watch';
  sentiment: 'Bullish' | 'Neutral';
  stopLoss: string;
  takeProfit1: string;
  takeProfit2: string;
  riskReward: string;
  timeframe: string;
  liquidity: string;
  suggestedSize: string;
  note: string;
}

export interface TrendingToken {
  symbol: TokenSymbol;
  name: string;
  price: number;
  priceDisplay: string;
  changePct: string;
  volume: string;
  marketCap: string;
  strategy: TokenStrategy;
}

export interface AnalystPrompt {
  id: string;
  token: TokenSymbol;
  question: string;
  answerLine1: string;
  answerLine2: string;
  confidence: number;
}

export interface FloozChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export interface SimulatedTrade {
  id: string;
  symbol: TokenSymbol;
  name: string;
  side: 'Buy' | 'Sell';
  priceDisplay: string;
  amountUsd: number;
  venue: 'Hyperliquid';
  timestamp: string;
}

export interface FloozScreenMeta {
  index: number;
  label: string;
  shortTitle: string;
}

export type ActiveSheet =
  | null
  | { type: 'token'; symbol: TokenSymbol }
  | { type: 'chart' }
  | { type: 'chat' }
  | { type: 'trades' };

export interface FloozPersistedState {
  selectedToken: TokenSymbol;
  promptIndex: number;
  chatMessages: FloozChatMessage[];
  executedTrades: SimulatedTrade[];
}
