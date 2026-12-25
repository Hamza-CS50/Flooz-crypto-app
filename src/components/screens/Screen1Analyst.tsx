import { Sparkles } from 'lucide-react';
import { FLOOZ_ASSETS } from '../../data/floozData';
import type { AnalystPrompt } from '../../types/flooz';
import { StarburstSplash, TokenIcon } from '../FloozPrimitives';
import { KeyedCutout } from '../KeyedCutout';

interface Screen1AnalystProps {
  offset: number;
  prompt: AnalystPrompt;
  reducedMotion: boolean;
  onCyclePrompt: () => void;
  onOpenChat: () => void;
}

const BALLOON_HOLES: Array<[number, number]> = [
  [0.52, 0.28],
  [0.24, 0.64],
  [0.77, 0.7],
];

export function Screen1Analyst({
  offset,
  prompt,
  reducedMotion,
  onCyclePrompt,
  onOpenChat,
}: Screen1AnalystProps) {
  const m = reducedMotion ? 0 : offset;
  const absM = Math.min(1.5, Math.abs(m));

  const tokenName =
    prompt.token === 'BTC'
      ? 'Bitcoin'
      : prompt.token === 'SOL'
        ? 'Solana'
        : prompt.token === 'HYPE'
          ? 'Hyperliquid'
          : 'Pnut';

  return (
    <section
      className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between px-5 pt-[7.5vh] pb-[11.5vh]"
      aria-label="Screen 1: Meet Your CRYPTO Analyst"
    >
      {/* Top Headline + Puffy CRYPTO Balloon Typography */}
      <div className="relative flex flex-col items-center">
        <div
          className="relative z-20 w-full pl-1"
          style={{
            transform: `translate3d(${m * -28}px, ${absM * -8}px, 0)`,
            opacity: Math.max(0.2, 1 - absM * 0.65),
            willChange: 'transform, opacity',
          }}
        >
          <p
            aria-hidden="true"
            className="font-display font-extrabold tracking-[-0.04em] leading-none text-white/20 text-[clamp(2.35rem,10.5vw,3.1rem)] -mb-5 select-none"
          >
            Meet Your
          </p>
          <h1 className="font-display font-extrabold tracking-[-0.04em] leading-[0.95] text-white sky-heading-shadow text-[clamp(2.55rem,11.2vw,3.35rem)]">
            Meet Your
          </h1>
        </div>

        {/* Puffy inflatable 3D CRYPTO balloon artwork */}
        <div
          className="relative z-10 w-[108%] max-w-[395px] -mt-2 sm:-mt-3"
          style={{
            transform: `translate3d(${m * -56}px, ${absM * 8}px, 0) scale(${1 - Math.min(0.06, absM * 0.05)})`,
            willChange: 'transform',
          }}
        >
          <div className="anim-float-balloon">
            <KeyedCutout
              src={FLOOZ_ASSETS.cryptoBalloons}
              alt="CRYPTO inflatable balloon letters with Bitcoin coin"
              mode="sky-blue"
              tolerance={64}
              seedCenterHoles={BALLOON_HOLES}
              className="w-full h-auto drop-shadow-[0_22px_34px_rgba(4,42,102,0.34)]"
            />
          </div>

          {/* Crisp comic starburst flash overlapping right balloon edge */}
          <div
            className="pointer-events-none absolute -right-5 bottom-[12%] z-20"
            style={{
              transform: `translate3d(${m * -94}px, ${absM * -12}px, 0) rotate(${m * 16}deg)`,
              willChange: 'transform',
            }}
          >
            <StarburstSplash className="w-[104px] h-[104px] sm:w-[118px] sm:h-[118px] drop-shadow-[0_12px_20px_rgba(0,0,0,0.22)]" />
          </div>
        </div>

        {/* Bold white Analyst display label */}
        <div
          className="relative z-20 w-full -mt-7 sm:-mt-9 pl-1"
          style={{
            transform: `translate3d(${m * -36}px, ${absM * 6}px, 0)`,
            willChange: 'transform',
          }}
        >
          <p className="font-display font-extrabold tracking-[-0.04em] leading-none text-white meadow-heading-shadow text-[clamp(3.15rem,14vw,4.15rem)]">
            Analyst
          </p>
        </div>
      </div>

      {/* Bottom Interactive Prompt Chip + Frosted Glass Analyst Answer */}
      <div
        className="relative z-30 w-full space-y-2.5"
        style={{
          transform: `translate3d(${m * -68}px, ${absM * 16}px, 0)`,
          willChange: 'transform',
        }}
      >
        {/* Prompt pill — tap to cycle simulated analyst questions */}
        <div className="flex justify-center">
          <button
            type="button"
            onClick={onCyclePrompt}
            aria-label="Cycle analyst crypto question"
            className="min-h-[44px] px-5 py-2.5 rounded-full bg-white text-[#15171A] font-display font-semibold text-[15px] shadow-[0_12px_28px_rgba(0,30,10,0.22)] inline-flex items-center gap-2 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
          >
            <span>{prompt.question}</span>
            <TokenIcon symbol={prompt.token} size="sm" />
            <span>{tokenName}</span>
          </button>
        </div>

        {/* Frosted glass analyst response card */}
        <button
          type="button"
          onClick={onOpenChat}
          aria-label="Open full analyst chat"
          className="w-full text-left frosted-meadow-glass rounded-[20px] px-5 py-4 active:scale-[0.98] transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
        >
          <p className="font-display font-medium text-white text-[clamp(1.06rem,4.6vw,1.25rem)] leading-[1.3] tracking-[-0.015em] drop-shadow-sm">
            {prompt.answerLine1}
            <br />
            {prompt.answerLine2}
          </p>
        </button>

        {/* AI Confidence score line */}
        <div className="flex items-center justify-center pt-0.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/28 backdrop-blur-sm text-white shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-white/95" />
            <span className="text-[13px] font-medium text-white/95">
              AI Confidence score
            </span>
            <span className="font-display font-bold text-[13.5px] text-[#7CFC8E] tabular-nums">
              {prompt.confidence}/10
            </span>
            <span
              aria-hidden="true"
              className="w-1.5 h-3 rounded-full bg-[#38F86A]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
