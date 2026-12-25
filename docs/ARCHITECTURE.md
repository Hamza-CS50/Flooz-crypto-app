# Architecture — Flooz Interactive Crypto Analyst

This document describes how the 4-screen swipe engine, parallax depth layers, client-side background cutout pipeline, and local simulation store fit together.

## System Diagram

```text
┌────────────────────────────────────────────────────────────────────────┐
│                       App Shell & Gesture Engine                       │
│     (100dvh full-bleed mobile / 3-column desktop showcase stage)       │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
         ┌──────────────────────────┴──────────────────────────┐
         ▼                                                     ▼
┌─────────────────────────────────┐     ┌────────────────────────────────┐
│   Persisted Local State Store   │     │   Continuous Parallax Engine   │
│  • key: flooz_crypto_app_v1     │     │  • 0.35× panoramic sky/meadow  │
│  • selectedToken & promptIndex  │     │  • Pointer/touch drag + flick  │
│  • chatMessages[]               │     │  • Elastic edge resistance     │
│  • executedTrades[]             │     │  • Per-layer offset transforms │
└────────────────┬────────────────┘     └────────────────────────────────┘
                 │
     ┌───────────┴──────────────────────────────────────┐
     ▼                                                  ▼
┌──────────────────────────────┐     ┌───────────────────────────────────┐
│      4 Layered Screen Views  │     │     Interactive Bottom Sheets     │
│  1. Screen1Analyst           │     │  • TokenSheet (Buy / Sell mock)   │
│  2. Screen2Strategies        │     │  • ChartSheet (IMG_1992.JPG)      │
│  3. Screen3TradeChat         │     │  • FloozChatSheet (Q&A replies)   │
│  4. Screen4Trending          │     │  • TradesSheet (order ledger)     │
└──────────────────────────────┘     └───────────────────────────────────┘
```

## Gesture & Parallax Mechanics

`src/App.tsx` manages a single normalized horizontal coordinate `activeFloatPos = currentPage + dragFraction` (`0.0` through `3.0`). Each screen receives `offset = screenIndex - activeFloatPos` and animates strictly compositor-only properties (`transform`, `opacity`).

| Layer | Parallax Speed / Motion |
| :--- | :--- |
| Sky & daisy meadow panorama | `0%` → `-52%` across full 4-screen travel (`0.35×` drift) |
| Headlines & captions | `-28px` to `-36px` horizontal shift with subtle opacity fade |
| Main cards & mini phone | `-42px` to `-56px` shift with gentle tilt rotation |
| Floating 3D coins & starburst | `-72px` to `-98px` shift with slight counter-rotation |
| Puffy vinyl arrow pillows | `-88px` to `-112px` shift for strong foreground depth |

Drag gestures detect axis lock (`x` vs `y`) after an `8px` threshold, ignore clicks originating on buttons/inputs, calculate pointer velocity for flick snapping, and apply elastic damping (`0.28×`) at Screen 1 and Screen 4 boundaries.

## KeyedCutout Pipeline

`src/components/KeyedCutout.tsx` executes a one-time edge-connected flood-fill chroma key on an offscreen `<canvas>` for isolated studio imagery (`CRYPTO` balloons on sky blue, 3D Ethereum medallion, and 3D Solana coin on white):

1. Samples the top-left corner pixel `(r0, g0, b0)` as the background reference.
2. Runs a BFS flood-fill from all four outer borders (plus optional interior hole coordinates for balloon counters such as `R`, `P`, and `O`).
3. Clears connected background pixels to alpha `0` and feathers 1px perimeter edge pixels to reduce aliasing.
4. Caches the resulting PNG data URL in memory so subsequent renders and swipes incur zero canvas work.

If canvas processing fails or is unavailable, the component falls back cleanly to the original image asset.

## Data Model & Persistence

Defined in `src/types/flooz.ts` and seeded in `src/data/floozData.ts`:

- **`TrendingToken`**: Holds mock display price, 24h change, volume, market cap, and a `TokenStrategy` object (`verdict`, `sentiment`, `stopLoss`, `takeProfit1`, `takeProfit2`, `riskReward`, `timeframe`, `liquidity`, `suggestedSize`, `note`).
- **`AnalystPrompt`**: Powers the cycling question/answer pill on Screen 1.
- **`FloozChatMessage`**: Stores user and simulated analyst turns in the chat drawer.
- **`SimulatedTrade`**: Appended whenever the user clicks **Execute** (Screen 3) or **Buy / Sell** in `TokenSheet`, storing side, mock price, notional USD size, venue (`Hyperliquid`), and timestamp.

All persisted slices write safely inside `try/catch` blocks to `localStorage` under `flooz_crypto_app_v1`.

## Accessibility & Responsiveness

- **Keyboard:** `ArrowLeft` and `ArrowRight` switch screens; `Escape` closes active bottom sheets.
- **Reduced Motion:** `matchMedia('(prefers-reduced-motion: reduce)')` disables continuous floating keyframes, parallax offsets, and animated slide transitions.
- **Mobile Viewport:** Uses `100dvh` with `viewport-fit=cover` and CSS safe-area inset helpers (`safe-pt`, `safe-pb`).
