"use client";

import { useKalshiStore } from "@/store/useKalshiStore";

export function WebSocketStatus() {
  const wsConnected = useKalshiStore((s) => s.wsConnected);

  return (
    <div className="flex items-center gap-2 text-xs font-mono">
      <span
        className={`w-2 h-2 rounded-full ${wsConnected ? "bg-[#00D1A0] animate-pulse-dot" : "bg-[#FF4757]"}`}
      />
      <span className={wsConnected ? "text-[#00D1A0]" : "text-[#FF4757]"}>
        {wsConnected ? "Live" : "Disconnected"}
      </span>
    </div>
  );
}
