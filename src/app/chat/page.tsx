"use client";

import { useEffect, useRef, useState } from "react";
import { Send, MessageSquare } from "lucide-react";
import { ChatMessageItem } from "@/components/ChatMessage";
import { useKalshiStore } from "@/store/useKalshiStore";
import type { ChatMessage } from "@/types/kalshi";

const MOCK_MESSAGES: Omit<ChatMessage, "id" | "timestamp">[] = [
  { username: "trader_joe", text: "Anyone catching the election market? 🎯" },
  { username: "crypto_maxi", text: "The yes/ask spread on TSLA is wild rn" },
  { username: "data_nerd", text: "Volume is up 3x from yesterday on the rate markets" },
  { username: "whale_watcher", text: "Saw a big buy order come through on Kalshi last night" },
  { username: "trader_joe", text: "Just loaded up on the temperature market 🔥" },
  { username: "market_maker", text: "Be careful with the illiquid ones, spreads will eat you alive" },
  { username: "analyst_anna", text: "FYI the Kalshi API is public, you can build some cool stuff with it" },
  { username: "newbie_123", text: "How do I read the order book? Asking for a friend" },
  { username: "data_nerd", text: "Bid = yes, Ask = no. Price is in cents (0-100)" },
];

export default function ChatPage() {
  const messages = useKalshiStore((s) => s.chatMessages);
  const addChatMessage = useKalshiStore((s) => s.addChatMessage);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [input, setInput] = useState("");

  // Load some mock messages on mount
  useEffect(() => {
    if (messages.length > 0) return;
    const now = Date.now();
    MOCK_MESSAGES.forEach((m, i) => {
      addChatMessage({
        ...m,
        id: `mock-${i}`,
        timestamp: now - (MOCK_MESSAGES.length - i) * 60000,
      });
    });
  }, []);

  // Auto-scroll
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  const handleSend = () => {
    const text = input.trim();
    if (!text) return;
    addChatMessage({
      id: `local-${Date.now()}`,
      username: "you",
      text,
      timestamp: Date.now(),
    });
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      {/* Header */}
      <div className="h-14 border-b border-[#1E2633] flex items-center gap-3 px-4 shrink-0">
        <MessageSquare className="w-5 h-5 text-[#00D1A0]" />
        <h1 className="text-base font-semibold text-[#E8ECF1]">Kalshi Chat</h1>
        <span className="text-xs text-[#6B7A94]">· Live discussion</span>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto py-2">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full gap-3 text-[#6B7A94]">
            <MessageSquare className="w-10 h-10 opacity-50" />
            <p className="text-sm">No messages yet</p>
          </div>
        ) : (
          messages.map((msg) => (
            <ChatMessageItem key={msg.id} message={msg} />
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-[#1E2633] p-3 shrink-0">
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Send a message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-[#151A23] border border-[#1E2633] rounded-lg px-4 py-2.5 text-sm text-[#E8ECF1] placeholder-[#6B7A94] focus:outline-none focus:border-[#2A3548]"
          />
          <button
            onClick={handleSend}
            disabled={!input.trim()}
            className="bg-[#00D1A0] hover:bg-[#00D1A0]/90 disabled:opacity-40 disabled:cursor-not-allowed text-black font-semibold px-4 py-2.5 rounded-lg transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
