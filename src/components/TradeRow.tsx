"use client";

import { format } from "date-fns";
import type { KalshiTrade } from "@/types/kalshi";

interface TradeRowProps {
  trade: KalshiTrade;
  isNew?: boolean;
}

export function TradeRow({ trade, isNew = false }: TradeRowProps) {
  const ts = new Date(trade.timestamp);
  const timeStr = format(ts, "HH:mm:ss");

  return (
    <div
      className={`flex items-center gap-3 px-4 py-2 border-b border-[#1E2633]/50 text-sm ${
        isNew ? "animate-slide-in" : ""
      }`}
    >
      {/* Time */}
      <span className="font-mono text-xs text-[#6B7A94] w-20 shrink-0">{timeStr}</span>

      {/* Side badge */}
      <span
        className={`font-mono text-xs font-bold px-1.5 py-0.5 rounded w-12 text-center shrink-0 ${
          trade.side === "buy"
            ? "bg-[#00D1A0]/15 text-[#00D1A0]"
            : "bg-[#FF4757]/15 text-[#FF4757]"
        }`}
      >
        {trade.side.toUpperCase()}
      </span>

      {/* Price */}
      <span className="font-mono font-medium text-[#E8ECF1] w-16 text-right shrink-0">
        {trade.price.toFixed(2)}¢
      </span>

      {/* Size */}
      <span className="font-mono text-[#6B7A94] w-10 text-right shrink-0">
        ×{trade.size}
      </span>

      {/* Total */}
      <span className="font-mono text-[#E8ECF1] flex-1 text-right">
        ${trade.total.toFixed(2)}
      </span>
    </div>
  );
}
