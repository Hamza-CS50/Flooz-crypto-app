import { FLOOZ_ASSETS } from '../../data/floozData';
import { BottomSheet } from './BottomSheet';

interface ChartSheetProps {
  open: boolean;
  onClose: () => void;
}

export function ChartSheet({ open, onClose }: ChartSheetProps) {
  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="IMG_1992.JPG"
      subtitle="Uploaded chart analyzed for Solana strategy"
      dark
    >
      <div className="space-y-4">
        <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#111216]">
          <img
            src={FLOOZ_ASSETS.solChart}
            alt="Detailed dark mode candlestick trading chart"
            referrerPolicy="no-referrer"
            className="w-full h-auto object-cover"
          />
        </div>
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10 text-[13px] text-neutral-300 leading-relaxed space-y-1.5">
          <p className="font-display font-semibold text-white">
            AI Pattern Takeaway
          </p>
          <p>
            Higher highs and rising green volume candles indicate bullish
            continuation. Key invalidation sits at <span className="text-red-400 font-semibold">$191.74</span>,
            with profit zones near <span className="text-emerald-400 font-semibold">$198.76</span> and{' '}
            <span className="text-emerald-400 font-semibold">$203.44</span>.
          </p>
        </div>
      </div>
    </BottomSheet>
  );
}
