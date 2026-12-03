import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Compass,
  Loader2,
  Lock,
  MapPin,
  ShieldAlert,
  TrendingUp,
} from 'lucide-react';
import { StudentDossier } from '../types/dossier';

interface VerdictViewProps {
  dossier: StudentDossier;
  onLockPath: (pathKey: 'optimalAsymmetric' | 'highRiskContrarian') => void;
  isLocking: boolean;
  onGoToAssessment: () => void;
  apiError: string | null;
}

export default function VerdictView({
  dossier,
  onLockPath,
  isLocking,
  onGoToAssessment,
  apiError,
}: VerdictViewProps) {
  const verdict = dossier.verdict;

  if (!verdict) {
    return (
      <div className="burgundy-card rounded-2xl p-8 text-center space-y-4">
        <Compass className="w-10 h-10 text-gold mx-auto" />
        <h2 className="font-display-gold text-3xl font-bold">
          Your Verdict Has Not Been Generated Yet
        </h2>
        <p className="text-sm text-[#D6C2BA] max-w-md mx-auto">
          Finish the 4-round assessment and confront your contradiction audit so we can compute your
          3 career paths and exact roadmap.
        </p>
        <button
          type="button"
          onClick={onGoToAssessment}
          className="gold-btn rounded-xl px-6 py-3 text-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Go to Assessment</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Executive Summary */}
      <div className="burgundy-card rounded-2xl p-6 sm:p-8">
        <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
          Intellectual Career Verdict
        </div>
        <h2 className="font-display-gold text-3xl sm:text-4xl font-bold mb-3">
          Unfiltered Strategic Diagnosis
        </h2>
        <p className="text-base text-[#FAF3EC] leading-relaxed">{verdict.executiveSummary}</p>

        {/* Brutal Reality Audit */}
        <div className="mt-6 pt-6 border-t border-[#e6c262]/20 grid grid-cols-1 md:grid-cols-3 gap-4">
          {verdict.brutalRealityAudit.map((point, idx) => {
            const isStrength = point.type === 'strength';
            return (
              <div
                key={idx}
                className={`rounded-xl p-4 border ${
                  isStrength
                    ? 'bg-emerald-950/25 border-emerald-500/30'
                    : 'bg-rose-950/25 border-rose-500/30'
                }`}
              >
                <div
                  className={`text-[11px] font-mono-data uppercase tracking-wider mb-1.5 flex items-center gap-1.5 ${
                    isStrength ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {isStrength ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <ShieldAlert className="w-3.5 h-3.5" />
                  )}
                  <span>{isStrength ? 'Verified Strength' : 'Self-Deception'}</span>
                </div>
                <div className="text-sm font-bold text-[#FAF3EC] mb-1">{point.headline}</div>
                <p className="text-xs text-[#E6D5CC] leading-relaxed">{point.detail}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* The 3 Paths Matrix */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-display-gold text-2xl sm:text-3xl font-bold">
            The 3 Career Paths Matrix
          </h3>
          <span className="text-xs font-mono-data text-[#D6C2BA]">
            Lock one path to build your 90-day plan
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {/* Path 1: Optimal Asymmetric */}
          <div className="burgundy-card-raised rounded-2xl p-6 border-2 border-[#e6c262]/60">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-mono-data text-gold uppercase tracking-wider">
                <TrendingUp className="w-4 h-4" />
                <span>01 · Optimal Asymmetric Path</span>
              </div>
              <span className="font-mono-data text-sm font-bold text-emerald-300">
                {verdict.paths.optimalAsymmetric.fitProbability}% Top-1% Fit Probability
              </span>
            </div>

            <h4 className="font-display-gold text-2xl sm:text-3xl font-bold mb-2">
              {verdict.paths.optimalAsymmetric.title}
            </h4>
            <p className="text-sm text-[#FAF3EC] leading-relaxed mb-4">
              {verdict.paths.optimalAsymmetric.coreThesis}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs mb-5">
              <div className="rounded-xl bg-[#130409] p-4 border border-[#e6c262]/15">
                <div className="font-mono-data text-gold mb-1">Where To Go</div>
                <p className="text-[#E6D5CC] leading-relaxed">
                  {verdict.paths.optimalAsymmetric.whereToGo}
                </p>
              </div>
              <div className="rounded-xl bg-[#130409] p-4 border border-[#e6c262]/15">
                <div className="font-mono-data text-gold mb-1">Income Trajectory</div>
                <p className="text-[#E6D5CC] leading-relaxed">
                  {verdict.paths.optimalAsymmetric.incomeTrajectory}
                </p>
              </div>
            </div>

            <div className="mb-5">
              <div className="text-xs font-mono-data text-gold-soft mb-2">How To Reach There</div>
              <ul className="space-y-1.5 text-xs text-[#E6D5CC]">
                {verdict.paths.optimalAsymmetric.howToReachThere.map((step, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="font-mono-data text-gold">0{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>

            <button
              type="button"
              onClick={() => onLockPath('optimalAsymmetric')}
              disabled={isLocking}
              className="gold-btn rounded-xl px-6 py-3 text-sm inline-flex items-center gap-2 cursor-pointer"
            >
              {isLocking ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Lock className="w-4 h-4" />
              )}
              <span>
                {dossier.lockedPathKey === 'optimalAsymmetric'
                  ? 'Locked · View 90-Day Plan'
                  : 'Lock Optimal Path & Generate 90-Day Plan'}
              </span>
            </button>
          </div>

          {/* Path 2: High-Risk Contrarian */}
          <div className="burgundy-card rounded-2xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="text-xs font-mono-data text-amber-300 uppercase tracking-wider">
                02 · High-Risk Contrarian Path
              </div>
              <span className="font-mono-data text-sm font-semibold text-amber-300">
                {verdict.paths.highRiskContrarian.fitProbability}% Fit Probability
              </span>
            </div>

            <h4 className="font-display-gold text-2xl font-bold mb-2">
              {verdict.paths.highRiskContrarian.title}
            </h4>
            <p className="text-sm text-[#E6D5CC] leading-relaxed mb-4">
              {verdict.paths.highRiskContrarian.coreThesis}
            </p>

            <div className="rounded-xl bg-amber-950/25 border border-amber-500/25 p-4 text-xs mb-4">
              <span className="font-semibold text-amber-300">Flaw You Must Fix First: </span>
              <span className="text-[#FAF3EC]">
                {verdict.paths.highRiskContrarian.requiredFlawFix}
              </span>
            </div>

            <div className="text-xs text-[#D6C2BA] mb-5">
              <span className="text-gold-soft font-medium">Destination & Pay: </span>
              {verdict.paths.highRiskContrarian.whereToGo} ·{' '}
              {verdict.paths.highRiskContrarian.incomeTrajectory}
            </div>

            <button
              type="button"
              onClick={() => onLockPath('highRiskContrarian')}
              disabled={isLocking}
              className="burgundy-card-raised hover:border-[#e6c262] rounded-xl px-5 py-2.5 text-xs font-semibold text-gold inline-flex items-center gap-2 transition-colors cursor-pointer"
            >
              {isLocking ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Lock className="w-3.5 h-3.5" />
              )}
              <span>
                {dossier.lockedPathKey === 'highRiskContrarian'
                  ? 'Locked · View 90-Day Plan'
                  : 'Choose Contrarian Path Instead'}
              </span>
            </button>
          </div>

          {/* Path 3: The Trap Path */}
          <div className="rounded-2xl p-6 bg-rose-950/25 border border-rose-500/35">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-mono-data text-rose-300 uppercase tracking-wider">
                <AlertTriangle className="w-4 h-4" />
                <span>03 · The Trap Path (Avoid)</span>
              </div>
              <span className="font-mono-data text-sm font-semibold text-rose-300">
                {verdict.paths.trapPath.fitProbability}% Odds
              </span>
            </div>

            <h4 className="text-xl font-bold text-rose-100 mb-2">
              {verdict.paths.trapPath.title}
            </h4>
            <p className="text-sm text-rose-100/90 leading-relaxed mb-3">
              {verdict.paths.trapPath.coreThesis}
            </p>
            <div className="rounded-xl bg-black/30 p-4 border border-rose-500/25 text-xs text-rose-200 leading-relaxed">
              <span className="font-mono-data uppercase text-rose-300 block mb-1">
                Mathematical & Market Breakdown
              </span>
              {verdict.paths.trapPath.mathMarketBreakdown}
            </div>
          </div>
        </div>
      </div>

      {/* Where To Go Directional Map */}
      <div className="burgundy-card rounded-2xl p-6 sm:p-8">
        <div className="flex items-center gap-2 text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
          <MapPin className="w-4 h-4" />
          <span>Directional Clarity Map</span>
        </div>
        <h3 className="font-display-gold text-2xl sm:text-3xl font-bold mb-5">
          Exact Places to Go & First Steps to Take
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 text-xs">
          <div className="space-y-2">
            <div className="font-mono-data text-gold">Target Institutions / Hubs</div>
            <ul className="space-y-1.5 text-[#E6D5CC]">
              {verdict.whereToGo.targetInstitutionsOrHubs.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <div className="font-mono-data text-gold">Immediate Actions This Month</div>
            <ul className="space-y-1.5 text-[#E6D5CC]">
              {verdict.whereToGo.immediateNextSteps.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <div className="font-mono-data text-gold">Target Entry Roles & Timeline</div>
            <ul className="space-y-1.5 text-[#E6D5CC]">
              {verdict.whereToGo.entryRoles.map((item, i) => (
                <li key={i}>• {item}</li>
              ))}
            </ul>
            <div className="pt-2 text-gold-soft font-medium">
              {verdict.whereToGo.realisticIncomeTimeline}
            </div>
          </div>
        </div>
      </div>

      {apiError && (
        <div className="rounded-xl bg-rose-950/60 border border-rose-500/40 p-4 text-sm text-rose-200">
          {apiError}
        </div>
      )}
    </div>
  );
}
