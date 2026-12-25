import { Check, Plus, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PuffyArrowPillow } from '../FloozPrimitives';

interface Screen3TradeChatProps {
  offset: number;
  reducedMotion: boolean;
  onExecuteTrade: () => void;
  onAskQuestion: (text: string) => void;
  onOpenChat: () => void;
}

export function Screen3TradeChat({
  offset,
  reducedMotion,
  onExecuteTrade,
  onAskQuestion,
  onOpenChat,
}: Screen3TradeChatProps) {
  const [draft, setDraft] = useState('');
  const [executedFlash, setExecutedFlash] = useState(false);

  const m = reducedMotion ? 0 : offset;
  const absM = Math.min(1.5, Math.abs(m));

  const handleExecute = () => {
    onExecuteTrade();
    setExecutedFlash(true);
    window.setTimeout(() => setExecutedFlash(false), 1800);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) {
      onOpenChat();
      return;
    }
    onAskQuestion(text);
    setDraft('');
    onOpenChat();
  };

  return (
    <section
      className="relative w-full h-full overflow-hidden select-none flex flex-col justify-between px-4 pt-[6.5vh] pb-[10.5vh]"
      aria-label="Screen 3: Trade Right where You Chat"
    >
      {/* Headline with "Chat" inside crisp white speech bubble */}
      <div
        className="relative z-20 text-center"
        style={{
          transform: `translate3d(${m * -28}px, ${absM * -10}px, 0)`,
          opacity: Math.max(0.25, 1 - absM * 0.65),
          willChange: 'transform, opacity',
        }}
      >
        <h2 className="font-display font-extrabold tracking-[-0.04em] leading-[1.02] text-white sky-heading-shadow text-[clamp(2.35rem,10.6vw,3.1rem)]">
          <span className="block">Trade Right</span>
          <span className="block">where You</span>
        </h2>
        <div className="mt-1 inline-flex relative">
          <div className="relative rounded-full bg-white px-7 py-1.5 shadow-[0_14px_28px_rgba(4,54,122,0.28)]">
            <span className="font-display font-extrabold tracking-[-0.04em] text-[#1D8FFF] text-[clamp(2.35rem,10.6vw,3.1rem)] leading-none">
              Chat
            </span>
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-6 w-4 h-4 bg-white rotate-[28deg] rounded-[2px]"
            />
          </div>
        </div>
      </div>

      {/* Floating puffy blue-down arrow pillow on left */}
      <div
        className="pointer-events-none absolute -left-2 top-[34%] z-30"
        style={{
          transform: `translate3d(${m * -88}px, ${absM * -10}px, 0) rotate(${-14 + m * -10}deg)`,
          willChange: 'transform',
        }}
      >
        <div className="anim-float-balloon">
          <PuffyArrowPillow variant="blue-down" className="w-[86px] h-[86px] sm:w-[96px] sm:h-[96px]" />
        </div>
      </div>

      {/* Tilted Flooz Mini Phone wrapped in inflatable white/blue-confetti pillow frame */}
      <div
        className="relative z-20 mx-auto my-auto w-[80%] max-w-[292px]"
        style={{
          transform: `translate3d(${m * -44}px, ${absM * 12}px, 0) rotate(${-10 + m * -4}deg) scale(${1 - Math.min(0.05, absM * 0.04)})`,
          willChange: 'transform',
        }}
      >
        <div className="confetti-pillow-frame rounded-[44px] p-[18px]">
          <div className="relative z-10 rounded-[28px] bg-white overflow-hidden shadow-inner border border-neutral-100 flex flex-col">
            {/* Mini phone status & Flooz header */}
            <div className="px-4 pt-2.5 pb-1 flex items-center justify-between text-[10px] font-semibold text-neutral-800">
              <span>1:43</span>
              <span className="font-display font-bold text-[12px] inline-flex items-center gap-1">
                <svg viewBox="0 0 18 18" className="w-3.5 h-3.5" fill="none">
                  <path
                    d="M3 7h12M3 11h12M7 4l2 10M11 4l2 10"
                    stroke="#111827"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
                Flooz
              </span>
              <Plus className="w-3.5 h-3.5 text-neutral-600" />
            </div>

            {/* Compact strategy preview rows */}
            <div className="px-3.5 py-2 space-y-1.5 text-[10px] border-b border-neutral-100">
              <div className="flex justify-between text-neutral-500">
                <span>Direction</span>
                <span className="font-semibold text-emerald-600">Bullish</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Time Frame</span>
                <span className="font-semibold text-neutral-800">8h</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Liquidity</span>
                <span className="font-semibold text-neutral-800">High</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Risk / Reward</span>
                <span className="font-semibold text-neutral-800 tabular-nums">1:3</span>
              </div>
            </div>

            {/* Ready to execute this trade? card */}
            <div className="px-3.5 py-3 space-y-2.5">
              <div>
                <p className="font-display font-bold text-[13px] text-neutral-900 leading-tight">
                  Ready to execute this trade?
                </p>
                <p className="mt-1 text-[10px] text-neutral-500 leading-snug">
                  Our AI agent will auto-fill everything, you review and confirm.
                </p>
              </div>

              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleExecute}
                  className="min-h-[36px] px-4 rounded-full bg-[#00C896] hover:bg-[#00b588] text-white font-display font-semibold text-[11.5px] shadow-[0_8px_18px_rgba(0,200,150,0.34)] active:scale-95 transition-transform cursor-pointer inline-flex items-center gap-1 whitespace-nowrap"
                >
                  {executedFlash ? (
                    <>
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      Executed
                    </>
                  ) : (
                    'Execute'
                  )}
                </button>
                <span className="text-[8.5px] text-neutral-400 font-medium text-right leading-tight">
                  Powered by
                  <br />
                  <span className="text-neutral-600 font-semibold">Hyperliquid</span>
                </span>
              </div>
            </div>

            {/* Working "Ask anything" chat input inside mini phone */}
            <form
              onSubmit={handleSubmit}
              className="px-2.5 pb-2.5 pt-1 flex items-center gap-1.5"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask anything"
                aria-label="Ask Flooz analyst anything"
                className="flex-1 min-w-0 h-8 px-3 rounded-full bg-neutral-100 text-[10.5px] text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="w-8 h-8 rounded-full bg-neutral-900 text-white flex items-center justify-center shrink-0 active:scale-95 transition-transform cursor-pointer"
              >
                <Send className="w-3 h-3" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Floating puffy red-up arrow pillow on right */}
      <div
        className="pointer-events-none absolute -right-5 top-[53%] z-30"
        style={{
          transform: `translate3d(${m * -98}px, ${absM * 8}px, 0) rotate(${12 + m * 14}deg)`,
          willChange: 'transform',
        }}
      >
        <div className="anim-float-balloon-alt">
          <PuffyArrowPillow variant="red-up" className="w-[82px] h-[82px] sm:w-[92px] sm:h-[92px]" />
        </div>
      </div>

      {/* Floating puffy green-right arrow pillow at bottom */}
      <div
        className="pointer-events-none absolute right-[24%] bottom-[6.5%] z-20"
        style={{
          transform: `translate3d(${m * -112}px, ${absM * 16}px, 0) rotate(${-10 + m * -8}deg)`,
          willChange: 'transform',
        }}
      >
        <div className="anim-float-coin">
          <PuffyArrowPillow variant="green-right" className="w-[86px] h-[86px] sm:w-[96px] sm:h-[96px]" />
        </div>
      </div>
    </section>
  );
}
