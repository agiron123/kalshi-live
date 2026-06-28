# Kalshi Live

Real-time Kalshi markets browser with live trade streaming via WebSocket.

## Features

- **Live Markets** — Browse open Kalshi markets with real-time price updates
- **Trade Stream** — Watch trades flow in live when viewing a market (WebSocket)
- **Order Book** — Visual bid/ask depth for each market
- **Chat** — Live discussion panel
- **WebSocket Status** — Live/disconnected indicator in the header

## Tech

- **Next.js 15** (App Router, TypeScript, Tailwind CSS v4)
- **shadcn/ui** — UI primitives
- **Zustand** — Global WebSocket and market state
- **TanStack Query** — Market data fetching with caching
- **Kalshi API** — `https://api.kalshi.com/v1` (REST + WebSocket)

## Setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Routes

- `/` — Markets list with sidebar
- `/markets/[id]` — Market detail with live trade stream
- `/chat` — Chat room
