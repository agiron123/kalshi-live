import type { KalshiMarket } from "@/types/kalshi";

const KALSHI_API = "https://api.kalshi.com/v1";

export async function fetchMarkets(): Promise<KalshiMarket[]> {
  try {
    const res = await fetch(`${KALSHI_API}/markets?status=open&limit=50`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 30 },
    });

    if (!res.ok) throw new Error(`HTTP ${res.status}`);

    const data = await res.json();
    const rawMarkets: Record<string, unknown>[] = data.markets ?? [];

    return rawMarkets.map((m) => ({
      id: (m.id as string) ?? "",
      ticker: (m.ticker as string) ?? "",
      question: (m.question as string) ?? "",
      description: (m.description as string) ?? "",
      yes_bid: (m.yes_bid as number) ?? 0,
      yes_ask: (m.yes_ask as number) ?? 0,
      no_bid: (m.no_bid as number) ?? 0,
      no_ask: (m.no_ask as number) ?? 0,
      last_price: (m.last_price as number) ?? 0,
      volume: (m.volume as number) ?? 0,
      volume_24h: (m.volume_24h as number) ?? 0,
      change_24h: (m.change_24h as number) ?? 0,
      liquidity: (m.liquidity as number) ?? 0,
      market_type: (m.market_type as string) ?? "",
      submarket: (m.submarket as string) ?? "",
      category: (m.category as string) ?? "",
      status: (m.status as "open" | "closed" | "resolved") ?? "open",
      close_date: (m.close_date as string) ?? "",
      resolve_date: (m.resolve_date as string) ?? "",
      created_at: (m.created_at as string) ?? "",
    }));
  } catch (err) {
    console.error("fetchMarkets error:", err);
    return [];
  }
}

export async function fetchMarket(id: string): Promise<KalshiMarket | null> {
  try {
    const res = await fetch(`${KALSHI_API}/markets/${id}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 30 },
    });

    if (!res.ok) return null;

    const m: Record<string, unknown> = await res.json();
    return {
      id: m.id as string,
      ticker: m.ticker as string,
      question: m.question as string,
      description: (m.description as string) ?? "",
      yes_bid: (m.yes_bid as number) ?? 0,
      yes_ask: (m.yes_ask as number) ?? 0,
      no_bid: (m.no_bid as number) ?? 0,
      no_ask: (m.no_ask as number) ?? 0,
      last_price: (m.last_price as number) ?? 0,
      volume: (m.volume as number) ?? 0,
      volume_24h: (m.volume_24h as number) ?? 0,
      change_24h: (m.change_24h as number) ?? 0,
      liquidity: (m.liquidity as number) ?? 0,
      market_type: (m.market_type as string) ?? "",
      submarket: (m.submarket as string) ?? "",
      category: (m.category as string) ?? "",
      status: (m.status as "open" | "closed" | "resolved") ?? "open",
      close_date: (m.close_date as string) ?? "",
      resolve_date: (m.resolve_date as string) ?? "",
      created_at: (m.created_at as string) ?? "",
    };
  } catch {
    return null;
  }
}

// Mock recent trades for a market (since Kalshi REST doesn't provide history easily)
export function generateMockTrades(marketId: string, count = 50): import("@/types/kalshi").KalshiTrade[] {
  const trades: import("@/types/kalshi").KalshiTrade[] = [];
  let price = 50 + Math.random() * 30;
  const now = Date.now();

  for (let i = 0; i < count; i++) {
    price += (Math.random() - 0.5) * 3;
    price = Math.max(5, Math.min(95, price));
    const side = Math.random() > 0.5 ? "buy" : "sell";
    const size = Math.floor(Math.random() * 20) + 1;

    trades.push({
      id: `${marketId}-${i}`,
      market_id: marketId,
      side,
      price: Math.round(price * 100) / 100,
      size,
      total: Math.round(price * size * 100) / 100,
      timestamp: now - i * 1000 * Math.floor(Math.random() * 5 + 1),
    });
  }

  return trades;
}
