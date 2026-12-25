# Product Overview — Flooz Interactive Crypto Analyst

## Product Statement

**Flooz** reimagines retail crypto discovery and trade preparation as a playful, tactile, chat-first mobile experience. Instead of intimidating candlestick terminals and dense order books, users glide across four bright sunlit screens that pair clear AI-style trade verdicts with instant one-tap order review.

![Flooz 4-screen showcase](./screenshots/showcase-4-screens.png)

## Problem & Approach

| Traditional Crypto Apps | Flooz Experience |
| :--- | :--- |
| Dense dark terminals overwhelm newcomers | Bright sky-and-meadow palette with crisp high-contrast cards |
| Raw indicators without plain-language takeaways | Clear **Buy / Hold / Watch** verdicts with stop-loss and profit levels |
| Disconnected chat, charts, and execution tabs | **Trade Right where You Chat** flow keeps strategy and action together |
| Static onboarding carousels feel like flat images | Continuous parallax pan across one living panoramic backdrop |

## Screen-by-Screen Walkthrough

### 01. Meet Your CRYPTO Analyst
- **Purpose:** Communicate value instantly with bold inflatable 3D typography and an approachable Q&A preview.
- **Interaction:** Tapping the prompt pill (`Should i buy ₿ Bitcoin`) cycles between Bitcoin, Solana, Hyperliquid, and Pnut setups, updating the frosted glass response card and confidence score. Tapping the response card opens the expanded **Flooz Analyst Chat** drawer.

### 02. Strategies Made For You
- **Purpose:** Turn a raw chart upload (`IMG_1992.JPG`) into an actionable entry, stop-loss, and take-profit plan.
- **Interaction:** Users switch between **Strategy** (verdict, stop loss, 20% and 50% take-profit targets) and **Additional** (risk/reward ratio, timeframe, liquidity, suggested size), zoom into the candlestick chart thumbnail, or tap **Bullish** to open the Solana order sheet.

### 03. Trade Right where You Chat
- **Purpose:** Demonstrate low-friction conversational trade execution powered by a clean review card.
- **Interaction:** Inside the confetti-pillow **Flooz** phone frame, tapping **Execute** logs a simulated **Hyperliquid** order immediately and shows confirmation feedback. Typing into **Ask anything** posts a message and opens the live chat thread with a contextual mock reply.

### 04. Explore Trending Tokens
- **Purpose:** Surface top movers (`Bitcoin`, `Solana`, `Hyperliquid`, `Pump.fun`, `Pnut`) with digestible volume, market cap, and 24h change metrics.
- **Interaction:** Selecting any row opens the **Token Trade Sheet** (`$100` / `$250` / `$500` / `$1000` size presets) to inspect targets and record simulated **Buy** or **Sell** orders.

## Visual Identity

- **Palette:** Cerulean sky (`#1584F6`–`#34A2FF`), sunlit meadow greens (`#4DA629`–`#88CF3A`), cobalt confetti accents (`#1A46FF`), execution mint (`#00C896`), and alert coral (`#EE3E3E`).
- **Typography:** `Plus Jakarta Sans` (display headers & numeric callouts), `DM Sans` (body prose), and `JetBrains Mono` (chart filenames & compact counters). All prices, volumes, and market caps use `tabular-nums`.
- **Ergonomics:** Edge-to-edge `100dvh` mobile layout with `>= 44px` hit targets where interactive controls appear and compact thumb-zone navigation keeping sticky chrome minimal.

## Simulation Scope

All market prices, analyst answers, confidence scores, and Hyperliquid order executions are **100% simulated client-side**. Data persists across reloads in browser `localStorage` under the key `flooz_crypto_app_v1`.
