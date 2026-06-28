"use client";

import { useState } from "react";
import { Search } from "lucide-react";
import { MarketCard } from "./MarketCard";
import type { KalshiMarket } from "@/types/kalshi";

interface SidebarProps {
  markets: KalshiMarket[];
}

export function Sidebar({ markets }: SidebarProps) {
  const [search, setSearch] = useState("");

  const filtered = markets.filter(
    (m) =>
      m.question.toLowerCase().includes(search.toLowerCase()) ||
      m.ticker.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <aside className="w-[280px] shrink-0 border-r border-[#1E2633] flex flex-col bg-[#0B0E14] h-full">
      {/* Search */}
      <div className="p-3 border-b border-[#1E2633]">
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6B7A94]" />
          <input
            type="text"
            placeholder="Search markets..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#151A23] border border-[#1E2633] rounded-md pl-8 pr-3 py-2 text-sm text-[#E8ECF1] placeholder-[#6B7A94] focus:outline-none focus:border-[#2A3548]"
          />
        </div>
      </div>

      {/* Market count */}
      <div className="px-4 py-2 text-xs text-[#6B7A94] border-b border-[#1E2633]/50">
        {filtered.length} market{filtered.length !== 1 ? "s" : ""}
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">
        {filtered.map((market) => (
          <MarketCard key={market.id} market={market} />
        ))}

        {filtered.length === 0 && (
          <div className="text-center py-8 text-sm text-[#6B7A94]">
            No markets found
          </div>
        )}
      </div>
    </aside>
  );
}
