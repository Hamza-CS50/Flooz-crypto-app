# Contributing

Thanks for checking out **Flooz — Interactive Crypto Analyst**! Contributions that improve visual craft, swipe responsiveness, accessibility, or mock strategy data are welcome.

## Local Setup

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

## Before Opening a Pull Request

1. Create a focused branch (`feat/your-feature` or `fix/your-bug`).
2. Run type-checking and verify the production build:
   ```bash
   npm run lint
   npm run build
   ```
3. Check changes on both a narrow mobile viewport (`390×844`) and desktop (`1440×900`).
4. Respect `prefers-reduced-motion` when adding new CSS or JS animations.
5. Stick to compositor-only animations (`transform`, `opacity`) to keep swiping smooth on mobile devices.

## Adding a Mock Token or Analyst Prompt

- Add or edit tokens inside `TRENDING_TOKENS` in `src/data/floozData.ts`.
- Add its matching vector icon inside `TokenIcon` in `src/components/FloozPrimitives.tsx`.
- Update `ANALYST_PROMPTS` and `buildSimulatedReply()` in `src/data/floozData.ts` so the chat assistant responds cleanly to the new token symbol.

## Screenshots

Rendered screenshots live under `docs/screenshots/` and are embedded directly in `README.md` and `docs/PRODUCT.md`. When making visual updates, refresh the affected captures so documentation stays accurate.
