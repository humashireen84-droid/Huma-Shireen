import { useState } from 'react';
import { ArrowLeft, ArrowRight, Loader2, Plus, Trash2 } from 'lucide-react';
import { StudentDossier } from '../types/dossier';

interface AssessmentWizardProps {
  dossier: StudentDossier;
  onUpdate: (updater: (prev: StudentDossier) => StudentDossier) => void;
  onFinishAssessment: () => void;
  isAnalyzing: boolean;
  apiError: string | null;
}

const SUCCESS_OPTIONS = [
  'High Income & Wealth',
  'Freedom & Autonomy',
  'Deep Intellectual Mastery',
  'Meaningful Social Impact',
  'Status & Respect',
  'Stability & Family Peace',
  'Geographic Mobility',
  'Building From Scratch',
];

const PRINCIPLE_OPTIONS = [
  'Radical Honesty',
  'Never Compromise Ethics',
  'Family Comes First',
  'Merit Over Office Politics',
  'Build Real Tangible Value',
  'Continuous Lifelong Learning',
  'Protect Mental Health',
  'Keep Promises No Matter What',
];

const EMOTIONAL_DRIVERS = [
  'Driven by Curiosity',
  'Proving Doubters Wrong',
  'Empathy & Persuasion',
  'Calm Under Pressure',
  'Needs External Recognition',
  'Anxious Under Uncertainty',
  'Prefers Harmony Over Conflict',
  'Competitive & Metric-Obsessed',
];

const ROUND_TITLES = [
  { round: 1, label: 'Academic Reality' },
  { round: 2, label: 'Dreams & Principles' },
  { round: 3, label: 'Emotional Wiring' },
  { round: 4, label: 'Output vs Habits' },
] as const;

