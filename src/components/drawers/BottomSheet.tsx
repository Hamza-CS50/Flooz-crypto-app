import { X } from 'lucide-react';
import { useEffect, type ReactNode } from 'react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  dark?: boolean;
  children: ReactNode;
}

export function BottomSheet({
  open,
  onClose,
  title,
  subtitle,
  dark = false,
  children,
}: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end lg:items-center justify-center p-0 lg:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close drawer"
        onClick={onClose}
        className="absolute inset-0 bg-black/55 backdrop-blur-[3px] anim-fade-in cursor-pointer"
      />

      {/* Sheet container */}
      <div
        className={`relative z-10 w-full max-w-[440px] max-h-[86dvh] rounded-t-[28px] lg:rounded-[28px] flex flex-col overflow-hidden anim-sheet-up shadow-2xl ${
          dark
            ? 'bg-[#141416] text-white border border-white/10'
            : 'bg-white text-[#121214] border border-neutral-200/80'
        }`}
      >
        {/* Drag handle */}
        <div className="pt-3 pb-1 flex justify-center shrink-0">
          <div
            className={`w-10 h-1.5 rounded-full ${
              dark ? 'bg-white/20' : 'bg-neutral-300'
            }`}
          />
        </div>

        {/* Header */}
        <div
          className={`px-6 pt-2 pb-4 flex items-start justify-between gap-4 border-b shrink-0 ${
            dark ? 'border-white/10' : 'border-neutral-100'
          }`}
        >
          <div className="min-w-0">
            <h3 className="font-display font-bold text-[19px] tracking-[-0.025em] truncate">
              {title}
            </h3>
            {subtitle && (
              <p
                className={`mt-0.5 text-[13px] ${
                  dark ? 'text-neutral-400' : 'text-neutral-500'
                }`}
              >
                {subtitle}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={`min-w-[40px] min-h-[40px] rounded-full flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              dark
                ? 'hover:bg-white/10 text-neutral-300'
                : 'hover:bg-neutral-100 text-neutral-600'
            }`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable content */}
        <div className="px-6 py-5 overflow-y-auto scroll-clean safe-pb">
          {children}
        </div>
      </div>
    </div>
  );
}
