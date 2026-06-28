"use client";

import type { KalshiMarket } from "@/types/kalshi";

interface OrderBookProps {
  market: KalshiMarket;
}

export function OrderBook({ market }: OrderBookProps) {
  // Build synthetic bid/ask levels from the spread
  const midPrice = market.last_price;
  const spread = (market.yes_ask - market.yes_bid) / 2;
  const levels = 8;

  const bids = Array.from({ length: levels }, (_, i) => {
    const price = midPrice - spread - i * 1.5;
    const size = Math.floor(Math.random() * 15 + 5);
    return { price: Math.max(5, price), size, total: price * size };
  });

  const asks = Array.from({ length: levels }, (_, i) => {
    const price = midPrice + spread + i * 1.5;
    const size = Math.floor(Math.random() * 15 + 5);
    return { price: Math.min(95, price), size, total: price * size };
  });

  const maxTotal = Math.max(
    ...bids.map((b) => b.total),
    ...asks.map((a) => a.total)
  );

  return (
    <div className="bg-[#151A23] border border-[#1E2633] rounded-lg overflow-hidden">
      <div className="px-4 py-2 border-b border-[#1E2633]">
        <h3 className="text-xs font-semibold text-[#6B7A94] uppercase tracking-wider">
          Order Book
        </h3>
      </div>

      {/* Header */}
      <div className="flex px-4 py-1 text-xs text-[#6B7A94] font-medium border-b border-[#1E2633]/50">
        <span className="flex-1">Price</span>
        <span className="w-16 text-right">Size</span>
        <span className="w-20 text-right">Total</span>
      </div>

      {/* Asks (reversed, lowest at bottom) */}
      <div className="flex flex-col-reverse">
        {asks.map((ask, i) => (
          <div key={`ask-${i}`} className="relative flex px-4 py-1 text-xs">
            <div
              className="absolute inset-y-0 right-0 bg-[#FF4757]/10"
              style={{ width: `${(ask.total / maxTotal) * 100}%` }}
            />
            <span className="relative font-mono text-[#FF4757] flex-1">
              {ask.price.toFixed(2)}¢
            </span>
            <span className="relative font-mono text-[#E8ECF1] w-16 text-right">
              {ask.size}
            </span>
            <span className="relative font-mono text-[#6B7A94] w-20 text-right">
              ${ask.total.toFixed(0)}
            </span>
          </div>
        ))}
      </div>

      {/* Spread / Mid */}
      <div className="px-4 py-2 bg-[#1E2633]/50 border-y border-[#1E2633] flex justify-between">
        <span className="text-xs text-[#6B7A94]">Spread</span>
        <span className="text-xs font-mono text-[#FFB800]">
          {(market.yes_ask - market.yes_bid).toFixed(2)}¢
        </span>
      </div>

      {/* Bids */}
      <div>
        {bids.map((bid, i) => (
          <div key={`bid-${i}`} className="relative flex px-4 py-1 text-xs">
            <div
              className="absolute inset-y-0 right-0 bg-[#00D1A0]/10"
              style={{ width: `${(bid.total / maxTotal) * 100}%` }}
            />
            <span className="relative font-mono text-[#00D1A0] flex-1">
              {bid.price.toFixed(2)}¢
            </span>
            <span className="relative font-mono text-[#E8ECF1] w-16 text-right">
              {bid.size}
            </span>
            <span className="relative font-mono text-[#6B7A94] w-20 text-right">
              ${bid.total.toFixed(0)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
