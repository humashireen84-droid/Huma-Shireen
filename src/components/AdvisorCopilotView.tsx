import { useState } from 'react';
import { Loader2, MessageSquare, Send, ShieldAlert } from 'lucide-react';
import { StudentDossier } from '../types/dossier';

interface AdvisorCopilotViewProps {
  dossier: StudentDossier;
  onSendMessage: (message: string) => Promise<void>;
  isBusy: boolean;
  apiError: string | null;
}

const QUICK_PROMPTS = [
  'Where exactly should I apply or go first over the next 6 months?',
  'What is my biggest emotional blind spot that could derail me?',
  'How do I earn my first real income in my target field within 90 days?',
  'I procrastinated on my main goal this week — give me a brutal reset plan.',
];

export default function AdvisorCopilotView({
  dossier,
  onSendMessage,
  isBusy,
  apiError,
}: AdvisorCopilotViewProps) {
  const [input, setInput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || isBusy) return;
    setInput('');
    await onSendMessage(trimmed);
  };

  return (
    <div className="burgundy-card rounded-2xl p-6 sm:p-8 flex flex-col min-h-[600px]">
      <div className="pb-4 border-b border-[#e6c262]/20">
        <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
          Interactive AI Career Strategist
        </div>
        <h2 className="font-display-gold text-3xl font-bold">
          Ask Anything — Zero Fluff, Full Context
        </h2>
        <p className="text-xs text-[#D6C2BA] mt-1">
          Your mentor remembers every subject score, principle, emotional trigger, and excuse in
          your dossier. Weak rationalizations will lower your Execution Consistency Score.
        </p>
      </div>

      {/* Quick Prompts */}
      <div className="py-3 flex flex-wrap gap-2 border-b border-[#e6c262]/15">
        {QUICK_PROMPTS.map((q) => (
          <button
            key={q}
            type="button"
            disabled={isBusy}
            onClick={() => onSendMessage(q)}
            className="text-xs px-3 py-1.5 rounded-lg bg-[#130409] border border-[#e6c262]/25 text-[#E6D5CC] hover:border-[#e6c262] hover:text-gold transition-colors cursor-pointer text-left"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Messages */}
      <div className="flex-1 py-5 space-y-4 overflow-y-auto max-h-[430px]">
        {dossier.chatHistory.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4">
            <MessageSquare className="w-9 h-9 text-gold mb-3 opacity-80" />
            <div className="text-sm font-semibold text-[#FAF3EC]">
              Interrogation Channel Ready
            </div>
            <p className="text-xs text-[#D6C2BA] max-w-md mt-1 leading-relaxed">
              Ask about degrees, cities, weekly accountability, salary expectations, or emotional
              blocks. Pick a prompt above or type your own question below.
            </p>
          </div>
        ) : (
          dossier.chatHistory.map((msg) => (
            <div
              key={msg.id}
              className={`rounded-2xl p-4 text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'ml-auto max-w-[85%] bg-[#3d1522] border border-[#e6c262]/30 text-[#FAF3EC]'
                  : 'mr-auto max-w-[92%] bg-[#130409] border border-[#e6c262]/20 text-[#FAF3EC]'
              }`}
            >
              <div className="flex items-center justify-between gap-3 mb-1.5">
                <span className="text-[11px] font-mono-data uppercase text-gold">
                  {msg.role === 'user' ? dossier.studentName || 'You' : 'VERDICT Strategist'}
                </span>
                {typeof msg.scoreDelta === 'number' && msg.scoreDelta !== 0 && (
                  <span
                    className={`text-[11px] font-mono-data font-bold ${
                      msg.scoreDelta > 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    Score {msg.scoreDelta > 0 ? `+${msg.scoreDelta}` : msg.scoreDelta}
                  </span>
                )}
              </div>

              <div className="whitespace-pre-wrap">{msg.content}</div>

              {msg.flaggedExcuse && (
                <div className="mt-3 rounded-lg bg-rose-950/45 border border-rose-500/35 px-3 py-2 text-xs text-rose-200 flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Excuse Pattern Flagged: {msg.flaggedExcuse}</span>
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {apiError && (
        <div className="mb-3 rounded-xl bg-rose-950/60 border border-rose-500/40 p-3 text-xs text-rose-200">
          {apiError}
        </div>
      )}

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="pt-3 border-t border-[#e6c262]/20 flex gap-3">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask for career advice, challenge a path, or report weekly progress..."
          className="flex-1 rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
        />
        <button
          type="submit"
          disabled={isBusy || !input.trim()}
          className="gold-btn rounded-xl px-5 py-3 text-sm flex items-center gap-2 cursor-pointer shrink-0"
        >
          {isBusy ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
          <span className="hidden sm:inline">Send</span>
        </button>
      </form>
    </div>
  );
}
