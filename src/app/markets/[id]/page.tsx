"use client";

import { useEffect, useRef, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, TrendingUp, TrendingDown, Zap } from "lucide-react";
import { fetchMarket, generateMockTrades } from "@/lib/kalshiApi";
import { useKalshiStore } from "@/store/useKalshiStore";
import { TradeRow } from "@/components/TradeRow";
import { OrderBook } from "@/components/OrderBook";
import { useKalshiWS } from "@/hooks/useKalshiWS";
import type { KalshiTrade } from "@/types/kalshi";

export default function MarketPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const tradesRef = useRef<HTMLDivElement>(null);
  const [autoScroll, setAutoScroll] = useState(true);
  const { subscribe, unsubscribe } = useKalshiWS();

  const { trades, clearTrades, addTrade } = useKalshiStore();
  const marketTrades = trades[id] ?? [];

  const { data: market, isLoading } = useQuery({
    queryKey: ["market", id],
    queryFn: () => fetchMarket(id),
    enabled: !!id,
  });

  // Load mock historical trades on mount
  useEffect(() => {
    if (!id) return;
    clearTrades(id);
    const mock = generateMockTrades(id, 60);
    mock.forEach((t) => addTrade(id, t));
  }, [id]);

  // Subscribe to live trades via WebSocket
  useEffect(() => {
    if (!id) return;
    subscribe(id);
    return () => unsubscribe(id);
  }, [id, subscribe, unsubscribe]);

  // Auto-scroll handler
  const handleScroll = () => {
    if (!tradesRef.current) return;
    const { scrollTop } = tradesRef.current;
    setAutoScroll(scrollTop < 20);
  };

  // Scroll to top on new trades
  useEffect(() => {
    if (autoScroll && tradesRef.current) {
      tradesRef.current.scrollTop = 0;
    }
  }, [marketTrades.length, autoScroll]);

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0B0E14]">
        <div className="flex flex-col items-center gap-4 text-[#6B7A94]">
          <div className="w-8 h-8 border-2 border-[#1E2633] border-t-[#00D1A0] rounded-full animate-spin" />
          <p className="text-sm font-mono">Loading market...</p>
        </div>
      </div>
    );
  }

  if (!market) {
    return (
      <div className="flex-1 flex items-center justify-center bg-[#0B0E14]">
        <div className="flex flex-col items-center gap-3 text-[#6B7A94]">
          <p className="text-sm font-mono">Market not found</p>
          <button
            onClick={() => router.push("/")}
            className="text-xs text-[#00D1A0] hover:underline"
          >
            ← Back to markets
          </button>
        </div>
      </div>
    );
  }

  const up = market.change_24h >= 0;

  return (
    <div className="flex-1 flex flex-col overflow-hidden bg-[#0B0E14]">
      {/* Top bar */}
      <div className="h-14 border-b border-[#1E2633] flex items-center gap-4 px-4 shrink-0">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-1.5 text-sm text-[#6B7A94] hover:text-[#E8ECF1] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </button>

        <div className="w-px h-6 bg-[#1E2633]" />

        <div className="flex items-center gap-3 flex-1 min-w-0">
          <span className="font-mono text-xs text-[#6B7A94] shrink-0">
            {market.ticker}
          </span>
          <h1 className="text-sm font-semibold text-[#E8ECF1] truncate">
            {market.question}
          </h1>
        </div>

        <div className="flex items-center gap-4 shrink-0">
          <div className="flex items-center gap-1.5">
            {up ? (
              <TrendingUp className="w-4 h-4 text-[#00D1A0]" />
            ) : (
              <TrendingDown className="w-4 h-4 text-[#FF4757]" />
            )}
            <span
              className={`font-mono text-sm font-bold ${
                up ? "text-[#00D1A0]" : "text-[#FF4757]"
              }`}
            >
              {up ? "+" : ""}
              {market.change_24h.toFixed(2)}%
            </span>
          </div>

          <div className="w-px h-6 bg-[#1E2633]" />

          <div className="text-right">
            <div className="font-mono text-lg font-bold text-[#E8ECF1]">
              {market.last_price.toFixed(1)}¢
            </div>
            <div className="text-xs text-[#6B7A94]">Last</div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Trade stream */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Trade stream header */}
          <div className="h-10 border-b border-[#1E2633] flex items-center px-4 shrink-0">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-[#00D1A0]" />
              <span className="text-xs font-semibold text-[#6B7A94] uppercase tracking-wider">
                Live Trades
              </span>
              <span className="font-mono text-xs text-[#00D1A0]">
                · {marketTrades.length} loaded
              </span>
            </div>

            {!autoScroll && (
              <button
                onClick={() => {
                  setAutoScroll(true);
                  tradesRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className="ml-auto text-xs text-[#FFB800] hover:text-[#FFB800]/80"
              >
                ↓ Resume auto-scroll
              </button>
            )}
          </div>

          {/* Trade rows */}
          <div
            ref={tradesRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto"
          >
            {marketTrades.map((trade: KalshiTrade, i: number) => (
              <TradeRow
                key={trade.id}
                trade={trade}
                isNew={i === 0}
              />
            ))}

            {marketTrades.length === 0 && (
              <div className="flex items-center justify-center h-32 text-sm text-[#6B7A94]">
                Waiting for trades...
              </div>
            )}
          </div>
        </div>

        {/* Order book */}
        <div className="w-72 border-l border-[#1E2633] overflow-y-auto p-3">
          <OrderBook market={market} />
        </div>
      </div>
    </div>
  );
}
