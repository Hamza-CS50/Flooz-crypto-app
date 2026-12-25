import { ArrowUpRight, Asterisk, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import type { TrendingToken } from '../../types/flooz';
import { TokenIcon } from '../FloozPrimitives';
import { BottomSheet } from './BottomSheet';

interface TokenSheetProps {
  open: boolean;
  onClose: () => void;
  token: TrendingToken | null;
  onExecute: (token: TrendingToken, side: 'Buy' | 'Sell', amountUsd: number) => void;
}

const SIZE_OPTIONS = [100, 250, 500, 1000];

export function TokenSheet({
  open,
  onClose,
  token,
  onExecute,
}: TokenSheetProps) {
  const [sizeUsd, setSizeUsd] = useState(250);
  const [confirmed, setConfirmed] = useState<string | null>(null);

  if (!token) return null;

  const handleAction = (side: 'Buy' | 'Sell') => {
    onExecute(token, side, sizeUsd);
    setConfirmed(`Simulated ${side} $${sizeUsd} ${token.symbol}`);
    window.setTimeout(() => setConfirmed(null), 1800);
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title={token.name}
      subtitle={`${token.priceDisplay} · 24h +${token.changePct} · Hyperliquid simulation`}
    >
      <div className="space-y-4">
        <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200/70 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <TokenIcon symbol={token.symbol} size="lg" />
            <div>
              <p className="font-display font-bold text-[17px] text-neutral-900 tabular-nums">
                {token.priceDisplay}
              </p>
              <p className="text-[12px] text-neutral-500 tabular-nums">
                Vol {token.volume} · MCap {token.marketCap}
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-white border border-emerald-500 text-emerald-600 font-display font-semibold text-[12px]">
            {token.strategy.sentiment}
          </span>
        </div>

        {/* Strategy rows */}
        <div className="divide-y divide-neutral-100 rounded-2xl border border-neutral-200/70 px-4">
          <div className="py-3 flex items-center justify-between">
            <div>
              <p className="font-display font-bold text-[14px] text-emerald-600">
                {token.strategy.verdict}
              </p>
              <p className="text-[11.5px] text-neutral-500">Verdict</p>
            </div>
            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
          </div>
          <div className="py-3 flex items-center justify-between">
            <div>
              <p className="font-display font-semibold text-[13.5px] text-neutral-900 tabular-nums">
                At <span className="text-red-500">{token.strategy.stopLoss}</span> price
              </p>
              <p className="text-[11.5px] text-neutral-500">Stop loss</p>
            </div>
            <Asterisk className="w-4 h-4 text-red-500" />
          </div>
          <div className="py-3 flex items-center justify-between">
            <div>
              <p className="font-display font-semibold text-[13.5px] text-neutral-900 tabular-nums">
                At <span className="text-emerald-600">{token.strategy.takeProfit1}</span> price
              </p>
              <p className="text-[11.5px] text-neutral-500">Take 20% profit</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="py-3 flex items-center justify-between">
            <div>
              <p className="font-display font-semibold text-[13.5px] text-neutral-900 tabular-nums">
                At <span className="text-emerald-600">{token.strategy.takeProfit2}</span> price
              </p>
              <p className="text-[11.5px] text-neutral-500">Take 50% profit</p>
            </div>
            <ArrowUpRight className="w-4 h-4 text-emerald-600" />
          </div>
        </div>

        <p className="text-[12.5px] text-neutral-600 leading-relaxed">
          {token.strategy.note}
        </p>

        {/* Simulated order size chips */}
        <div>
          <p className="text-[12px] text-neutral-500 mb-2">Simulated order size</p>
          <div className="grid grid-cols-4 gap-1.5">
            {SIZE_OPTIONS.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setSizeUsd(amt)}
                className={`min-h-[38px] rounded-xl text-[13px] font-display font-semibold tabular-nums transition-colors cursor-pointer ${
                  sizeUsd === amt
                    ? 'bg-neutral-900 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                ${amt}
              </button>
            ))}
          </div>
        </div>

        {confirmed && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-[13px] font-medium text-center">
            {confirmed} on Hyperliquid
          </div>
        )}

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <button
            type="button"
            onClick={() => handleAction('Buy')}
            className="min-h-[46px] rounded-2xl bg-[#00C896] hover:bg-[#00b588] text-white font-display font-semibold text-[14.5px] active:scale-[0.98] transition-transform cursor-pointer"
          >
            Buy {token.symbol}
          </button>
          <button
            type="button"
            onClick={() => handleAction('Sell')}
            className="min-h-[46px] rounded-2xl bg-neutral-900 hover:bg-neutral-800 text-white font-display font-semibold text-[14.5px] active:scale-[0.98] transition-transform cursor-pointer"
          >
            Sell {token.symbol}
          </button>
        </div>
        <p className="text-center text-[11.5px] text-neutral-400">
          Mock prices · Simulated locally with zero real funds
        </p>
      </div>
    </BottomSheet>
  );
}
