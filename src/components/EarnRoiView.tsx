import { useState } from 'react';
import { Award, Banknote, Briefcase, Building2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { StudentDossier } from '../types/dossier';

interface EarnRoiViewProps {
  dossier: StudentDossier;
}

export default function EarnRoiView({ dossier }: EarnRoiViewProps) {
  const [tab, setTab] = useState<'platform' | 'student'>('platform');

  return (
    <div className="space-y-6">
      <div className="burgundy-card rounded-2xl p-6 sm:p-8">
        <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
          Real Economics & Incentive Architecture
        </div>
        <h2 className="font-display-gold text-3xl sm:text-4xl font-bold mb-2">
          How Real Money Is Earned Through VERDICT
        </h2>
        <p className="text-sm text-[#E6D5CC] leading-relaxed mb-6">
          No monthly SaaS subscriptions and no charging students per AI message. Below is the
          complete, realistic financial answer — both for how this platform generates revenue
          without taxing students and how you personally turn clarity into real income.
        </p>

        {/* Clean segmented control */}
        <div className="inline-flex p-1 rounded-xl bg-[#130409] border border-[#e6c262]/25">
          <button
            type="button"
            onClick={() => setTab('platform')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'platform'
                ? 'bg-[#e6c262] text-[#18060b]'
                : 'text-[#D6C2BA] hover:text-[#FAF3EC]'
            }`}
          >
            Platform Revenue Model (No Subscriptions)
          </button>
          <button
            type="button"
            onClick={() => setTab('student')}
            className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              tab === 'student'
                ? 'bg-[#e6c262] text-[#18060b]'
                : 'text-[#D6C2BA] hover:text-[#FAF3EC]'
            }`}
          >
            Your Personal Student ROI
          </button>
        </div>
      </div>

      {tab === 'platform' ? (
        <div className="space-y-4">
          <div className="burgundy-card rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#e6c262]/15 border border-[#e6c262]/30 flex items-center justify-center text-gold shrink-0">
                <Briefcase className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#FAF3EC]">
                  1. Verified Talent Placement Bounties (Employer-Paid)
                </h3>
                <p className="text-sm text-[#E6D5CC] mt-1 leading-relaxed">
                  Recruiting teams spend $4,000–$15,000 per junior hire filtering thousands of
                  untested resumes. Students who finish VERDICT’s 7-Day Reality Test, maintain an
                  Execution Consistency Score above 75, and complete 90-day deliverables become
                  pre-vetted candidates. Employers pay a flat outcome bounty ($1,500–$3,500) only
                  when they hire or apprentice a verified student — students pay zero.
                </p>
              </div>
            </div>
          </div>

          <div className="burgundy-card rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#e6c262]/15 border border-[#e6c262]/30 flex items-center justify-center text-gold shrink-0">
                <Award className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#FAF3EC]">
                  2. Paid Commercial 7-Day Reality Bounties (Reverse Monetization)
                </h3>
                <p className="text-sm text-[#E6D5CC] mt-1 leading-relaxed">
                  Instead of charging students to use AI tools, real companies sponsor commercial
                  7-Day Reality Challenges (e.g., auditing a fintech onboarding flow, cleaning an
                  ops dataset, or writing a research memo) with $250–$1,500 prize/stipend pools.
                  VERDICT takes a transparent 15% facilitation fee from the corporate sponsor — so
                  ambitious students literally earn money while proving their career fit.
                </p>
              </div>
            </div>
          </div>

          <div className="burgundy-card rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#e6c262]/15 border border-[#e6c262]/30 flex items-center justify-center text-gold shrink-0">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#FAF3EC]">
                  3. University & Scholarship Foundation Cohort Contracts
                </h3>
                <p className="text-sm text-[#E6D5CC] mt-1 leading-relaxed">
                  Universities lose millions every year when 30%+ of freshmen switch majors or drop
                  out because they chased hype instead of aptitude. Institutions and scholarship
                  trusts purchase annual cohort licenses ($25–$60 per incoming student) to run
                  pre-enrollment reality diagnostics, cutting wasted tuition and improving placement
                  rates.
                </p>
              </div>
            </div>
          </div>

          <div className="burgundy-card rounded-2xl p-6">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#e6c262]/15 border border-[#e6c262]/30 flex items-center justify-center text-gold shrink-0">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#FAF3EC]">
                  4. Audited Fellowship, Certification & Apprenticeship Referrals
                </h3>
                <p className="text-sm text-[#E6D5CC] mt-1 leading-relaxed">
                  When a student’s Optimal Path genuinely requires a specialized accredited
                  program, trade guild, or exam prep track, VERDICT earns a strictly disclosed
                  institutional placement commission — never triggered for Trap Paths and never
                  influencing the Verdict algorithm.
                </p>
              </div>
            </div>
          </div>

          <div className="burgundy-card-raised rounded-2xl p-6 border border-[#e6c262]/35">
            <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-2">
              Why No Subscriptions & No Paid AI Prompts?
            </div>
            <p className="text-sm text-[#FAF3EC] leading-relaxed">
              Subscriptions reward apps for keeping students confused and endlessly chatting.
              VERDICT is designed to give you decisive clarity fast and prove real-world output —
              so tying revenue to verified employer outcomes, corporate reality bounties, and
              university retention aligns the business directly with your real-world success.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="burgundy-card-raised rounded-2xl p-6">
            <div className="flex items-center gap-2 text-xs font-mono-data text-emerald-300 uppercase tracking-wider mb-2">
              <Banknote className="w-4 h-4" />
              <span>Financial Return #1 · Avoiding the $50,000–$150,000 Mistake</span>
            </div>
            <p className="text-sm text-[#FAF3EC] leading-relaxed">
              The fastest way students lose money is spending 3–4 years on a degree chosen out of
              social hype (your Trap Path) and graduating unemployable or burned out. Eliminating a
              wrong major early saves tens of thousands in tuition plus 3 years of lost peak
              compounding earnings.
            </p>
          </div>

          <div className="burgundy-card rounded-2xl p-6 space-y-3">
            <h3 className="font-display-gold text-2xl font-bold">
              Financial Return #2 · Monetizing Your 90-Day Proof-of-Work
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E6D5CC]">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#FAF3EC]">Days 1–30 (Skill Proof):</strong> Complete
                  your 7-Day Reality Test and first 4 deliverables so you hold real portfolio proof
                  instead of empty grades.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#FAF3EC]">Days 31–60 (Micro-Income):</strong> Use those
                  verified work samples to pitch paid freelance audits, research briefs, tutoring, or
                  sponsored bounties ($300–$1,200 early wins).
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#FAF3EC]">Days 61–90 (High-Leverage Roles):</strong>{' '}
                  Apply directly to the target hubs and entry roles mapped in your Verdict with
                  proof-of-work links attached.
                </span>
              </li>
            </ul>

            {dossier.verdict && (
              <div className="mt-4 rounded-xl bg-[#130409] border border-[#e6c262]/25 p-4 text-xs">
                <div className="font-mono-data text-gold mb-1">
                  Your Personalized Trajectory ({dossier.lockedPathName || dossier.verdict.paths.optimalAsymmetric.title})
                </div>
                <p className="text-[#FAF3EC]">
                  {dossier.verdict.whereToGo.realisticIncomeTimeline}
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
