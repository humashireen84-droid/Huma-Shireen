import { useState } from 'react';
import { AlertTriangle, CheckCircle2, Code2, Lock, ShieldCheck, X } from 'lucide-react';
import { StudentDossier } from '../types/dossier';

interface LivingDossierSidebarProps {
  dossier: StudentDossier;
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export default function LivingDossierSidebar({
  dossier,
  mobileOpen,
  onCloseMobile,
}: LivingDossierSidebarProps) {
  const [showJson, setShowJson] = useState(false);

  const totalCreation = dossier.round4.activeCreation.reduce(
    (sum, item) => sum + item.hoursPerWeek,
    0,
  );
  const totalPassive = dossier.round4.passiveConsumption.reduce(
    (sum, item) => sum + item.hoursPerWeek,
    0,
  );

  const scoreColor =
    dossier.executionConsistencyScore >= 75
      ? 'text-emerald-400'
      : dossier.executionConsistencyScore >= 50
        ? 'text-gold'
        : 'text-rose-400';

  const content = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between gap-3 pb-4 border-b border-[#e6c262]/20">
        <div>
          <div className="text-[11px] font-mono-data uppercase tracking-widest text-gold">
            The Living Dossier
          </div>
          <div className="text-base font-semibold text-[#FAF3EC] mt-0.5 truncate max-w-[220px]">
            {dossier.studentName.trim() || 'Unnamed Candidate'}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowJson(!showJson)}
            title="Inspect live JSON state"
            className="p-2 rounded-lg border border-[#e6c262]/25 text-gold hover:bg-[#e6c262]/10 transition-colors cursor-pointer"
          >
            <Code2 className="w-4 h-4" />
          </button>
          {mobileOpen && (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close dossier"
              className="lg:hidden p-2 rounded-lg border border-white/10 text-[#D6C2BA] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {showJson ? (
        <div className="mt-4 flex-1 overflow-auto rounded-xl bg-[#110408] border border-[#e6c262]/20 p-3">
          <div className="text-[11px] font-mono-data text-gold mb-2">
            Live StudentDossier JSON
          </div>
          <pre className="text-[11px] font-mono-data text-[#E6D5CC] whitespace-pre-wrap break-words leading-relaxed">
            {JSON.stringify(dossier, null, 2)}
          </pre>
        </div>
      ) : (
        <div className="mt-5 space-y-5 overflow-y-auto pr-1 flex-1">
          {/* Execution Consistency Score */}
          <div className="burgundy-card-raised rounded-xl p-4">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="text-xs font-medium text-[#D6C2BA]">
                Execution Consistency
              </span>
              <span className={`font-mono-data text-xl font-bold ${scoreColor}`}>
                {dossier.executionConsistencyScore}/100
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-black/40 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#c59b38] to-[#f0cf7b] transition-all duration-300"
                style={{ width: `${dossier.executionConsistencyScore}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] font-mono-data text-[#D6C2BA]">
              <span>Create: {totalCreation}h/wk</span>
              <span>Consume: {totalPassive}h/wk</span>
            </div>
          </div>

          {/* Locked Career Path */}
          <div className="pb-4 border-b border-[#e6c262]/15">
            <div className="text-[11px] font-mono-data uppercase tracking-wider text-[#D6C2BA] mb-1.5 flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-gold" />
              <span>Locked Career Path</span>
            </div>
            {dossier.lockedPathName ? (
              <div className="text-sm font-semibold text-gold-soft">{dossier.lockedPathName}</div>
            ) : (
              <div className="text-xs text-[#D6C2BA]/80">
                Pending Verdict & Path Selection
              </div>
            )}
          </div>

          {/* Delusion Alerts */}
          <div className="pb-4 border-b border-[#e6c262]/15">
            <div className="text-[11px] font-mono-data uppercase tracking-wider text-rose-300 mb-2.5 flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                <span>Delusion Alerts</span>
              </span>
              <span className="font-mono-data">{dossier.contradictions.length}</span>
            </div>

            {dossier.contradictions.length === 0 ? (
              <p className="text-xs text-[#D6C2BA]/75">
                Complete the 4 rounds to run the contradiction cross-exam.
              </p>
            ) : (
              <div className="space-y-2.5">
                {dossier.contradictions.map((flag) => (
                  <div
                    key={flag.id}
                    className={`rounded-xl p-3 border text-xs ${
                      flag.resolved
                        ? 'bg-emerald-950/25 border-emerald-500/25 text-emerald-200'
                        : 'bg-rose-950/35 border-rose-500/35 text-rose-100'
                    }`}
                  >
                    <div className="font-semibold flex items-center justify-between gap-2">
                      <span>{flag.title}</span>
                      <span className="text-[10px] font-mono-data uppercase shrink-0">
                        {flag.resolved ? 'Confronted' : flag.severity}
                      </span>
                    </div>
                    <p className="mt-1 opacity-85 leading-relaxed">{flag.evidenceGap}</p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Verified Strengths */}
          <div className="pb-4 border-b border-[#e6c262]/15">
            <div className="text-[11px] font-mono-data uppercase tracking-wider text-emerald-300 mb-2.5 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verified Strengths</span>
            </div>

            {dossier.verifiedStrengths.length === 0 ? (
              <p className="text-xs text-[#D6C2BA]/75">
                Strengths unlock strictly from proven marks and output.
              </p>
            ) : (
              <ul className="space-y-2">
                {dossier.verifiedStrengths.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-[#FAF3EC]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Emotional & Principle Snapshot */}
          <div>
            <div className="text-[11px] font-mono-data uppercase tracking-wider text-gold mb-2">
              Core Profile Snapshot
            </div>
            <div className="space-y-1.5 text-xs text-[#D6C2BA]">
              <div>
                <span className="text-[#FAF3EC] font-medium">Wiring:</span>{' '}
                {dossier.round3.energySource} · {dossier.round3.riskAppetite}
              </div>
              <div>
                <span className="text-[#FAF3EC] font-medium">Targets:</span>{' '}
                {dossier.round2.dreamCareers.filter(Boolean).join(' / ') || 'Not entered yet'}
              </div>
              {dossier.round2.corePrinciples.length > 0 && (
                <div>
                  <span className="text-[#FAF3EC] font-medium">Principles:</span>{' '}
                  {dossier.round2.corePrinciples.slice(0, 3).join(' · ')}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop persistent sidebar */}
      <aside className="hidden lg:block w-[330px] xl:w-[360px] shrink-0">
        <div className="sticky top-24 burgundy-card rounded-2xl p-5 max-h-[calc(100vh-112px)] flex flex-col">
          {content}
        </div>
      </aside>

      {/* Mobile slide-over drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex justify-end bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-[#1e070e] border-l border-[#e6c262]/25 p-5 h-full">
            {content}
          </div>
        </div>
      )}
    </>
  );
}
