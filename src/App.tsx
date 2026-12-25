import {
  ChevronLeft,
  ChevronRight,
  History,
  MessageCircle,
} from 'lucide-react';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from 'react';
import { ChartSheet } from './components/drawers/ChartSheet';
import { FloozChatSheet } from './components/drawers/FloozChatSheet';
import { TokenSheet } from './components/drawers/TokenSheet';
import { TradesSheet } from './components/drawers/TradesSheet';
import { Screen1Analyst } from './components/screens/Screen1Analyst';
import { Screen2Strategies } from './components/screens/Screen2Strategies';
import { Screen3TradeChat } from './components/screens/Screen3TradeChat';
import { Screen4Trending } from './components/screens/Screen4Trending';
import {
  ANALYST_PROMPTS,
  buildSimulatedReply,
  DEFAULT_FLOOZ_STATE,
  FLOOZ_ASSETS,
  FLOOZ_SCREENS,
  FLOOZ_STORAGE_KEY,
  TRENDING_TOKENS,
} from './data/floozData';
import type {
  ActiveSheet,
  FloozPersistedState,
  SimulatedTrade,
  TokenSymbol,
  TrendingToken,
} from './types/flooz';

function loadState(): FloozPersistedState {
  try {
    const raw = window.localStorage.getItem(FLOOZ_STORAGE_KEY);
    if (!raw) return DEFAULT_FLOOZ_STATE;
    const parsed = JSON.parse(raw) as Partial<FloozPersistedState>;
    return {
      ...DEFAULT_FLOOZ_STATE,
      ...parsed,
      chatMessages: Array.isArray(parsed.chatMessages)
        ? parsed.chatMessages
        : DEFAULT_FLOOZ_STATE.chatMessages,
      executedTrades: Array.isArray(parsed.executedTrades)
        ? parsed.executedTrades
        : DEFAULT_FLOOZ_STATE.executedTrades,
    };
  } catch {
    return DEFAULT_FLOOZ_STATE;
  }
}

