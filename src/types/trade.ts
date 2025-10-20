export type TradeType = 'BUY' | 'SELL';
export type TradeStatus = 'PENDING' | 'SUCCESS' | 'FAILED';

export interface Trade {
  id: string;
  user_id: string;
  tx_hash: string;
  token_from: string;
  token_to: string;
  amount_in: number;
  amount_out?: number;
  dex_used?: string;
  trade_type: TradeType;
  profit_loss?: number;
  status: TradeStatus;
  created_at: string;
}

export interface BotSettings {
  id: string;
  user_id: string;
  is_active: boolean;
  base_token: string;
  min_profit_percent: number;
  stop_loss_percent: number;
  max_trade_amount: number;
  slippage_tolerance: number;
  created_at: string;
  updated_at: string;
}

export interface TokenPrice {
  address: string;
  symbol: string;
  price: number;
  priceChange24h: number;
  volume24h: number;
  liquidity: number;
  lastUpdated: string;
}

export interface SwapQuote {
  fromToken: string;
  toToken: string;
  fromAmount: string;
  toAmount: string;
  dex: string;
  gasEstimate: string;
  priceImpact: number;
}