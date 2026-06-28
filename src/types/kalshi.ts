// Kalshi API Types

export interface KalshiMarket {
  id: string;
  ticker: string;
  question: string;
  description: string;
  yes_bid: number;
  yes_ask: number;
  no_bid: number;
  no_ask: number;
  last_price: number;
  volume: number;
  volume_24h: number;
  change_24h: number;
  liquidity: number;
  market_type: string;
  submarket: string;
  category: string;
  status: "open" | "closed" | "resolved";
  close_date: string;
  resolve_date: string;
  created_at: string;
}

export interface KalshiTrade {
  id: string;
  market_id: string;
  side: "buy" | "sell";
  price: number;
  size: number;
  total: number;
  timestamp: number;
  user_id?: string;
}

export interface KalshiOrderBookLevel {
  price: number;
  size: number;
  side: "bid" | "ask";
}

export interface KalshiOrderBook {
  market_id: string;
  bids: KalshiOrderBookLevel[];
  asks: KalshiOrderBookLevel[];
  timestamp: number;
}

// WebSocket message types
export type WSMessageType =
  | "trade"
  | "orderbook"
  | "market_update"
  | "subscribed"
  | "error"
  | "connected";

export interface WSMessage {
  type: WSMessageType;
  data: unknown;
  market_id?: string;
}

export interface WSTradeMessage {
  type: "trade";
  data: KalshiTrade;
  market_id: string;
}

export interface WSSubscribedMessage {
  type: "subscribed";
  data: {
    channel: string;
    market_id: string;
  };
}

// Chat types
export interface ChatMessage {
  id: string;
  username: string;
  text: string;
  timestamp: number;
}
