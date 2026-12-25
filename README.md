# Flooz — Interactive Crypto Analyst

<p align="center">
  <strong>Swipe across a sunlit sky-and-meadow world to explore AI crypto analysis, strategy cards, chat-first trade execution, and trending tokens.</strong>
</p>

<p align="center">
  <img src="./docs/screenshots/showcase-4-screens.png" alt="Flooz four-screen mobile app showcase" width="100%" />
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#screens">Screens</a> •
  <a href="#desktop-stage">Desktop Stage</a> •
  <a href="#quick-start">Quick Start</a> •
  <a href="./docs/PRODUCT.md">Product Spec</a> •
  <a href="./docs/ARCHITECTURE.md">Architecture</a>
</p>

---

## Overview

**Flooz — Interactive Crypto Analyst** is a mobile-first, 4-screen React and TypeScript web application featuring a continuous panoramic sky-and-daisy-meadow swipe experience. Every screen is built with live, GPU-composited parallax layers so dragging left or right glides smoothly through inflatable 3D typography, floating metallic coins, glossy vinyl arrow pillows, and interactive trading cards.

> **Simulation Notice:** All market figures, AI analyst replies, confidence scores, and Hyperliquid order executions in this repository run **locally in the browser** with mock data persisted in `localStorage`. No API keys, wallets, or real funds are used.

---

## Features

- **Continuous Meadow Parallax Engine**: One seamless sky-and-meadow panorama drifts at `0.35×` speed behind all four screens while cards, balloons, coins, and floating arrows move independently with spring-settling physics, flick velocity detection, and elastic edge resistance.
- **Interactive AI Crypto Analyst (Screen 1)**: Tap the prompt pill (`Should i buy Bitcoin`) to cycle through curated crypto prompts and watch the frosted answer glass card and `AI Confidence score` update smoothly.
- **Strategy Cards & Chart Preview (Screen 2)**: Inspect **Solana** (`$196.42`, `Bullish`) with live **`Strategy`** and **`Additional`** tabs covering verdict, stop-loss, take-profit levels, risk/reward, and liquidity—plus a zoomable dark-mode candlestick chart (`IMG_1992.JPG`).
- **Chat-First Trade Execution (Screen 3)**: Review the tilted inflatable **Flooz** phone frame, tap **Execute** to simulate an order (`Powered by Hyperliquid`), or ask follow-up questions directly in the **`Ask anything`** bar.
- **Trending Tokens Explorer (Screen 4)**: Browse **Bitcoin**, **Solana**, **Hyperliquid**, **Pump.fun**, and **Pnut** with volume, market cap, and 24h change; tap any row to open the interactive **Token Trade Sheet**.
- **Responsive Phone & Desktop Modes**: Runs edge-to-edge (`100dvh`) on mobile viewports and opens a balanced three-zone showcase stage on desktop (`>= 1024px`) with a screen jump rail and live order ledger.
- **Local Persistence & Reduced Motion**: Saves chat history and simulated trade fills in `localStorage`, supports keyboard arrows (`←` / `→`) and horizontal wheel swipe, and respects `prefers-reduced-motion`.

---

## Screens

| 01. Meet Your CRYPTO Analyst | 02. Strategies Made For You | 03. Trade Right where You Chat | 04. Explore Trending Tokens |
| :---: | :---: | :---: | :---: |
| <img src="./docs/screenshots/screen-1-analyst.png" alt="Screen 1: Meet Your CRYPTO Analyst" width="210" /> | <img src="./docs/screenshots/screen-2-strategies.png" alt="Screen 2: Strategies Made For You" width="210" /> | <img src="./docs/screenshots/screen-3-trade-chat.png" alt="Screen 3: Trade Right where You Chat" width="210" /> | <img src="./docs/screenshots/screen-4-trending.png" alt="Screen 4: Explore Trending Tokens" width="210" /> |
| Puffy 3D `CRYPTO` balloons, interactive prompt chip, frosted answer box, and `9/10` confidence indicator. | Tilted **Solana** card with `Strategy` / `Additional` tabs, dark candlestick preview, and 3D ETH coin. | Confetti-pillow **Flooz** phone, working **Execute** button, `Ask anything` input, and vinyl arrow pillows. | Frosted leaderboard for BTC, SOL, HYPE, PUMP, and PNUT with waving Maneki-neko lucky cat badge. |

### Interactive Token Trade Sheet

Tap any token on Screen 4 (or the **Bullish** pill on Screen 2) to open the slide-up order drawer with strategy levels, order size presets (`$100`–`$1000`), and simulated **Buy / Sell** execution.

<p align="center">
  <img src="./docs/screenshots/token-trade-sheet.png" alt="Solana interactive token trade drawer" width="280" />
</p>

---

## Desktop Stage

On desktop screens, the interactive phone canvas sits centered between a quick 4-screen jump rail and a simulated analyst/order-ledger rail.

<p align="center">
  <img src="./docs/screenshots/desktop-showcase.png" alt="Flooz desktop showcase layout" width="100%" />
</p>

---

## Quick Start

### Prerequisites

- **Node.js** 18+ (22+ recommended)
- **npm** 9+

### Run Locally

```bash
# Install dependencies
npm install

# Start the Vite dev server (http://localhost:3000)
npm run dev
```

### Other Commands

```bash
# Type-check with TypeScript
npm run lint

# Build production bundle into dist/
npm run build

# Preview production build locally
npm run preview
```

---

## Project Structure

```text
.
├── docs/
│   ├── screenshots/              # Rendered 2x Retina mobile & desktop screenshots
│   ├── PRODUCT.md                # Product vision, persona & screen-by-screen spec
│   └── ARCHITECTURE.md           # Parallax engine, state store & cutout pipeline
├── src/
│   ├── assets/images/            # Sky meadow panorama, 3D coins, balloons & chart art
│   ├── components/
│   │   ├── drawers/              # BottomSheet, TokenSheet, ChartSheet, FloozChatSheet, TradesSheet
│   │   ├── screens/              # Screen1Analyst .. Screen4Trending
│   │   ├── FloozPrimitives.tsx   # Token badges, vinyl arrow pillows, starburst & mini chart
│   │   └── KeyedCutout.tsx       # Edge-connected canvas background chroma-key component
│   ├── data/floozData.ts         # Mock trending tokens, prompts & simulated reply engine
│   ├── types/flooz.ts            # Shared TypeScript interfaces
│   ├── App.tsx                   # Swipe gesture engine, panoramic backdrop & desktop rails
│   └── index.css                 # Tailwind v4 theme tokens, glass surfaces & animations
├── CONTRIBUTING.md               # Contribution workflow and conventions
└── README.md
```

---

## Tech Stack

- **React 19** & **TypeScript**
- **Vite 8** with automatic `src/assets` copy plugin
- **Tailwind CSS v4** (`@import "tailwindcss";` with custom theme tokens)
- **Lucide React** icons
- **HTML5 Canvas** for client-side edge-connected background cutouts (`KeyedCutout`)
- **Typography**: `Plus Jakarta Sans`, `DM Sans`, and `JetBrains Mono`

---

## Documentation

- [`docs/PRODUCT.md`](./docs/PRODUCT.md) — Product positioning, screen flows, and visual language.
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Component map, parallax math, and persistence model.
- [`CONTRIBUTING.md`](./CONTRIBUTING.md) — Local workflow and guidelines for extending the app.

---

## License

Provided for portfolio, prototyping, and educational showcase purposes. Not financial advice.
