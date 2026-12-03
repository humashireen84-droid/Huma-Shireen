import { useState } from 'react';
import { ArrowRight, CheckCircle2, Compass, ShieldAlert, Sparkles, Target } from 'lucide-react';

interface TutorialGateProps {
  onCompleteTutorial: () => void;
  onSkipTutorial: () => void;
  onLoadSample: () => void;
}

const TOUR_STEPS = [
  {
    step: '01',
    title: 'Tell Us Your Complete Reality',
    subtitle: 'Not a shallow 3-question quiz',
    description:
      'Step by step, you will share your actual grades, financial runway, 10-year life dreams, core moral principles, emotional stress triggers, and what you build versus what you consume.',
    icon: Target,
  },
  {
    step: '02',
    title: 'Spot Blind Spots & Contradictions',
    subtitle: 'Radical honesty without sugarcoating',
    description:
      'Our AI strategist cross-examines your ambitions against your real numbers and emotional temperament. If your dream career clashes with your math marks or daily habits, it flags a Delusion Alert and challenges you directly.',
    icon: ShieldAlert,
  },
  {
    step: '03',
    title: 'Get Your 3-Path Verdict & Destination',
    subtitle: 'Exact path, institutions & next steps',
    description:
      'Receive three clear choices: your Optimal Asymmetric Path (highest odds of top-1% success), a High-Risk Contrarian Path, and the Trap Path to avoid — complete with where to go and how to reach there.',
    icon: Compass,
  },
  {
    step: '04',
    title: '90-Day Plan, AI Mentor & Real ROI',
    subtitle: 'Test the job in 7 days before committing years',
    description:
      'Lock a path to unlock a 7-Day Reality Test simulating the hardest 20% of the job, a 12-week execution roadmap, an always-available AI mentor, and an honest breakdown of how real income is earned.',
    icon: CheckCircle2,
  },
];

export default function TutorialGate({
  onCompleteTutorial,
  onSkipTutorial,
  onLoadSample,
}: TutorialGateProps) {
  const [inTour, setInTour] = useState(false);
  const [tourIndex, setTourIndex] = useState(0);

  if (!inTour) {
    return (
      <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-2xl burgundy-card rounded-2xl p-8 md:p-10 shadow-2xl">
          <div className="flex items-center gap-2 text-xs font-mono-data text-gold uppercase tracking-widest mb-4">
            <Sparkles className="w-4 h-4" />
            <span>Career Clarity Engine</span>
          </div>

          <h1 className="font-display-gold text-4xl md:text-5xl font-bold leading-tight mb-4 text-balance">
            Before We Define Your Future — Want a Quick Tour?
          </h1>

          <p className="text-[#E6D5CC] text-base md:text-lg leading-relaxed mb-8">
            VERDICT helps you find the exact career, destination, and 90-day plan built around
            your real marks, life principles, and emotional wiring. No flattery, no guesswork —
            just clear, comfortable step-by-step truth.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            <button
              type="button"
              onClick={() => setInTour(true)}
              className="gold-btn rounded-xl px-6 py-4 text-left flex items-center justify-between gap-3 cursor-pointer"
            >
              <div>
                <div className="text-sm font-bold">Yes, Guide Me First</div>
                <div className="text-xs opacity-80 mt-0.5">4-step quick visual tour (30 sec)</div>
              </div>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onSkipTutorial}
              className="burgundy-card-raised hover:border-[#e6c262]/60 rounded-xl px-6 py-4 text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
            >
              <div>
                <div className="text-sm font-semibold text-[#FAF3EC]">Skip & Start Directly</div>
                <div className="text-xs text-[#D6C2BA] mt-0.5">Jump straight into Round 1</div>
              </div>
              <ArrowRight className="w-5 h-5 text-gold shrink-0" />
            </button>
          </div>

          <div className="pt-5 border-t border-[#e6c262]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <span className="text-xs text-[#D6C2BA]">
              Want to see how the contradiction engine works in 10 seconds?
            </span>
            <button
              type="button"
              onClick={onLoadSample}
              className="text-xs font-semibold text-gold hover:text-gold-soft underline underline-offset-4 cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              Load Sample Student (Ananya)
            </button>
          </div>
        </div>
      </div>
    );
  }

  const current = TOUR_STEPS[tourIndex];
  const Icon = current.icon;
  const isLast = tourIndex === TOUR_STEPS.length - 1;

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-2xl burgundy-card rounded-2xl p-8 md:p-10 shadow-2xl">
        <div className="flex items-center justify-between gap-4 mb-6">
          <span className="text-xs font-mono-data text-gold">
            STEP {current.step} OF 0{TOUR_STEPS.length}
          </span>
          <button
            type="button"
            onClick={onSkipTutorial}
            className="text-xs text-[#D6C2BA] hover:text-gold transition-colors cursor-pointer"
          >
            Skip Tour
          </button>
        </div>

        {/* Step dots */}
        <div className="flex gap-2 mb-8">
          {TOUR_STEPS.map((s, idx) => (
            <button
              key={s.step}
              type="button"
              onClick={() => setTourIndex(idx)}
              aria-label={`Go to tutorial step ${idx + 1}`}
              className={`h-1.5 flex-1 rounded-full transition-colors cursor-pointer ${
                idx <= tourIndex ? 'bg-[#e6c262]' : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        <div className="w-12 h-12 rounded-xl bg-[#e6c262]/15 border border-[#e6c262]/30 flex items-center justify-center text-gold mb-5">
          <Icon className="w-6 h-6" />
        </div>

        <div className="text-xs font-medium text-gold-soft mb-1">{current.subtitle}</div>
        <h2 className="font-display-gold text-3xl md:text-4xl font-bold mb-4 text-balance">
          {current.title}
        </h2>
        <p className="text-[#E6D5CC] text-base leading-relaxed mb-8">{current.description}</p>

        <div className="flex items-center justify-between gap-4 pt-4 border-t border-[#e6c262]/15">
          <button
            type="button"
            onClick={() => (tourIndex > 0 ? setTourIndex(tourIndex - 1) : setInTour(false))}
            className="px-4 py-2.5 text-sm text-[#D6C2BA] hover:text-[#FAF3EC] transition-colors cursor-pointer"
          >
            Back
          </button>

          <button
            type="button"
            onClick={() => {
              if (isLast) {
                onCompleteTutorial();
              } else {
                setTourIndex(tourIndex + 1);
              }
            }}
            className="gold-btn rounded-xl px-6 py-3 text-sm flex items-center gap-2 cursor-pointer"
          >
            <span>{isLast ? 'Begin Round 1' : 'Next Step'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
