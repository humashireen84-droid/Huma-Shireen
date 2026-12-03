import { AlertTriangle, ArrowRight, CheckCircle2, Loader2 } from 'lucide-react';
import { StudentDossier } from '../types/dossier';

interface CrossExamViewProps {
  dossier: StudentDossier;
  onAnswerFlag: (flagId: string, answer: string) => void;
  onGenerateVerdict: () => void;
  onBackToEdit: () => void;
  isGenerating: boolean;
  apiError: string | null;
}

export default function CrossExamView({
  dossier,
  onAnswerFlag,
  onGenerateVerdict,
  onBackToEdit,
  isGenerating,
  apiError,
}: CrossExamViewProps) {
  const allAnswered =
    dossier.contradictions.length > 0 &&
    dossier.contradictions.every((c) => (c.studentResponse ?? '').trim().length >= 8);

  return (
    <div className="space-y-6">
      <div className="burgundy-card rounded-2xl p-6 sm:p-8">
        <div className="text-xs font-mono-data text-amber-400 uppercase tracking-wider mb-1">
          Phase 1 Complete · Cross-Examination Required
        </div>
        <h2 className="font-display-gold text-3xl sm:text-4xl font-bold mb-2">
          Confront Your Contradictions Before Your Verdict
        </h2>
        <p className="text-sm text-[#D6C2BA] leading-relaxed">
          Our AI strategist audited your grades, life principles, emotional personality, and output.
          Answer each challenge honestly below before unlocking your Career Verdict.
        </p>
      </div>

      <div className="space-y-4">
        {dossier.contradictions.map((flag, idx) => (
          <div
            key={flag.id}
            className={`rounded-2xl p-6 border ${
              flag.severity === 'critical'
                ? 'bg-rose-950/30 border-rose-500/40'
                : 'bg-amber-950/25 border-amber-500/35'
            }`}
          >
            <div className="flex items-center justify-between gap-3 mb-2">
              <div className="flex items-center gap-2 text-xs font-mono-data uppercase tracking-wider text-amber-300">
                <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                <span>
                  Delusion Alert 0{idx + 1} · {flag.severity}
                </span>
              </div>
              {flag.resolved && (
                <span className="text-xs text-emerald-400 flex items-center gap-1 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Answered</span>
                </span>
              )}
            </div>

            <h3 className="text-lg font-bold text-[#FAF3EC] mb-2">{flag.title}</h3>
            <p className="text-sm text-[#E6D5CC] mb-4 leading-relaxed">{flag.evidenceGap}</p>

            <div className="burgundy-card-raised rounded-xl p-4 mb-3">
              <div className="text-xs font-mono-data text-gold mb-1">
                AI Interrogation Question
              </div>
              <p className="text-sm font-medium text-[#FAF3EC]">{flag.followUpQuestion}</p>
            </div>

            <textarea
              rows={2}
              value={flag.studentResponse ?? ''}
              onChange={(e) => onAnswerFlag(flag.id, e.target.value)}
              placeholder="Write an honest, non-defensive answer explaining this gap..."
              className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
            />
          </div>
        ))}
      </div>

      {apiError && (
        <div className="rounded-xl bg-rose-950/60 border border-rose-500/40 p-4 text-sm text-rose-200">
          {apiError}
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
        <button
          type="button"
          onClick={onBackToEdit}
          className="px-4 py-2.5 text-sm text-[#D6C2BA] hover:text-gold transition-colors cursor-pointer"
        >
          Back to Edit Assessment
        </button>

        <button
          type="button"
          onClick={onGenerateVerdict}
          disabled={!allAnswered || isGenerating}
          className="gold-btn rounded-xl px-7 py-3.5 text-sm flex items-center gap-2 cursor-pointer"
        >
          {isGenerating ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Computing Your Career Verdict...</span>
            </>
          ) : (
            <>
              <span>Unlock Intellectual Verdict Report</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </div>
    </div>
  );
}