export default function AssessmentWizard({
  dossier,
  onUpdate,
  onFinishAssessment,
  isAnalyzing,
  apiError,
}: AssessmentWizardProps) {
  // Each round has 2 clean bite-sized pages so the user only sees a couple of things at a glance
  const [subStep, setSubStep] = useState<1 | 2>(1);
  const round = dossier.assessmentRound;

  const setRound = (nextRound: 1 | 2 | 3 | 4, nextSub: 1 | 2 = 1) => {
    onUpdate((prev) => ({ ...prev, assessmentRound: nextRound }));
    setSubStep(nextSub);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    if (subStep === 1) {
      setSubStep(2);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (round < 4) {
      setRound((round + 1) as 1 | 2 | 3 | 4, 1);
    } else {
      onFinishAssessment();
    }
  };

  const handleBack = () => {
    if (subStep === 2) {
      setSubStep(1);
      return;
    }
    if (round > 1) {
      setRound((round - 1) as 1 | 2 | 3 | 4, 2);
    }
  };

  const toggleMulti = (list: string[], value: string): string[] =>
    list.includes(value) ? list.filter((item) => item !== value) : [...list, value];

  return (
    <div className="space-y-6">
      {/* Food-delivery-style clean progress tracker */}
      <div className="burgundy-card rounded-2xl p-4 sm:p-5">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {ROUND_TITLES.map((item) => {
            const active = item.round === round;
            const done = item.round < round;
            return (
              <button
                key={item.round}
                type="button"
                onClick={() => setRound(item.round, 1)}
                className={`rounded-xl px-3.5 py-2.5 text-left transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#e6c262]/15 border-[#e6c262] text-[#FAF3EC]'
                    : done
                      ? 'bg-[#2f101a] border-[#e6c262]/30 text-gold-soft'
                      : 'bg-black/20 border-white/10 text-[#D6C2BA] hover:border-white/25'
                }`}
              >
                <div className="text-[11px] font-mono-data text-gold">
                  Round 0{item.round} {active ? `· Part ${subStep}/2` : done ? '· Done' : ''}
                </div>
                <div className="text-xs sm:text-sm font-semibold truncate mt-0.5">
                  {item.label}
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-[#D6C2BA]">Section:</span>
            <button
              type="button"
              onClick={() => setSubStep(1)}
              className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors ${
                subStep === 1 ? 'bg-[#e6c262] text-[#18060b]' : 'bg-black/30 text-[#D6C2BA]'
              }`}
            >
              Part 1
            </button>
            <button
              type="button"
              onClick={() => setSubStep(2)}
              className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer transition-colors ${
                subStep === 2 ? 'bg-[#e6c262] text-[#18060b]' : 'bg-black/30 text-[#D6C2BA]'
              }`}
            >
              Part 2
            </button>
          </div>

          {dossier.studentName.trim().length > 0 && dossier.round4.selfInitiatedProof.trim().length > 0 && (
            <button
              type="button"
              disabled={isAnalyzing}
              onClick={onFinishAssessment}
              className="text-xs font-semibold text-gold hover:text-gold-soft underline underline-offset-4 cursor-pointer"
            >
              {isAnalyzing ? 'Running Audit...' : 'Skip to AI Contradiction Audit →'}
            </button>
          )}
        </div>
      </div>

      {/* Main Step Card */}
      <div className="burgundy-card rounded-2xl p-6 sm:p-8 space-y-7">
        {/* ROUND 1 — PART 1: Identity & Exact Marks */}
        {round === 1 && subStep === 1 && (
          <>
            <div>
              <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
                Round 1 of 4 · Academic Reality
              </div>
              <h2 className="font-display-gold text-3xl font-bold">
                Your Starting Line & Real Scores
              </h2>
              <p className="text-sm text-[#D6C2BA] mt-1">
                Give exact numbers — every career recommendation starts from verified academic reality.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gold-soft mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  value={dossier.studentName}
                  onChange={(e) =>
                    onUpdate((prev) => ({ ...prev, studentName: e.target.value }))
                  }
                  placeholder="e.g. Aarav Mehta"
                  className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gold-soft mb-1.5">
                  Current Stage of Education
                </label>
                <select
                  value={dossier.round1.currentEducation}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      round1: { ...prev.round1, currentEducation: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
                >
                  <option>High School (Grade 10–11)</option>
                  <option>High School Senior (Grade 12)</option>
                  <option>First-Year Undergraduate (General Studies)</option>
                  <option>Undergraduate (Engineering / CS)</option>
                  <option>Undergraduate (Commerce / Finance / Arts)</option>
                  <option>Final Year / Recent Graduate</option>
                  <option>Gap Year / Career Switcher</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-xs font-medium text-gold-soft">
                  Subject Scores (%) — Adjust sliders to your actual marks
                </label>
                <button
                  type="button"
                  onClick={() =>
                    onUpdate((prev) => ({
                      ...prev,
                      round1: {
                        ...prev.round1,
                        subjects: [...prev.round1.subjects, { name: 'New Subject', score: 70 }],
                      },
                    }))
                  }
                  className="text-xs text-gold hover:text-gold-soft flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Subject</span>
                </button>
              </div>

              <div className="space-y-3">
                {dossier.round1.subjects.map((sub, idx) => (
                  <div
                    key={idx}
                    className="burgundy-card-raised rounded-xl p-3.5 flex flex-col sm:flex-row sm:items-center gap-3"
                  >
                    <input
                      type="text"
                      value={sub.name}
                      onChange={(e) =>
                        onUpdate((prev) => {
                          const next = [...prev.round1.subjects];
                          next[idx] = { ...next[idx], name: e.target.value };
                          return { ...prev, round1: { ...prev.round1, subjects: next } };
                        })
                      }
                      className="sm:w-56 bg-transparent border-b border-white/15 pb-1 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
                    />
                    <input
                      type="range"
                      min={20}
                      max={100}
                      value={sub.score}
                      onChange={(e) =>
                        onUpdate((prev) => {
                          const next = [...prev.round1.subjects];
                          next[idx] = { ...next[idx], score: Number(e.target.value) };
                          return { ...prev, round1: { ...prev.round1, subjects: next } };
                        })
                      }
                      className="flex-1 gold-slider cursor-pointer"
                    />
                    <div className="flex items-center justify-between sm:justify-end gap-3">
                      <span className="font-mono-data text-sm font-semibold text-gold w-12 text-right">
                        {sub.score}%
                      </span>
                      {dossier.round1.subjects.length > 2 && (
                        <button
                          type="button"
                          onClick={() =>
                            onUpdate((prev) => ({
                              ...prev,
                              round1: {
                                ...prev.round1,
                                subjects: prev.round1.subjects.filter((_, i) => i !== idx),
                              },
                            }))
                          }
                          aria-label="Remove subject"
                          className="text-[#D6C2BA] hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ROUND 1 — PART 2: Accountability & Practical Constraints */}
        {round === 1 && subStep === 2 && (
          <>
            <div>
              <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
                Round 1 of 4 · Accountability & Constraints
              </div>
              <h2 className="font-display-gold text-3xl font-bold">
                Why Did Your Lowest Grade Happen & What Are Your Limits?
              </h2>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                Competitive Exam Ranks / Percentiles (or "None")
              </label>
              <input
                type="text"
                value={dossier.round1.competitiveExams}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round1: { ...prev.round1, competitiveExams: e.target.value },
                  }))
                }
                placeholder="e.g. SAT 1380 (710 Verbal, 670 Math) or None yet"
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                Be Brutally Honest: Why did your lowest mark happen?
              </label>
              <textarea
                rows={3}
                value={dossier.round1.lowestGradeReason}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round1: { ...prev.round1, lowestGradeReason: e.target.value },
                  }))
                }
                placeholder="Did you lack effort, hate the subject, struggle conceptually, or blame the teacher?"
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gold-soft mb-1.5">
                  Financial Runway & Pressure
                </label>
                <input
                  type="text"
                  value={dossier.round1.financialRunway}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      round1: { ...prev.round1, financialRunway: e.target.value },
                    }))
                  }
                  placeholder="e.g. Need income in 6 months / 3 yrs family support"
                  className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gold-soft mb-1.5">
                  Willingness to Relocate
                </label>
                <select
                  value={dossier.round1.relocateWillingness}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      round1: { ...prev.round1, relocateWillingness: e.target.value },
                    }))
                  }
                  className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
                >
                  <option>Willing to move anywhere globally</option>
                  <option>Open to major hubs in my country</option>
                  <option>Must stay in my home city</option>
                </select>
              </div>
            </div>

            <div className="burgundy-card-raised rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-gold-soft">
                  Honest Daily Non-Study Screen Time (Phone + Scrolling + Gaming)
                </label>
                <span className="font-mono-data text-base font-bold text-gold">
                  {dossier.round1.dailyScreenTimeHours} hrs / day
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={12}
                step={0.5}
                value={dossier.round1.dailyScreenTimeHours}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round1: { ...prev.round1, dailyScreenTimeHours: Number(e.target.value) },
                  }))
                }
                className="w-full gold-slider cursor-pointer"
              />
            </div>
          </>
        )}

        {/* ROUND 2 — PART 1: Life Goals, Dreams & Definition of Success */}
        {round === 2 && subStep === 1 && (
          <>
            <div>
              <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
                Round 2 of 4 · Life Goals & Dreams
              </div>
              <h2 className="font-display-gold text-3xl font-bold">
                What Kind of Life Are You Actually Trying to Build?
              </h2>
              <p className="text-sm text-[#D6C2BA] mt-1">
                A career is only a vehicle for the life you want. Define your destination first.
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-2">
                Pick Everything That Defines Real Success For You
              </label>
              <div className="flex flex-wrap gap-2">
                {SUCCESS_OPTIONS.map((opt) => {
                  const selected = dossier.round2.successDefinition.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        onUpdate((prev) => ({
                          ...prev,
                          round2: {
                            ...prev.round2,
                            successDefinition: toggleMulti(prev.round2.successDefinition, opt),
                          },
                        }))
                      }
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#e6c262] text-[#18060b] border-[#e6c262] font-semibold'
                          : 'bg-[#130409] text-[#FAF3EC] border-[#e6c262]/25 hover:border-[#e6c262]/60'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                Describe Your Ideal Ordinary Tuesday 10 Years From Now
              </label>
              <textarea
                rows={3}
                value={dossier.round2.tenYearVision}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round2: { ...prev.round2, tenYearVision: e.target.value },
                  }))
                }
                placeholder="Where are you living, who are you working with, what kind of problems are you solving, and what does your evening look like?"
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                What Is Your Biggest Fear About Your Future Career?
              </label>
              <input
                type="text"
                value={dossier.round2.biggestFear}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round2: { ...prev.round2, biggestFear: e.target.value },
                  }))
                }
                placeholder="e.g. Being stuck in a meaningless desk job or wasting 4 years on the wrong degree"
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>
          </>
        )}

        {/* ROUND 2 — PART 2: Life Principles & Top 2 Dream Careers */}
        {round === 2 && subStep === 2 && (
          <>
            <div>
              <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
                Round 2 of 4 · Core Principles & Dream Targets
              </div>
              <h2 className="font-display-gold text-3xl font-bold">
                Your Non-Negotiable Principles & Dream Careers
              </h2>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-2">
                Select Your Non-Negotiable Life Principles
              </label>
              <div className="flex flex-wrap gap-2">
                {PRINCIPLE_OPTIONS.map((opt) => {
                  const selected = dossier.round2.corePrinciples.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        onUpdate((prev) => ({
                          ...prev,
                          round2: {
                            ...prev.round2,
                            corePrinciples: toggleMulti(prev.round2.corePrinciples, opt),
                          },
                        }))
                      }
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#e6c262] text-[#18060b] border-[#e6c262] font-semibold'
                          : 'bg-[#130409] text-[#FAF3EC] border-[#e6c262]/25 hover:border-[#e6c262]/60'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                Any Personal Moral Boundary or Life Rule You Refuse to Break?
              </label>
              <input
                type="text"
                value={dossier.round2.personalPrincipleNote}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round2: { ...prev.round2, personalPrincipleNote: e.target.value },
                  }))
                }
                placeholder="e.g. I refuse to do purely isolated work with zero human connection"
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gold-soft mb-1.5">
                  Dream Career #1 Right Now
                </label>
                <input
                  type="text"
                  value={dossier.round2.dreamCareers[0]}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      round2: {
                        ...prev.round2,
                        dreamCareers: [e.target.value, prev.round2.dreamCareers[1]],
                      },
                    }))
                  }
                  placeholder="e.g. Software / AI Engineer"
                  className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gold-soft mb-1.5">
                  Dream Career #2 Right Now
                </label>
                <input
                  type="text"
                  value={dossier.round2.dreamCareers[1]}
                  onChange={(e) =>
                    onUpdate((prev) => ({
                      ...prev,
                      round2: {
                        ...prev.round2,
                        dreamCareers: [prev.round2.dreamCareers[0], e.target.value],
                      },
                    }))
                  }
                  placeholder="e.g. Product Strategist / Founder"
                  className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                Why Do You Want Those Two Careers? (Money, passion, status, family?)
              </label>
              <textarea
                rows={2}
                value={dossier.round2.whyDreamCareers}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round2: { ...prev.round2, whyDreamCareers: e.target.value },
                  }))
                }
                placeholder="Be direct — the AI uses this to test whether your motives match the daily reality of the job."
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>
          </>
        )}

        {/* ROUND 3 — PART 1: Emotional Personality & Social Battery */}
        {round === 3 && subStep === 1 && (
          <>
            <div>
              <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
                Round 3 of 4 · Emotional Personality
              </div>
              <h2 className="font-display-gold text-3xl font-bold">
                How You Feel, Recharge & Handle Pressure
              </h2>
              <p className="text-sm text-[#D6C2BA] mt-1">
                Smart students fail in good careers because the emotional texture of the job drains them daily.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gold-soft mb-2">
                  Social Energy Wiring
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(['Introvert', 'Ambivert', 'Extrovert'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() =>
                        onUpdate((prev) => ({
                          ...prev,
                          round3: { ...prev.round3, energySource: mode },
                        }))
                      }
                      className={`py-2.5 rounded-xl text-xs font-medium border cursor-pointer transition-colors ${
                        dossier.round3.energySource === mode
                          ? 'bg-[#e6c262] text-[#18060b] border-[#e6c262] font-semibold'
                          : 'bg-[#130409] text-[#FAF3EC] border-[#e6c262]/25'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gold-soft mb-2">
                  Financial Risk Appetite
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { label: 'Low', val: 'Low (Guaranteed Salary)' },
                      { label: 'Balanced', val: 'Balanced' },
                      { label: 'High', val: 'High (Asymmetric Equity/Research)' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.val}
                      type="button"
                      onClick={() =>
                        onUpdate((prev) => ({
                          ...prev,
                          round3: { ...prev.round3, riskAppetite: item.val },
                        }))
                      }
                      className={`py-2.5 rounded-xl text-xs font-medium border cursor-pointer transition-colors ${
                        dossier.round3.riskAppetite === item.val
                          ? 'bg-[#e6c262] text-[#18060b] border-[#e6c262] font-semibold'
                          : 'bg-[#130409] text-[#FAF3EC] border-[#e6c262]/25'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-2">
                Your Deepest Emotional Drivers & Tendencies
              </label>
              <div className="flex flex-wrap gap-2">
                {EMOTIONAL_DRIVERS.map((opt) => {
                  const selected = dossier.round3.emotionalDrivers.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        onUpdate((prev) => ({
                          ...prev,
                          round3: {
                            ...prev.round3,
                            emotionalDrivers: toggleMulti(prev.round3.emotionalDrivers, opt),
                          },
                        }))
                      }
                      className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#e6c262] text-[#18060b] border-[#e6c262] font-semibold'
                          : 'bg-[#130409] text-[#FAF3EC] border-[#e6c262]/25 hover:border-[#e6c262]/60'
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="burgundy-card-raised rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-medium text-gold-soft">
                  Tolerance for Ambiguity (1 = Need clear instructions · 10 = Thrive in chaos)
                </label>
                <span className="font-mono-data text-base font-bold text-gold">
                  {dossier.round3.ambiguityTolerance} / 10
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={dossier.round3.ambiguityTolerance}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round3: { ...prev.round3, ambiguityTolerance: Number(e.target.value) },
                  }))
                }
                className="w-full gold-slider cursor-pointer"
              />
            </div>
          </>
        )}

        {/* ROUND 3 — PART 2: Stress, Criticism & Boring Grind */}
        {round === 3 && subStep === 2 && (
          <>
            <div>
              <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
                Round 3 of 4 · Stress, Criticism & Grind
              </div>
              <h2 className="font-display-gold text-3xl font-bold">
                What Happens When Work Gets Boring, Hard, or Critical?
              </h2>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                How do you react to boring, repetitive, unglamorous work?
              </label>
              <textarea
                rows={2}
                value={dossier.round3.boringWorkReaction}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round3: { ...prev.round3, boringWorkReaction: e.target.value },
                  }))
                }
                placeholder="e.g. I can grind through tedious details if there's a clear target, or I get restless and avoid it."
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                How do you respond emotionally under tight deadlines or public failure?
              </label>
              <textarea
                rows={2}
                value={dossier.round3.stressResponse}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round3: { ...prev.round3, stressResponse: e.target.value },
                  }))
                }
                placeholder="e.g. Do you lock in calmly, freeze up, get irritable, or switch tasks?"
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                How do you react to blunt criticism or rejection?
              </label>
              <input
                type="text"
                value={dossier.round3.criticismReaction}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round3: { ...prev.round3, criticismReaction: e.target.value },
                  }))
                }
                placeholder="e.g. Take it personally for a day, or immediately ask how to fix it"
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                Current Sleep & Uninterrupted Deep Focus Discipline
              </label>
              <input
                type="text"
                value={dossier.round3.sleepAndFocus}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round3: { ...prev.round3, sleepAndFocus: e.target.value },
                  }))
                }
                placeholder="e.g. 7 hrs sleep, 2.5 hrs deep focus daily without phone"
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>
          </>
        )}

        {/* ROUND 4 — PART 1: Consumption vs Creation Hours */}
        {round === 4 && subStep === 1 && (
          <>
            <div>
              <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
                Round 4 of 4 · Consumption vs Creation
              </div>
              <h2 className="font-display-gold text-3xl font-bold">
                What You Watch vs. What You Actually Build
              </h2>
              <p className="text-sm text-[#D6C2BA] mt-1">
                Watching videos about coding or finance is passive consumption, not proof of aptitude.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Passive Consumption */}
              <div className="burgundy-card-raised rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-amber-300 uppercase tracking-wider">
                    Passive Consumption (hrs/wk)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdate((prev) => ({
                        ...prev,
                        round4: {
                          ...prev.round4,
                          passiveConsumption: [
                            ...prev.round4.passiveConsumption,
                            { activity: 'Other Media', hoursPerWeek: 3 },
                          ],
                        },
                      }))
                    }
                    className="text-xs text-gold hover:underline cursor-pointer"
                  >
                    + Add
                  </button>
                </div>

                {dossier.round4.passiveConsumption.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.activity}
                      onChange={(e) =>
                        onUpdate((prev) => {
                          const next = [...prev.round4.passiveConsumption];
                          next[idx] = { ...next[idx], activity: e.target.value };
                          return {
                            ...prev,
                            round4: { ...prev.round4, passiveConsumption: next },
                          };
                        })
                      }
                      className="flex-1 bg-[#130409] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-[#FAF3EC]"
                    />
                    <input
                      type="number"
                      min={0}
                      max={80}
                      value={item.hoursPerWeek}
                      onChange={(e) =>
                        onUpdate((prev) => {
                          const next = [...prev.round4.passiveConsumption];
                          next[idx] = { ...next[idx], hoursPerWeek: Number(e.target.value) };
                          return {
                            ...prev,
                            round4: { ...prev.round4, passiveConsumption: next },
                          };
                        })
                      }
                      className="w-16 bg-[#130409] border border-white/10 rounded-lg px-2 py-2 text-xs font-mono-data text-gold text-center"
                    />
                  </div>
                ))}
              </div>

              {/* Active Creation */}
              <div className="burgundy-card-raised rounded-xl p-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">
                    Active Creation (hrs/wk)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdate((prev) => ({
                        ...prev,
                        round4: {
                          ...prev.round4,
                          activeCreation: [
                            ...prev.round4.activeCreation,
                            { activity: 'Building / Writing / Leading', hoursPerWeek: 3 },
                          ],
                        },
                      }))
                    }
                    className="text-xs text-gold hover:underline cursor-pointer"
                  >
                    + Add
                  </button>
                </div>

                {dossier.round4.activeCreation.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.activity}
                      onChange={(e) =>
                        onUpdate((prev) => {
                          const next = [...prev.round4.activeCreation];
                          next[idx] = { ...next[idx], activity: e.target.value };
                          return {
                            ...prev,
                            round4: { ...prev.round4, activeCreation: next },
                          };
                        })
                      }
                      className="flex-1 bg-[#130409] border border-white/10 rounded-lg px-2.5 py-2 text-xs text-[#FAF3EC]"
                    />
                    <input
                      type="number"
                      min={0}
                      max={80}
                      value={item.hoursPerWeek}
                      onChange={(e) =>
                        onUpdate((prev) => {
                          const next = [...prev.round4.activeCreation];
                          next[idx] = { ...next[idx], hoursPerWeek: Number(e.target.value) };
                          return {
                            ...prev,
                            round4: { ...prev.round4, activeCreation: next },
                          };
                        })
                      }
                      className="w-16 bg-[#130409] border border-white/10 rounded-lg px-2 py-2 text-xs font-mono-data text-emerald-300 text-center"
                    />
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* ROUND 4 — PART 2: Unassigned Proof of Work */}
        {round === 4 && subStep === 2 && (
          <>
            <div>
              <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
                Round 4 of 4 · Final Evidence Check
              </div>
              <h2 className="font-display-gold text-3xl font-bold">
                What Have You Built or Led Without Anyone Forcing You?
              </h2>
              <p className="text-sm text-[#D6C2BA] mt-1">
                Real initiative leaves concrete artifacts — shipped code, events organized, money earned, essays published, or problems solved.
              </p>
            </div>

            <div>
              <label className="block text-xs font-medium text-gold-soft mb-1.5">
                List Your Self-Initiated Proof of Work (or write "None yet")
              </label>
              <textarea
                rows={4}
                value={dossier.round4.selfInitiatedProof}
                onChange={(e) =>
                  onUpdate((prev) => ({
                    ...prev,
                    round4: { ...prev.round4, selfInitiatedProof: e.target.value },
                  }))
                }
                placeholder="Examples: Built a working app with 50 users, organized a 200-person summit, tutored 5 students for pay, ran an online store..."
                className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
              />
            </div>

            {apiError && (
              <div className="rounded-xl bg-rose-950/60 border border-rose-500/40 p-4 text-sm text-rose-200">
                {apiError}
              </div>
            )}
          </>
        )}

        {/* Navigation Footer */}
        <div className="pt-5 border-t border-[#e6c262]/15 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={round === 1 && subStep === 1}
            className="px-4 py-2.5 rounded-xl border border-white/15 text-sm text-[#D6C2BA] hover:text-[#FAF3EC] disabled:opacity-35 flex items-center gap-2 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            type="button"
            onClick={handleNext}
            disabled={isAnalyzing}
            className="gold-btn rounded-xl px-6 py-3 text-sm flex items-center gap-2 cursor-pointer"
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Cross-Examining Your Profile...</span>
              </>
            ) : round === 4 && subStep === 2 ? (
              <>
                <span>Run AI Contradiction Audit</span>
                <ArrowRight className="w-4 h-4" />
              </>
            ) : (
              <>
                <span>Continue</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