export default function App() {
  const [store, setStore] = useState<FloozPersistedState>(() => loadState());
  const [currentPage, setCurrentPage] = useState(0);
  const [dragFraction, setDragFraction] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    lastX: number;
    lastTime: number;
    velocityX: number;
    axis: 'none' | 'x' | 'y';
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    lastX: 0,
    lastTime: 0,
    velocityX: 0,
    axis: 'none',
  });
  const wheelLockRef = useRef(0);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(FLOOZ_STORAGE_KEY, JSON.stringify(store));
    } catch {
      // Ignore storage quota issues
    }
  }, [store]);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2400);
  }, []);

  const goToPage = useCallback((index: number) => {
    setCurrentPage(Math.max(0, Math.min(FLOOZ_SCREENS.length - 1, index)));
    setDragFraction(0);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeSheet) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')
      ) {
        return;
      }
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        goToPage(currentPage + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goToPage(currentPage - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeSheet, currentPage, goToPage]);

  const handleCyclePrompt = useCallback(() => {
    setStore((prev) => ({
      ...prev,
      promptIndex: (prev.promptIndex + 1) % ANALYST_PROMPTS.length,
    }));
  }, []);

  const handleSendChat = useCallback((text: string) => {
    const now = new Date().toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });
    const reply = buildSimulatedReply(text);
    setStore((prev) => ({
      ...prev,
      chatMessages: [
        ...prev.chatMessages,
        {
          id: `u-${Date.now()}`,
          sender: 'user',
          text,
          timestamp: now,
        },
      ],
    }));
    window.setTimeout(() => {
      setStore((prev) => ({
        ...prev,
        chatMessages: [
          ...prev.chatMessages,
          {
            id: `a-${Date.now()}`,
            sender: 'assistant',
            text: reply,
            timestamp: new Date().toLocaleTimeString([], {
              hour: 'numeric',
              minute: '2-digit',
            }),
          },
        ],
      }));
    }, 450);
  }, []);

  const handleExecuteTrade = useCallback(
    (token: TrendingToken, side: 'Buy' | 'Sell', amountUsd: number) => {
      const trade: SimulatedTrade = {
        id: `tr-${Date.now()}`,
        symbol: token.symbol,
        name: token.name,
        side,
        priceDisplay: token.priceDisplay,
        amountUsd,
        venue: 'Hyperliquid',
        timestamp: new Date().toLocaleTimeString([], {
          hour: 'numeric',
          minute: '2-digit',
        }),
      };
      setStore((prev) => ({
        ...prev,
        selectedToken: token.symbol,
        executedTrades: [trade, ...prev.executedTrades],
      }));
      showToast(`Simulated ${side} $${amountUsd} ${token.symbol} on Hyperliquid`);
    },
    [showToast]
  );

  const handleExecuteDefaultSol = useCallback(() => {
    const sol = TRENDING_TOKENS.find((t) => t.symbol === 'SOL')!;
    handleExecuteTrade(sol, 'Buy', 250);
  }, [handleExecuteTrade]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    const target = e.target as HTMLElement | null;
    if (target && target.closest('button, input, textarea, [data-no-swipe]')) {
      return;
    }
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0,
      axis: 'none',
    };
    setIsDragging(false);
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== e.pointerId) return;

    const dx = e.clientX - drag.startX;
    const dy = e.clientY - drag.startY;

    if (drag.axis === 'none') {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dx) >= Math.abs(dy)) {
        drag.axis = 'x';
        setIsDragging(true);
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } else {
        drag.axis = 'y';
        return;
      }
    }

    if (drag.axis !== 'x') return;

    const width = stageRef.current?.clientWidth || window.innerWidth || 390;
    const now = performance.now();
    const dt = Math.max(1, now - drag.lastTime);
    drag.velocityX = (e.clientX - drag.lastX) / dt;
    drag.lastX = e.clientX;
    drag.lastTime = now;

    let frac = -dx / width;
    if (currentPage === 0 && frac < 0) frac *= 0.28;
    if (currentPage === FLOOZ_SCREENS.length - 1 && frac > 0) frac *= 0.28;
    setDragFraction(Math.max(-1.05, Math.min(1.05, frac)));
  };

  const finishDrag = (e: ReactPointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (drag.pointerId !== e.pointerId) return;

    if (drag.axis === 'x') {
      const width = stageRef.current?.clientWidth || window.innerWidth || 390;
      const dx = e.clientX - drag.startX;
      const movedFrac = -dx / width;
      const flickLeft = drag.velocityX < -0.35;
      const flickRight = drag.velocityX > 0.35;

      let next = currentPage;
      if ((movedFrac > 0.18 || flickLeft) && currentPage < FLOOZ_SCREENS.length - 1) {
        next = currentPage + 1;
      } else if ((movedFrac < -0.18 || flickRight) && currentPage > 0) {
        next = currentPage - 1;
      }
      setCurrentPage(next);
    }

    dragRef.current.pointerId = null;
    dragRef.current.axis = 'none';
    setIsDragging(false);
    setDragFraction(0);
  };

  const onWheel = (e: ReactWheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 18) {
      return;
    }
    const now = performance.now();
    if (now - wheelLockRef.current < 420) return;
    wheelLockRef.current = now;
    goToPage(e.deltaX > 0 ? currentPage + 1 : currentPage - 1);
  };

  const activeFloatPos = currentPage + dragFraction;
  const activePrompt = ANALYST_PROMPTS[store.promptIndex % ANALYST_PROMPTS.length];

  const sheetToken = useMemo(() => {
    if (activeSheet?.type !== 'token') return null;
    return TRENDING_TOKENS.find((t) => t.symbol === activeSheet.symbol) ?? null;
  }, [activeSheet]);

  // Continuous panoramic sky-meadow offset (0% -> -52% across the 4 screens)
  const panoramaPct = (activeFloatPos / (FLOOZ_SCREENS.length - 1)) * 52;

  return (
    <div className="min-h-[100dvh] w-full bg-[#DCEEFF] lg:flex lg:items-center lg:justify-center lg:gap-10 lg:px-10 lg:py-6 overflow-hidden">
      {/* Desktop Left Rail: 4-Screen Quick Switcher */}
      <aside className="hidden lg:flex flex-col w-[224px] shrink-0 space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-[14px] bg-white shadow-sm flex items-center justify-center">
            <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
              <path
                d="M4 9h16M4 15h16M9 5l3 14M14 5l3 14"
                stroke="#111827"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="font-display font-extrabold text-[21px] tracking-[-0.03em] text-neutral-900">
            Flooz
          </span>
        </div>

        <nav className="space-y-1.5" aria-label="App screens">
          {FLOOZ_SCREENS.map((screen) => {
            const active = screen.index === currentPage;
            return (
              <button
                key={screen.index}
                type="button"
                onClick={() => goToPage(screen.index)}
                className={`w-full px-3.5 py-2.5 rounded-xl flex items-center gap-2.5 text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-[#1D8FFF] text-white shadow-sm'
                    : 'text-neutral-700 hover:bg-white/80 hover:text-neutral-950'
                }`}
              >
                <span
                  className={`font-mono text-[11px] ${
                    active ? 'text-white/80' : 'text-neutral-400'
                  }`}
                >
                  {screen.label}
                </span>
                <span className="font-display font-semibold text-[13.5px]">
                  {screen.shortTitle}
                </span>
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={currentPage === 0}
            onClick={() => goToPage(currentPage - 1)}
            className="flex-1 min-h-[40px] rounded-xl bg-white hover:bg-neutral-50 text-neutral-800 border border-sky-200/80 flex items-center justify-center gap-1 text-[13px] font-medium disabled:opacity-35 cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>
          <button
            type="button"
            disabled={currentPage === FLOOZ_SCREENS.length - 1}
            onClick={() => goToPage(currentPage + 1)}
            className="flex-1 min-h-[40px] rounded-xl bg-white hover:bg-neutral-50 text-neutral-800 border border-sky-200/80 flex items-center justify-center gap-1 text-[13px] font-medium disabled:opacity-35 cursor-pointer transition-colors"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <p className="text-[12px] text-neutral-600 leading-relaxed">
          Swipe, drag, or press ← / → to glide across the sunlit meadow.
        </p>
      </aside>

      {/* Center Interactive Phone Viewport — Edge-to-edge full screen on mobile! */}
      <main
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        onWheel={onWheel}
        className="relative w-full h-[100dvh] lg:w-[min(395px,42vh)] lg:h-[min(856px,92dvh)] lg:min-w-[360px] lg:rounded-[44px] lg:shadow-[0_36px_84px_rgba(8,46,112,0.3)] lg:ring-[8px] lg:ring-[#12161E] overflow-hidden shrink-0 cursor-grab active:cursor-grabbing bg-[#1D90F8]"
      >
        {/* Continuous Panoramic Sky & Daisy Meadow Backdrop (0.35× parallax!) */}
        <div
          className="pointer-events-none absolute inset-y-0 left-0 w-[235%] h-full"
          style={{
            transform: `translate3d(${reducedMotion ? 0 : -panoramaPct}%, 0, 0)`,
            transition:
              isDragging || reducedMotion
                ? 'none'
                : 'transform 620ms cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'transform',
          }}
          aria-hidden="true"
        >
          <img
            src={FLOOZ_ASSETS.meadowBackdrop}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-bottom select-none"
            draggable={false}
          />
          {/* Subtle upper sky tint for crisp headline contrast */}
          <div className="absolute inset-0 bg-gradient-to-b from-[#1686F6]/38 via-transparent to-[#1B3A08]/26" />
        </div>

        {/* 4-Screen Horizontal Swipe Track with Layered Parallax */}
        <div
          className="relative z-10 w-full h-full flex"
          style={{
            transform: `translate3d(${-activeFloatPos * 100}%, 0, 0)`,
            transition:
              isDragging || reducedMotion
                ? 'none'
                : 'transform 540ms cubic-bezier(0.22, 1, 0.36, 1)',
            willChange: 'transform',
          }}
        >
          <div className="w-full h-full shrink-0">
            <Screen1Analyst
              offset={0 - activeFloatPos}
              prompt={activePrompt}
              reducedMotion={reducedMotion}
              onCyclePrompt={handleCyclePrompt}
              onOpenChat={() => setActiveSheet({ type: 'chat' })}
            />
          </div>

          <div className="w-full h-full shrink-0">
            <Screen2Strategies
              offset={1 - activeFloatPos}
              reducedMotion={reducedMotion}
              onOpenChart={() => setActiveSheet({ type: 'chart' })}
              onOpenSolanaSheet={() =>
                setActiveSheet({ type: 'token', symbol: 'SOL' })
              }
            />
          </div>

          <div className="w-full h-full shrink-0">
            <Screen3TradeChat
              offset={2 - activeFloatPos}
              reducedMotion={reducedMotion}
              onExecuteTrade={handleExecuteDefaultSol}
              onAskQuestion={handleSendChat}
              onOpenChat={() => setActiveSheet({ type: 'chat' })}
            />
          </div>

          <div className="w-full h-full shrink-0">
            <Screen4Trending
              offset={3 - activeFloatPos}
              reducedMotion={reducedMotion}
              onSelectToken={(symbol: TokenSymbol) =>
                setActiveSheet({ type: 'token', symbol })
              }
            />
          </div>
        </div>

        {/* Transient inline toast */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="pointer-events-none fixed lg:absolute top-5 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-neutral-950/90 text-white text-[12.5px] font-medium backdrop-blur-md shadow-xl border border-white/15 whitespace-nowrap anim-fade-in"
          >
            {toast}
          </div>
        )}

        {/* Compact Thumb-Zone Bottom Controls (< 9% viewport height) */}
        <div
          data-no-swipe
          className="absolute inset-x-0 bottom-0 z-30 px-4 pb-3 pt-2 safe-pb flex items-center justify-between gap-2 pointer-events-none"
        >
          <button
            type="button"
            onClick={() => setActiveSheet({ type: 'chat' })}
            aria-label="Open Flooz analyst chat"
            className="pointer-events-auto min-h-[38px] px-3 rounded-full bg-white/90 hover:bg-white text-neutral-900 border border-white/70 backdrop-blur-md text-[11.5px] font-display font-semibold inline-flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#1D8FFF]" />
            <span>Chat</span>
          </button>

          <div
            className="pointer-events-auto flex items-center gap-1.5 px-2.5 py-2 rounded-full bg-black/35 border border-white/25 backdrop-blur-md"
            role="tablist"
            aria-label="Page navigation"
          >
            {FLOOZ_SCREENS.map((screen) => {
              const active = screen.index === currentPage;
              return (
                <button
                  key={screen.index}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Go to page ${screen.index + 1}: ${screen.shortTitle}`}
                  onClick={() => goToPage(screen.index)}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    active
                      ? 'w-5 bg-white'
                      : 'w-1.5 bg-white/45 hover:bg-white/75'
                  }`}
                />
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setActiveSheet({ type: 'trades' })}
            aria-label="View simulated Hyperliquid trades"
            className="pointer-events-auto min-h-[38px] px-3 rounded-full bg-white/90 hover:bg-white text-neutral-900 border border-white/70 backdrop-blur-md text-[11.5px] font-display font-semibold inline-flex items-center gap-1.5 shadow-md active:scale-95 transition-all cursor-pointer tabular-nums"
          >
            <History className="w-3.5 h-3.5 text-[#00C896]" />
            <span>Orders{store.executedTrades.length > 0 ? ` (${store.executedTrades.length})` : ''}</span>
          </button>
        </div>
      </main>

      {/* Desktop Right Rail: Live Simulated Controls */}
      <aside className="hidden lg:flex flex-col w-[264px] shrink-0 space-y-4">
        <div className="p-5 rounded-3xl bg-white shadow-sm border border-sky-200/70 space-y-3.5">
          <p className="text-[12px] font-medium text-neutral-500">
            Simulated Analyst
          </p>
          <p className="font-display font-bold text-[16px] text-neutral-900 leading-snug">
            {activePrompt.question}{' '}
            {activePrompt.token}
          </p>
          <p className="text-[13px] text-neutral-600 leading-relaxed">
            {activePrompt.answerLine1} {activePrompt.answerLine2}
          </p>
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={handleCyclePrompt}
              className="flex-1 min-h-[40px] rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-900 font-display font-semibold text-[12.5px] cursor-pointer transition-colors"
            >
              Next Prompt
            </button>
            <button
              type="button"
              onClick={() => setActiveSheet({ type: 'chat' })}
              className="flex-1 min-h-[40px] rounded-xl bg-[#1D8FFF] hover:bg-[#107de8] text-white font-display font-semibold text-[12.5px] cursor-pointer transition-colors"
            >
              Open Chat
            </button>
          </div>
        </div>

        <div className="p-5 rounded-3xl bg-white shadow-sm border border-sky-200/70 space-y-3">
          <div className="flex items-center justify-between">
            <p className="text-[12px] font-medium text-neutral-500">
              Hyperliquid Ledger
            </p>
            <span className="font-mono text-[12px] text-neutral-500 tabular-nums">
              {store.executedTrades.length} fills
            </span>
          </div>
          <button
            type="button"
            onClick={handleExecuteDefaultSol}
            className="w-full min-h-[44px] rounded-xl bg-[#00C896] hover:bg-[#00b588] text-white font-display font-semibold text-[13.5px] active:scale-[0.98] transition-transform cursor-pointer"
          >
            Simulate Buy $250 SOL
          </button>
          <button
            type="button"
            onClick={() => setActiveSheet({ type: 'trades' })}
            className="w-full min-h-[40px] rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-800 font-display font-semibold text-[13px] cursor-pointer transition-colors"
          >
            View Order History
          </button>
        </div>
      </aside>

      {/* Interactive Bottom Sheets */}
      <TokenSheet
        open={activeSheet?.type === 'token'}
        onClose={() => setActiveSheet(null)}
        token={sheetToken}
        onExecute={handleExecuteTrade}
      />

      <ChartSheet
        open={activeSheet?.type === 'chart'}
        onClose={() => setActiveSheet(null)}
      />

      <FloozChatSheet
        open={activeSheet?.type === 'chat'}
        onClose={() => setActiveSheet(null)}
        messages={store.chatMessages}
        onSendMessage={handleSendChat}
        onExecuteSolana={handleExecuteDefaultSol}
      />

      <TradesSheet
        open={activeSheet?.type === 'trades'}
        onClose={() => setActiveSheet(null)}
        trades={store.executedTrades}
        onClearTrades={() => {
          setStore((prev) => ({ ...prev, executedTrades: [] }));
          showToast('Cleared simulated trade history');
        }}
      />
    </div>
  );
}
