import { ArrowUpRight } from 'lucide-react';
import { FLOOZ_ASSETS, TRENDING_TOKENS } from '../../data/floozData';
import type { TokenSymbol } from '../../types/flooz';
import { TokenIcon } from '../FloozPrimitives';

interface Screen4TrendingProps {
  offset: number;
  reducedMotion: boolean;
  onSelectToken: (symbol: TokenSymbol) => void;
}

export function Screen4Trending({
  offset,
  reducedMotion,
  onSelectToken,
}: Screen4TrendingProps) {
  const m = reducedMotion ? 0 : offset;
  const absM = Math.min(1.5, Math.abs(m));

  return (
    <section
      className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between px-4 pt-[6.5vh] pb-[10.5vh]"
      aria-label="Screen 4: Explore Trending Tokens"
    >
      {/* Frosted glass trending tokens leaderboard */}
      <div
        className="relative z-20 frosted-token-panel rounded-[26px] p-2.5 space-y-2"
        style={{
          transform: `translate3d(${m * -44}px, ${absM * -8}px, 0) scale(${1 - Math.min(0.05, absM * 0.04)})`,
          willChange: 'transform',
        }}
      >
        {TRENDING_TOKENS.map((token) => (
          <button
            key={token.symbol}
            type="button"
            onClick={() => onSelectToken(token.symbol)}
            aria-label={`View ${token.name} strategy and simulated trade`}
            className="w-full min-h-[58px] px-3.5 py-2.5 rounded-[18px] bg-white/94 hover:bg-white shadow-[0_6px_16px_rgba(12,48,112,0.1)] flex items-center justify-between gap-2.5 text-left active:scale-[0.98] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
          >
            <div className="flex items-center gap-3 min-w-0">
              <TokenIcon symbol={token.symbol} size="md" />
              <div className="min-w-0">
                <p className="font-display font-bold text-[14.5px] text-neutral-900 leading-tight truncate">
                  {token.name}
                </p>
                <p className="text-[11px] text-neutral-500 tabular-nums mt-0.5 whitespace-nowrap">
                  Vol <span className="font-semibold text-neutral-700">{token.volume}</span>
                </p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <p className="inline-flex items-center justify-end gap-0.5 text-[12px] font-display font-semibold text-emerald-600 tabular-nums">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {token.changePct}
              </p>
              <p className="text-[11px] text-neutral-500 tabular-nums mt-0.5 whitespace-nowrap">
                MCap <span className="font-semibold text-neutral-700">{token.marketCap}</span>
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Bottom area: Bold Headline + glossy waving Maneki-neko lucky cat */}
      <div className="relative z-20 flex items-end justify-between pt-4">
        <div
          className="relative z-30 pb-1"
          style={{
            transform: `translate3d(${m * -30}px, ${absM * 14}px, 0)`,
            opacity: Math.max(0.25, 1 - absM * 0.65),
            willChange: 'transform, opacity',
          }}
        >
          <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-white meadow-heading-shadow text-[clamp(2.55rem,11.6vw,3.35rem)]">
            Explore
            <br />
            Trending
            <br />
            Tokens
          </h2>
        </div>

        {/* Waving ceramic Maneki-neko lucky cat sticker badge on grass meadow */}
        <div
          className="pointer-events-none absolute -right-1 bottom-1 z-20 w-[138px] h-[138px] sm:w-[152px] sm:h-[152px]"
          style={{
            transform: `translate3d(${m * -84}px, ${absM * 12}px, 0)`,
            willChange: 'transform',
          }}
        >
          <div className="anim-cat-wave w-full h-full rounded-full overflow-hidden bg-white ring-[4px] ring-white/95 shadow-[0_20px_34px_rgba(12,42,8,0.42)]">
            <img
              src={FLOOZ_ASSETS.luckyCat}
              alt="Lucky waving Maneki-neko cat"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover scale-105"
              draggable={false}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
