import { Trash2 } from 'lucide-react';
import type { SimulatedTrade } from '../../types/flooz';
import { TokenIcon } from '../FloozPrimitives';
import { BottomSheet } from './BottomSheet';

interface TradesSheetProps {
  open: boolean;
  onClose: () => void;
  trades: SimulatedTrade[];
  onClearTrades: () => void;
}

export function TradesSheet({
  open,
  onClose,
  trades,
  onClearTrades,
}: TradesSheetProps) {
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Simulated Trades"
      subtitle="Local execution ledger · Powered by Hyperliquid"
    >
      <div className="space-y-4">
        {trades.length === 0 ? (
          <div className="py-8 text-center">
            <p className="font-display font-semibold text-neutral-900 text-[15px]">
              No simulated orders yet
            </p>
            <p className="mt-1 text-[13px] text-neutral-500">
              Tap Execute on Screen 3 or select any trending token on Screen 4.
            </p>
          </div>
        ) : (
          <>
            <div className="divide-y divide-neutral-100">
              {trades.map((trade) => (
                <div
                  key={trade.id}
                  className="py-3 flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <TokenIcon symbol={trade.symbol} size="md" />
                    <div className="min-w-0">
                      <p className="font-display font-semibold text-[14px] text-neutral-900">
                        <span
                          className={
                            trade.side === 'Buy'
                              ? 'text-emerald-600'
                              : 'text-red-500'
                          }
                        >
                          {trade.side}
                        </span>{' '}
                        {trade.name}
                      </p>
                      <p className="text-[11.5px] text-neutral-500 tabular-nums">
                        {trade.priceDisplay} · {trade.venue} · {trade.timestamp}
                      </p>
                    </div>
                  </div>
                  <span className="font-display font-bold text-[14px] text-neutral-900 tabular-nums shrink-0">
                    ${trade.amountUsd}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onClearTrades}
              className="w-full min-h-[42px] rounded-xl bg-neutral-100 hover:bg-neutral-200 text-neutral-700 font-medium text-[13px] inline-flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              Clear simulated history
            </button>
          </>
        )}
      </div>
    </BottomSheet>
  );
}
