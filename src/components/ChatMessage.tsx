"use client";

import { format } from "date-fns";
import type { ChatMessage } from "@/types/kalshi";

interface ChatMessageProps {
  message: ChatMessage;
}

export function ChatMessageItem({ message }: ChatMessageProps) {
  const ts = new Date(message.timestamp);
  const timeStr = format(ts, "HH:mm");

  return (
    <div className="flex gap-3 px-4 py-2 hover:bg-[#1E2633]/30 transition-colors">
      {/* Avatar */}
      <div className="w-8 h-8 rounded-full bg-[#2A3548] flex items-center justify-center shrink-0">
        <span className="font-mono text-xs font-bold text-[#6B7A94]">
          {message.username.slice(0, 2).toUpperCase()}
        </span>
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-2 mb-0.5">
          <span className="text-sm font-semibold text-[#E8ECF1]">
            {message.username}
          </span>
          <span className="text-xs text-[#6B7A94]">{timeStr}</span>
        </div>
        <p className="text-sm text-[#C4CDD8] break-words">{message.text}</p>
      </div>
    </div>
  );
}
