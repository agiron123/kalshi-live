# Kalshi Live — SPEC.md

## 1. Concept & Vision

A sleek, real-time Kalshi markets browser with live trade streaming. Think Bloomberg Terminal meets a modern sportsbook — dense data presented cleanly, with trades flowing in live over WebSocket. The app feels fast, data-rich, and a little addictive to watch.

## 2. Design Language

**Aesthetic:** Dark terminal — deep navy/charcoal backgrounds, neon green and amber accents for buy/sell indicators, monospace data, tight spacing. Professional but with energy.

**Color Palette:**
- Background: `#0B0E14` (deep night)
- Surface: `#151A23` (card/panel background)
- Border: `#1E2633`
- Text Primary: `#E8ECF1`
- Text Muted: `#6B7A94`
- Kalshi Green (Yes/Up): `#00D1A0`
- Kalshi Red (No/Down): `#FF4757`
- Accent Amber: `#FFB800`
- WebSocket Live indicator: `#00D1A0` (pulsing)

**Typography:**
- Headings: `JetBrains Mono` (700) — data-forward, terminal feel
- Body/UI: `Inter` (400/500/600) — readable for labels
- Data/Prices: `JetBrains Mono` (400) — monospace for alignment

**Motion:**
- Trade rows slide in from right with `translateX(20px) → 0`, opacity 0→1, 200ms ease-out
- Market cards have subtle hover lift: `translateY(-2px)`, 150ms
- Live pulse dot: CSS keyframe pulse animation, 2s infinite
- Page transitions: fade 150ms

**Visual Assets:**
- shadcn/ui components as base
- Lucide icons
- Custom CSS for WebSocket status indicator, trade animation

## 3. Layout & Structure

```
┌─────────────────────────────────────────────────────┐
│  HEADER: Logo | Markets | Live Trades | Chat | WS 🔴 │
├──────────────┬──────────────────────────────────────┤
│              │                                      │
│  MARKETS     │   MAIN CONTENT AREA                  │
│  SIDEBAR     │                                      │
│  (scrollable │   - /markets       → market cards   │
│   list of    │   - /markets/[id]  → trade stream    │
│   markets)   │   - /chat          → chat room      │
│              │                                      │
└──────────────┴──────────────────────────────────────┘
```

- **Sidebar** (280px): Fixed left sidebar with market list, search/filter
- **Main**: Full remaining width, page content swaps based on route
- **Responsive**: Sidebar collapses to hamburger on mobile, main goes full-width
- **Navigation**: Header with route tabs + live WebSocket status indicator

## 4. Features & Interactions

### Markets List (`/`)
- Grid of market cards showing: title, question, current price (Yes %), 24h volume, change indicator
- Cards are clickable → navigate to `/markets/[market_id]`
- Search/filter input at top of sidebar
- Live update of prices via WebSocket (subtle flash on price change)

### Market Detail / Live Trades (`/markets/[id]`)
- Header: market title, description, current best bid/ask
- **Trade Stream:** scrolling list of recent trades, newest at top
  - Each row: timestamp, side (BUY/SELL), price, size, total value
  - Rows animate in from right
  - Auto-scroll to top on new trades (unless user has scrolled down)
- Order book sidebar: bid/ask depth visualization
- Back button to return to markets list

### Chat (`/chat`)
- Simple chat interface — message input + message list
- Messages show: username, text, timestamp
- Scrolls to bottom on new messages
- Note: This is a local/mock chat for v1 (no backend auth)

### WebSocket Connection
- Single WebSocket connection maintained at app level
- Connection status shown in header (🟢 live / 🔴 disconnected)
- Auto-reconnect on disconnect (exponential backoff, max 5 retries)
- Subscribes to market trade feed on market detail page

## 5. Component Inventory

### `<MarketCard>`
- States: default, hover (lifted), loading (skeleton), price-up (green flash), price-down (red flash)
- Shows: title, question, yes_price, volume, change_pct

### `<TradeRow>`
- States: new (animated entrance), normal
- Shows: timestamp (HH:MM:SS.ms), side badge, price, size

### `<OrderBook>`
- Bid side (green bars, left-aligned)
- Ask side (red bars, right-aligned)
- Shows: price levels, size, cumulative

### `<ChatMessage>`
- Shows: avatar placeholder, username, text, timestamp

### `<WebSocketStatus>`
- 🟢 "Live" with pulsing dot
- 🔴 "Disconnected" with reconnect countdown

### `<Sidebar>`
- Search input, filter chips, scrollable market list
- Mobile: slide-in drawer

## 6. Technical Approach

**Framework:** Next.js 15 (App Router, TypeScript, Tailwind CSS v4, shadcn/ui)

**Real-time:**
- Native WebSocket API
- Kalshi WebSocket API: `wss://api.kalshi.com/v1/stream` (public, no auth needed for market data)
- Trade messages parsed and stored in React state (Zustand for global WS state)

**State Management:**
- Zustand for WebSocket connection state + trade buffer
- React Query / SWR for REST market data fetching
- Local state for UI (selected market, chat messages)

**Kalshi API:**
- REST: `https://api.kalshi.com/v1/markets` — list markets
- REST: `https://api.kalshi.com/v1/markets/{id}` — market detail
- WebSocket: `wss://api.kalshi.com/v1/stream` — subscribe to `trade:{market_id}` events

**Routing:**
- `/` — markets list
- `/markets/[id]` — market detail with live trades
- `/chat` — chat room

**Key Dependencies:**
- `zustand` — WS state
- `@tanstack/react-query` — data fetching
- `shadcn/ui` — UI primitives
- `lucide-react` — icons
- `date-fns` — time formatting
