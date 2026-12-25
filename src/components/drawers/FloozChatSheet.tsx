import { Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import type { FloozChatMessage } from '../../types/flooz';
import { BottomSheet } from './BottomSheet';

interface FloozChatSheetProps {
  open: boolean;
  onClose: () => void;
  messages: FloozChatMessage[];
  onSendMessage: (text: string) => void;
  onExecuteSolana: () => void;
}

const SUGGESTIONS = [
  'Should I buy Bitcoin?',
  'Solana targets?',
  'Hyperliquid volume?',
  'Pnut risk check',
];

export function FloozChatSheet({
  open,
  onClose,
  messages,
  onSendMessage,
  onExecuteSolana,
}: FloozChatSheetProps) {
  const [draft, setDraft] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    onSendMessage(text);
    setDraft('');
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      title="Flooz Analyst Chat"
      subtitle="Ask anything · Simulated responses using mock prices"
    >
      <div className="space-y-4">
        <div className="space-y-3 max-h-[42dvh] overflow-y-auto scroll-clean pr-1">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
              >
                <span className="text-[11px] text-neutral-400 mb-1 px-1">
                  {isUser ? 'You' : 'Flooz Analyst'} · {msg.timestamp}
                </span>
                <div
                  className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-[13.5px] leading-relaxed ${
                    isUser
                      ? 'bg-[#1C7BF6] text-white rounded-br-md'
                      : 'bg-neutral-100 text-neutral-900 rounded-bl-md'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-neutral-100">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => onSendMessage(s)}
              className="px-3 py-1.5 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-[12px] font-medium transition-colors cursor-pointer"
            >
              {s}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex items-center gap-2">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask anything..."
            className="flex-1 min-h-[44px] px-4 rounded-full bg-neutral-100 text-[13.5px] text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-sky-400"
          />
          <button
            type="submit"
            aria-label="Send message"
            className="w-11 h-11 rounded-full bg-neutral-900 text-white flex items-center justify-center active:scale-95 transition-transform cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

        <button
          type="button"
          onClick={onExecuteSolana}
          className="w-full min-h-[44px] rounded-full bg-[#00C896] hover:bg-[#00b588] text-white font-display font-semibold text-[13.5px] active:scale-[0.98] transition-transform cursor-pointer"
        >
          Execute Solana Setup · Hyperliquid
        </button>
      </div>
    </BottomSheet>
  );
}
