"use client";

import Link from "next/link";
import { ArrowUp, ArrowDown } from "lucide-react";
import type { KalshiMarket } from "@/types/kalshi";

interface MarketCardProps {
  market: KalshiMarket;
}

function formatPrice(p: number) {
  return p.toFixed(1);
}

export function MarketCard({ market }: MarketCardProps) {
  const up = market.change_24h >= 0;

  return (
    <Link
      href={`/markets/${market.id}`}
      className="block bg-[#151A23] border border-[#1E2633] rounded-lg p-4 hover:-translate-y-0.5 hover:border-[#2A3548] transition-all duration-150 cursor-pointer"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <span className="font-mono text-xs text-[#6B7A94] tracking-wide">{market.ticker}</span>
        <div className={`flex items-center gap-0.5 text-xs font-mono ${up ? "text-[#00D1A0]" : "text-[#FF4757]"}`}>
          {up ? <ArrowUp className="w-3 h-3" /> : <ArrowDown className="w-3 h-3" />}
          {formatPrice(Math.abs(market.change_24h))}%
        </div>
      </div>

      <p className="text-sm font-medium text-[#E8ECF1] leading-snug mb-3 line-clamp-2">
        {market.question}
      </p>

      <div className="flex items-end justify-between">
        <div>
          <div className="font-mono text-xl font-bold text-[#E8ECF1]">
            {formatPrice(market.last_price)}
            <span className="text-[#6B7A94] text-sm font-normal">¢</span>
          </div>
          <div className="text-xs text-[#6B7A94]">Last price</div>
        </div>

        <div className="text-right">
          <div className="font-mono text-sm text-[#E8ECF1]">
            {market.volume_24h.toLocaleString()}
          </div>
          <div className="text-xs text-[#6B7A94]">Vol 24h</div>
        </div>
      </div>

      {/* Price bar visualization */}
      <div className="mt-3 h-1 rounded-full bg-[#1E2633] overflow-hidden">
        <div
          className="h-full rounded-full bg-[#00D1A0]"
          style={{ width: `${market.last_price}%` }}
        />
      </div>
    </Link>
  );
}
