import { ArrowUpRight, Asterisk, CheckCircle2, Menu } from 'lucide-react';
import { useState } from 'react';
import { FLOOZ_ASSETS, TRENDING_TOKENS } from '../../data/floozData';
import { MiniChartCard } from '../FloozPrimitives';
import { KeyedCutout } from '../KeyedCutout';

interface Screen2StrategiesProps {
  offset: number;
  reducedMotion: boolean;
  onOpenChart: () => void;
  onOpenSolanaSheet: () => void;
}

export function Screen2Strategies({
  offset,
  reducedMotion,
  onOpenChart,
  onOpenSolanaSheet,
}: Screen2StrategiesProps) {
  const [tab, setTab] = useState<'strategy' | 'additional'>('strategy');
  const sol = TRENDING_TOKENS.find((t) => t.symbol === 'SOL')!;
  const m = reducedMotion ? 0 : offset;
  const absM = Math.min(1.5, Math.abs(m));

  return (
    <section
      className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between px-4 pt-[5.5vh] pb-[11vh]"
      aria-label="Screen 2: Strategies Made For You"
    >
      {/* Center tilted app card housing the chart thumbnail + Solana strategy */}
      <div
        className="relative z-20 mx-auto w-full max-w-[336px] flex-1 max-h-[455px] flex flex-col"
        style={{
          transform: `translate3d(${m * -42}px, ${absM * 10}px, 0) rotate(${m * -2.5}deg) scale(${1 - Math.min(0.05, absM * 0.04)})`,
          willChange: 'transform',
        }}
      >
        <div className="relative w-full h-full rounded-[32px] bg-white shadow-[0_26px_54px_rgba(6,38,94,0.34)] border-[4px] border-white/85 flex flex-col overflow-visible">
          {/* Mini top bar */}
          <div className="px-4 pt-3.5 pb-1 flex items-center justify-between text-neutral-700">
            <Menu className="w-4 h-4" />
            <span className="font-mono text-[10px] font-medium text-neutral-400">
              IMG_1992.JPG
            </span>
          </div>

          {/* Floating dark candlestick chart card overlapping top-right */}
          <div
            className="absolute -right-2 -top-4 z-30"
            style={{
              transform: `translate3d(${m * -72}px, ${absM * -8}px, 0) rotate(${4 + m * 5}deg)`,
              willChange: 'transform',
            }}
          >
            <MiniChartCard onClick={onOpenChart} />
          </div>

          {/* Blue user chat prompt pill */}
          <div className="mt-14 px-4 flex justify-end">
            <div className="rounded-full bg-[#1C7BF6] text-white font-display font-medium text-[12px] px-4 py-1.5 shadow-sm">
              Should I sell?
            </div>
          </div>

          {/* Solana summary header + floating 3D Solana coin */}
          <div className="relative mt-3 mx-3 rounded-[20px] bg-neutral-50/90 border border-neutral-100 p-3.5 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-12 h-12 -ml-7 shrink-0 anim-float-coin">
                <KeyedCutout
                  src={FLOOZ_ASSETS.solanaCoin}
                  alt="3D Solana coin"
                  mode="white"
                  className="w-full h-full object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.28)]"
                />
              </div>
              <div className="min-w-0">
                <p className="font-display font-bold text-[15px] text-neutral-900 leading-tight">
                  Solana
                </p>
                <p className="text-[12px] text-neutral-500 tabular-nums mt-0.5">
                  $196.42{' '}
                  <span className="text-emerald-600 font-semibold">▲ 1.98%</span>
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenSolanaSheet}
              className="px-3 py-1 rounded-full bg-white border border-emerald-500 text-emerald-600 font-display font-semibold text-[11.5px] shrink-0 cursor-pointer hover:bg-emerald-50 transition-colors"
            >
              Bullish
            </button>
          </div>

          {/* Strategy / Additional interactive tabs */}
          <div className="px-5 pt-3 flex items-center gap-5 border-b border-neutral-100">
            <button
              type="button"
              onClick={() => setTab('strategy')}
              className={`pb-2 text-[12.5px] font-display font-semibold border-b-2 transition-colors cursor-pointer ${
                tab === 'strategy'
                  ? 'border-neutral-900 text-neutral-900'
                  : 'border-transparent text-neutral-400 hover:text-neutral-700'
              }`}
            >
              Strategy
            </button>
            <button
              type="button"
              onClick={() => setTab('additional')}
              className={`pb-2 text-[12.5px] font-display font-semibold border-b-2 transition-colors cursor-pointer ${
                tab === 'additional'
                  ? 'border-neutral-900 text-neutral-900'
                  : 'border-transparent text-neutral-400 hover:text-neutral-700'
              }`}
            >
              Additional
            </button>
          </div>

          {/* Tab content rows */}
          {tab === 'strategy' ? (
            <div className="px-5 py-2.5 flex-1 flex flex-col justify-between divide-y divide-neutral-100">
              <div className="py-1.5 flex items-center justify-between">
                <div>
                  <p className="font-display font-bold text-[13.5px] text-emerald-600">
                    Buy
                  </p>
                  <p className="text-[11px] text-neutral-500">Verdict</p>
                </div>
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              </div>

              <div className="py-1.5 flex items-center justify-between">
                <div>
                  <p className="font-display font-semibold text-[13px] text-neutral-900 tabular-nums">
                    At <span className="text-red-500">$191.74</span> price
                  </p>
                  <p className="text-[11px] text-neutral-500">Stop loss</p>
                </div>
                <span className="w-5 h-5 rounded-full bg-red-50 text-red-500 flex items-center justify-center shrink-0">
                  <Asterisk className="w-3.5 h-3.5 stroke-[2.5]" />
                </span>
              </div>

              <div className="py-1.5 flex items-center justify-between">
                <div>
                  <p className="font-display font-semibold text-[13px] text-neutral-900 tabular-nums">
                    At <span className="text-emerald-600">$198.76</span> price
                  </p>
                  <p className="text-[11px] text-neutral-500">Take 20% profit</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-emerald-600 shrink-0" />
              </div>

              <div className="py-1.5 flex items-center justify-between">
                <div>
                  <p className="font-display font-semibold text-[13px] text-neutral-900 tabular-nums">
                    At <span className="text-emerald-600">$203.44</span> price
                  </p>
                  <p className="text-[11px] text-neutral-500">Take 50% profit</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-emerald-600 shrink-0" />
              </div>
            </div>
          ) : (
            <div className="px-5 py-3 flex-1 flex flex-col justify-between divide-y divide-neutral-100">
              <div className="py-2 flex items-center justify-between text-[13px]">
                <span className="text-neutral-500">Risk / Reward</span>
                <span className="font-display font-bold text-neutral-900 tabular-nums">
                  {sol.strategy.riskReward}
                </span>
              </div>
              <div className="py-2 flex items-center justify-between text-[13px]">
                <span className="text-neutral-500">Time Frame</span>
                <span className="font-display font-bold text-neutral-900">
                  {sol.strategy.timeframe}
                </span>
              </div>
              <div className="py-2 flex items-center justify-between text-[13px]">
                <span className="text-neutral-500">Liquidity</span>
                <span className="font-display font-bold text-emerald-600">
                  {sol.strategy.liquidity}
                </span>
              </div>
              <div className="py-2 flex items-center justify-between text-[13px]">
                <span className="text-neutral-500">Suggested Size</span>
                <span className="font-display font-bold text-neutral-900">
                  {sol.strategy.suggestedSize}
                </span>
              </div>
            </div>
          )}

          {/* Giant glossy blue 3D Ethereum coin overlapping lower-right card edge */}
          <div
            className="pointer-events-none absolute -right-4 -bottom-14 z-30 w-[132px] h-[132px] sm:w-[144px] sm:h-[144px]"
            style={{
              transform: `translate3d(${m * -86}px, ${absM * -12}px, 0) rotate(${m * 14}deg)`,
              willChange: 'transform',
            }}
          >
            <div className="anim-float-balloon-alt">
              <KeyedCutout
                src={FLOOZ_ASSETS.ethCoin}
                alt="3D cobalt sapphire Ethereum coin"
                mode="white"
                className="w-full h-full object-contain drop-shadow-[0_22px_32px_rgba(4,24,78,0.45)]"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bold headline */}
      <div
        className="relative z-20 text-center pt-12"
        style={{
          transform: `translate3d(${m * -28}px, ${absM * 12}px, 0)`,
          opacity: Math.max(0.25, 1 - absM * 0.65),
          willChange: 'transform, opacity',
        }}
      >
        <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[0.98] text-white meadow-heading-shadow text-[clamp(2.65rem,12vw,3.55rem)]">
          Strategies
          <br />
          Made For
          <br />
          You
        </h2>
      </div>
    </section>
  );
}
