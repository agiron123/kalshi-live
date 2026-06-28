"use client";

import { useQuery } from "@tanstack/react-query";
import { fetchMarkets } from "@/lib/kalshiApi";
import { BarChart3, TrendingUp } from "lucide-react";

export default function HomePage() {
  const { data: markets = [], isLoading } = useQuery({
    queryKey: ["markets"],
    queryFn: fetchMarkets,
  });

  return (
    <main className="h-full flex flex-col items-center justify-center overflow-y-auto p-8 bg-[#0B0E14]">
      {isLoading ? (
        <div className="flex flex-col items-center gap-4 text-[#6B7A94]">
          <div className="w-8 h-8 border-2 border-[#1E2633] border-t-[#00D1A0] rounded-full animate-spin" />
          <p className="text-sm font-mono">Loading markets...</p>
        </div>
      ) : markets.length === 0 ? (
        <div className="flex flex-col items-center gap-3 text-[#6B7A94]">
          <BarChart3 className="w-10 h-10 opacity-50" />
          <p className="text-sm font-mono">No markets available</p>
          <p className="text-xs opacity-70">Check your connection</p>
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 max-w-lg text-center">
          <TrendingUp className="w-10 h-10 text-[#00D1A0] opacity-80" />
          <h1 className="text-2xl font-mono font-bold text-[#E8ECF1]">
            Welcome to Kalshi Live
          </h1>
          <p className="text-[#6B7A94] text-sm leading-relaxed">
            Select a market from the sidebar to view live trades streaming in real-time.
            Prices update automatically via WebSocket.
          </p>
          <p className="font-mono text-xs text-[#00D1A0]">
            {markets.length} markets · Live data
          </p>
        </div>
      )}
    </main>
  );
}
