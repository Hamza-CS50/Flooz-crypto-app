import type { TokenSymbol } from '../types/flooz';

interface TokenIconProps {
  symbol: TokenSymbol;
  size?: 'sm' | 'md' | 'lg';
}

export function TokenIcon({ symbol, size = 'md' }: TokenIconProps) {
  const dim =
    size === 'sm'
      ? 'w-5 h-5 text-[11px]'
      : size === 'lg'
        ? 'w-12 h-12 text-[22px]'
        : 'w-10 h-10 text-[17px]';
  const pad = size === 'sm' ? 'p-1' : size === 'lg' ? 'p-2.5' : 'p-2';

  if (symbol === 'BTC') {
    return (
      <div
        className={`${dim} rounded-full bg-[#F7931A] text-white flex items-center justify-center font-display font-bold shadow-sm shrink-0`}
        aria-hidden="true"
      >
        ₿
      </div>
    );
  }

  if (symbol === 'SOL') {
    return (
      <div
        className={`${dim} ${pad} rounded-full bg-[#090A0D] flex items-center justify-center shadow-sm shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="w-full h-full shrink-0" fill="none">
          <path d="M4.5 7.5h12.5l2.5-2.5H7L4.5 7.5z" fill="#FFFFFF" />
          <path d="M4.5 13.2h12.5l2.5-2.5H7l-2.5 2.5z" fill="#FFFFFF" />
          <path d="M7 19h12.5l-2.5-2.5H4.5L7 19z" fill="#FFFFFF" />
        </svg>
      </div>
    );
  }

  if (symbol === 'HYPE') {
    return (
      <div
        className={`${dim} ${pad} rounded-full bg-[#A8F3E8] flex items-center justify-center shadow-sm shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 20" className="w-full h-full shrink-0" fill="#0B1E1D">
          <path d="M7 17c-3.8 0-6-2.9-6-7s2.2-7 6-7c2.4 0 4 1.3 5.2 2.8.8 1 1.6 1 2.4 0C15.8 4.3 17.6 3 20 3c4 0 7 3 7 7s-3 7-7 7c-2.6 0-4.4-1.3-5.6-2.8-.8-1-1.6-1-2.4 0C10.8 15.7 9.2 17 7 17z" />
        </svg>
      </div>
    );
  }

  if (symbol === 'PUMP') {
    return (
      <div
        className={`${dim} ${pad} rounded-full bg-white border border-neutral-200/80 flex items-center justify-center shadow-sm shrink-0`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 28 28" className="w-full h-full shrink-0">
          <g transform="rotate(-42 14 14)">
            <rect
              x="3"
              y="8.5"
              width="22"
              height="11"
              rx="5.5"
              fill="#FFFFFF"
              stroke="#1E293B"
              strokeWidth="1.6"
            />
            <path
              d="M14 8.5h5.5a5.5 5.5 0 0 1 0 11H14v-11z"
              fill="#35D07F"
              stroke="#1E293B"
              strokeWidth="1.6"
            />
          </g>
        </svg>
      </div>
    );
  }

  // PNUT
  return (
    <div
      className={`${dim} rounded-full bg-gradient-to-br from-[#FDE68A] via-[#D97706] to-[#78350F] flex items-center justify-center shadow-sm shrink-0 text-white font-display font-bold`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" className="w-[62%] h-[62%]" fill="#FFFBEB">
        <path d="M12 4c-2.6 0-4.5 1.8-4.5 4.2 0 1.2.5 2.1.8 2.8-.9 1.1-1.8 2.6-1.8 4.4C6.5 18.4 9 20.5 12 20.5s5.5-2.1 5.5-5.1c0-1.8-.9-3.3-1.8-4.4.3-.7.8-1.6.8-2.8C16.5 5.8 14.6 4 12 4z" />
      </svg>
    </div>
  );
}

interface PuffyArrowProps {
  variant: 'blue-down' | 'red-up' | 'green-right';
  className?: string;
}

/**
 * Glossy inflatable 3D vinyl arrow pillows matching Screen 3 verbatim.
 */
export function PuffyArrowPillow({
  variant,
  className = 'w-24 h-24',
}: PuffyArrowProps) {
  const palette =
    variant === 'blue-down'
      ? { c1: '#53C7FF', c2: '#0B7DE8', c3: '#0748A8', rot: 90 }
      : variant === 'red-up'
        ? { c1: '#FF6B6B', c2: '#EA1D1D', c3: '#8F0707', rot: -48 }
        : { c1: '#6CFF7A', c2: '#18C42F', c3: '#066B14', rot: 0 };

  const gradId = `puffy-arr-${variant}`;

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={gradId} cx="32%" cy="24%" r="78%">
          <stop offset="0%" stopColor={palette.c1} />
          <stop offset="56%" stopColor={palette.c2} />
          <stop offset="100%" stopColor={palette.c3} />
        </radialGradient>
        <filter
          id={`puffy-shadow-${variant}`}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
        >
          <feDropShadow
            dx="0"
            dy="14"
            stdDeviation="10"
            floodColor="#062244"
            floodOpacity="0.32"
          />
        </filter>
      </defs>
      <g filter={`url(#puffy-shadow-${variant})`}>
        <rect
          x="14"
          y="14"
          width="92"
          height="92"
          rx="26"
          fill={`url(#${gradId})`}
        />
        {/* Glossy pillow specular rim */}
        <path
          d="M28 36C42 20 76 19 92 31C76 26 46 27 28 36Z"
          fill="#FFFFFF"
          fillOpacity="0.48"
        />
        <ellipse
          cx="42"
          cy="34"
          rx="16"
          ry="7"
          transform="rotate(-14 42 34)"
          fill="#FFFFFF"
          fillOpacity="0.28"
        />
        {/* Bold rounded arrow */}
        <g transform={`rotate(${palette.rot} 60 60)`}>
          <path
            d="M36 60H80M80 60L62 42M80 60L62 78"
            stroke="#FFFFFF"
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  );
}

/**
 * Crisp white comic starburst splash from Screen 1's right side.
 */
export function StarburstSplash({ className = 'w-28 h-28' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M60 4L69 39L106 16L80 48L116 58L82 69L106 102L70 81L60 116L49 81L14 100L37 69L4 59L38 48L16 18L50 40L60 4Z"
        fill="#FFFFFF"
        stroke="#1E293B"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Crisp inline dark-mode candlestick chart matching IMG_1992.JPG on Screen 2.
 */
export function MiniChartCard({ onClick }: { onClick: () => void }) {
  const candles = [
    { x: 10, o: 58, c: 50, h: 46, l: 64, up: true },
    { x: 20, o: 50, c: 56, h: 47, l: 61, up: false },
    { x: 30, o: 56, c: 45, h: 41, l: 59, up: true },
    { x: 40, o: 45, c: 49, h: 42, l: 54, up: false },
    { x: 50, o: 49, c: 38, h: 34, l: 52, up: true },
    { x: 60, o: 38, c: 42, h: 35, l: 46, up: false },
    { x: 70, o: 42, c: 32, h: 27, l: 44, up: true },
    { x: 80, o: 32, c: 36, h: 28, l: 40, up: false },
    { x: 90, o: 36, c: 26, h: 22, l: 38, up: true },
    { x: 100, o: 26, c: 20, h: 16, l: 29, up: true },
    { x: 110, o: 20, c: 24, h: 17, l: 27, up: false },
    { x: 120, o: 24, c: 15, h: 10, l: 26, up: true },
  ];

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Inspect IMG_1992.JPG candlestick chart"
      className="relative group block w-[156px] sm:w-[170px] rounded-[12px] bg-[#14161D] border border-white/15 p-2 shadow-[0_18px_36px_rgba(0,0,0,0.42)] active:scale-95 transition-transform cursor-pointer"
    >
      <svg viewBox="0 0 132 72" className="w-full h-auto" aria-hidden="true">
        <line x1="0" y1="18" x2="132" y2="18" stroke="#FFFFFF" strokeOpacity="0.06" />
        <line x1="0" y1="36" x2="132" y2="36" stroke="#FFFFFF" strokeOpacity="0.06" />
        <line x1="0" y1="54" x2="132" y2="54" stroke="#FFFFFF" strokeOpacity="0.06" />
        <path
          d="M6 62Q40 48 68 38T126 18"
          fill="none"
          stroke="#FACC15"
          strokeWidth="1.2"
          strokeOpacity="0.7"
        />
        <path
          d="M6 66Q44 54 74 44T126 26"
          fill="none"
          stroke="#38BDF8"
          strokeWidth="1.1"
          strokeOpacity="0.6"
        />
        {candles.map((c) => {
          const top = Math.min(c.o, c.c);
          const height = Math.max(2.5, Math.abs(c.c - c.o));
          const color = c.up ? '#22C55E' : '#EF4444';
          return (
            <g key={c.x}>
              <line
                x1={c.x}
                y1={c.h}
                x2={c.x}
                y2={c.l}
                stroke={color}
                strokeWidth="1.2"
              />
              <rect
                x={c.x - 2.8}
                y={top}
                width="5.6"
                height={height}
                rx="0.9"
                fill={color}
              />
            </g>
          );
        })}
      </svg>
    </button>
  );
}
