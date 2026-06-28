"use client";

import { usePathname } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useKalshiStore } from "@/store/useKalshiStore";
import { fetchMarkets } from "@/lib/kalshiApi";
import { Sidebar } from "./Sidebar";

export function SidebarWrapper({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const setMarkets = useKalshiStore((s) => s.setMarkets);

  const { data: markets = [] } = useQuery({
    queryKey: ["markets"],
    queryFn: fetchMarkets,
  });

  // Sync markets into global store
  useEffect(() => {
    if (markets.length > 0) {
      setMarkets(markets);
    }
  }, [markets, setMarkets]);

  const isChat = pathname === "/chat";

  return (
    <>
      {/* Sidebar — always visible except chat */}
      {!isChat && (
        <div className="shrink-0">
          <Sidebar markets={markets} />
        </div>
      )}

      {/* Main content */}
      <div className={`flex-1 overflow-hidden ${isChat ? "" : "border-l border-[#1E2633]"}`}>
        {children}
      </div>
    </>
  );
}
