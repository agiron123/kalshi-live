import { create } from "zustand";
import type { KalshiMarket, KalshiTrade, ChatMessage } from "@/types/kalshi";

interface KalshiStore {
  // Connection
  wsConnected: boolean;
  setWsConnected: (connected: boolean) => void;

  // Markets
  markets: KalshiMarket[];
  setMarkets: (markets: KalshiMarket[]) => void;
  updateMarketPrice: (marketId: string, price: number, change24h: number) => void;

  // Trades
  trades: Record<string, KalshiTrade[]>; // keyed by market_id
  addTrade: (marketId: string, trade: KalshiTrade) => void;
  clearTrades: (marketId: string) => void;

  // Chat
  chatMessages: ChatMessage[];
  addChatMessage: (msg: ChatMessage) => void;

  // Selected market
  selectedMarketId: string | null;
  setSelectedMarketId: (id: string | null) => void;
}

export const useKalshiStore = create<KalshiStore>((set) => ({
  wsConnected: false,
  setWsConnected: (connected) => set({ wsConnected: connected }),

  markets: [],
  setMarkets: (markets) => set({ markets }),
  updateMarketPrice: (marketId, price, change24h) =>
    set((state) => ({
      markets: state.markets.map((m) =>
        m.id === marketId ? { ...m, last_price: price, change_24h: change24h } : m
      ),
    })),

  trades: {},
  addTrade: (marketId, trade) =>
    set((state) => {
      const existing = state.trades[marketId] ?? [];
      return {
        trades: {
          ...state.trades,
          [marketId]: [trade, ...existing].slice(0, 200), // keep last 200
        },
      };
    }),
  clearTrades: (marketId) =>
    set((state) => ({
      trades: { ...state.trades, [marketId]: [] },
    })),

  chatMessages: [],
  addChatMessage: (msg) =>
    set((state) => ({
      chatMessages: [...state.chatMessages, msg].slice(-500), // keep last 500
    })),

  selectedMarketId: null,
  setSelectedMarketId: (id) => set({ selectedMarketId: id }),
}));
