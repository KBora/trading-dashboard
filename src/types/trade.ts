/**
 * Trade data structure
 * Represents a single trade transaction from the WebSocket feed
 */
export interface Trade {
  id: string;
  symbol: string;
  price: number;
  volume: number;
  side: 'BUY' | 'SELL';
  timestamp: number;
}

/**
 * WebSocket connection status
 */
export type ConnectionStatus = 'connected' | 'disconnected' | 'error';

/**
 * Aggregated statistics computed from trades
 */
export interface TradeStatistics {
  totalTrades: number;
  totalVolume: number;
  avgPrice: number;
  totalValue: number;
  symbolCount: number;
  buyCount: number;
  sellCount: number;
  topSymbol: string | null;
  topSymbolCount?: number;
}
