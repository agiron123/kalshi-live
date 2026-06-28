"use client";

import { useEffect, useRef, useCallback } from "react";
import { useKalshiStore } from "@/store/useKalshiStore";
import type { KalshiTrade } from "@/types/kalshi";

const KALSHI_WS_URL = "wss://api.kalshi.com/v1/stream";
const RECONNECT_DELAYS = [1000, 2000, 4000, 8000, 16000];
const MAX_RECONNECT = 5;

export function useKalshiWS() {
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectAttemptRef = useRef(0);
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const subscribedRef = useRef<Set<string>>(new Set());

  const { setWsConnected, addTrade, updateMarketPrice } = useKalshiStore();

  const connect = useCallback(() => {
    if (wsRef.current?.readyState === WebSocket.OPEN) return;

    try {
      const ws = new WebSocket(KALSHI_WS_URL);
      wsRef.current = ws;

      ws.onopen = () => {
        setWsConnected(true);
        reconnectAttemptRef.current = 0;

        // Re-subscribe to any markets we were subscribed to
        subscribedRef.current.forEach((marketId) => {
          ws.send(JSON.stringify({ type: "subscribe", channel: `trade:${marketId}` }));
        });
      };

      ws.onmessage = (event) => {
        try {
          const msg = JSON.parse(event.data);

          if (msg.type === "trade") {
            const trade = msg.data as KalshiTrade;
            addTrade(trade.market_id, trade);
            updateMarketPrice(trade.market_id, trade.price, 0);
          }
        } catch {
          // ignore parse errors
        }
      };

      ws.onclose = () => {
        setWsConnected(false);
        wsRef.current = null;

        // Reconnect with backoff
        if (reconnectAttemptRef.current < MAX_RECONNECT) {
          const delay = RECONNECT_DELAYS[reconnectAttemptRef.current] ?? 16000;
          reconnectAttemptRef.current++;
          reconnectTimeoutRef.current = setTimeout(connect, delay);
        }
      };

      ws.onerror = () => {
        ws.close();
      };
    } catch {
      // Connection failed, try reconnect
      if (reconnectAttemptRef.current < MAX_RECONNECT) {
        const delay = RECONNECT_DELAYS[reconnectAttemptRef.current] ?? 16000;
        reconnectAttemptRef.current++;
        reconnectTimeoutRef.current = setTimeout(connect, delay);
      }
    }
  }, [setWsConnected, addTrade, updateMarketPrice]);

  const subscribe = useCallback((marketId: string) => {
    subscribedRef.current.add(marketId);
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: "subscribe", channel: `trade:${marketId}` }));
    }
  }, []);

  const unsubscribe = useCallback((marketId: string) => {
    subscribedRef.current.delete(marketId);
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: "unsubscribe", channel: `trade:${marketId}` }));
    }
  }, []);

  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    reconnectAttemptRef.current = MAX_RECONNECT; // prevent auto-reconnect
    wsRef.current?.close();
    wsRef.current = null;
    setWsConnected(false);
  }, [setWsConnected]);

  useEffect(() => {
    connect();
    return () => {
      disconnect();
    };
  }, [connect, disconnect]);

  return { subscribe, unsubscribe, reconnect: connect };
}
