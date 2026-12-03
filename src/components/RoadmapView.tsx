import { useState } from 'react';
import {
  AlertOctagon,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  Flame,
  Loader2,
  Send,
} from 'lucide-react';
import { StudentDossier } from '../types/dossier';

interface RoadmapViewProps {
  dossier: StudentDossier;
  onToggleMilestone: (id: string) => void;
  onUpdateMilestoneNote: (id: string, note: string) => void;
  onReportToCopilot: (message: string, eventType: string) => Promise<void>;
  onUpdateRealityStatus: (status: 'passed' | 'hated_pivot', reflection: string) => Promise<void>;
  onGoToVerdict: () => void;
  isCopilotBusy: boolean;
}

export default function RoadmapView({
  dossier,
  onToggleMilestone,
  onUpdateMilestoneNote,
  onReportToCopilot,
  onUpdateRealityStatus,
  onGoToVerdict,
  isCopilotBusy,
}: RoadmapViewProps) {
  const [activeMonth, setActiveMonth] = useState<1 | 2 | 3>(1);
  const [reflection, setReflection] = useState(
    dossier.roadmap?.sevenDayRealityTest.reflection ?? '',
  );
  const [checkedDays, setCheckedDays] = useState<number[]>([]);

  if (!dossier.roadmap || !dossier.lockedPathName) {
    return (
      <div className="burgundy-card rounded-2xl p-8 text-center space-y-4">
        <CalendarCheck className="w-10 h-10 text-gold mx-auto" />
        <h2 className="font-display-gold text-3xl font-bold">
          Lock a Career Path First
        </h2>
        <p className="text-sm text-[#D6C2BA] max-w-md mx-auto">
          Choose between your Optimal Asymmetric Path or Contrarian Path in the Verdict view to
          unlock your 7-Day Reality Test and 90-Day Weekly Execution Plan.
        </p>
        <button
          type="button"
          onClick={onGoToVerdict}
          className="gold-btn rounded-xl px-6 py-3 text-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Open Career Verdict</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const { sevenDayRealityTest, milestones } = dossier.roadmap;
  const visibleMilestones = milestones.filter((m) => m.month === activeMonth);
  const completedCount = milestones.filter((m) => m.completed).length;

  return (
    <div className="space-y-6">
      {/* 7-Day Reality Test Card */}
      <div className="burgundy-card-raised rounded-2xl p-6 sm:p-8 border-2 border-[#e6c262]/45">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
          <div className="flex items-center gap-2 text-xs font-mono-data text-amber-300 uppercase tracking-wider">
            <Flame className="w-4 h-4 text-amber-400" />
            <span>7-Day Reality Test · Worst 20% Simulation</span>
          </div>
          <span className="text-xs font-mono-data text-gold">
            Path: {dossier.lockedPathName}
          </span>
        </div>

        <h2 className="font-display-gold text-2xl sm:text-3xl font-bold mb-2">
          {sevenDayRealityTest.title}
        </h2>
        <p className="text-sm text-[#E6D5CC] leading-relaxed mb-4">
          <span className="font-semibold text-amber-300">Why this tests your reality: </span>
          {sevenDayRealityTest.whyItSucks}
        </p>

        <div className="rounded-xl bg-[#130409] border border-[#e6c262]/20 p-4 mb-5">
          <div className="text-xs font-mono-data text-gold mb-1">Required 7-Day Deliverable</div>
          <p className="text-sm text-[#FAF3EC]">{sevenDayRealityTest.concreteDeliverable}</p>
        </div>

        <div className="space-y-2 mb-5">
          <div className="text-xs font-mono-data text-gold-soft">Daily Execution Checklist</div>
          {sevenDayRealityTest.dailyChecklist.map((task, idx) => {
            const checked = checkedDays.includes(idx);
            return (
              <label
                key={idx}
                className="flex items-start gap-3 rounded-xl bg-black/20 px-3.5 py-2.5 text-xs text-[#FAF3EC] cursor-pointer hover:bg-black/35 transition-colors"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() =>
                    setCheckedDays((prev) =>
                      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx],
                    )
                  }
                  className="mt-0.5 accent-[#e6c262]"
                />
                <span className={checked ? 'line-through opacity-60' : ''}>
                  <span className="font-mono-data text-gold mr-1.5">Day {idx + 1}:</span>
                  {task}
                </span>
              </label>
            );
          })}
        </div>

        <div className="space-y-3 pt-4 border-t border-[#e6c262]/20">
          <textarea
            rows={2}
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="Report honestly: Did you survive the boring/stressful part of this 7-day test, or did you hate every minute?"
            className="w-full rounded-xl bg-[#130409] border border-[#e6c262]/25 px-4 py-3 text-sm text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
          />

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={isCopilotBusy || reflection.trim().length < 5}
              onClick={() => onUpdateRealityStatus('passed', reflection)}
              className="gold-btn rounded-xl px-5 py-2.5 text-xs flex items-center gap-2 cursor-pointer"
            >
              {isCopilotBusy ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <CheckCircle2 className="w-3.5 h-3.5" />
              )}
              <span>Passed Reality Test — Lock In</span>
            </button>

            <button
              type="button"
              disabled={isCopilotBusy || reflection.trim().length < 5}
              onClick={() => onUpdateRealityStatus('hated_pivot', reflection)}
              className="rounded-xl px-5 py-2.5 text-xs font-semibold bg-rose-950/60 border border-rose-500/45 text-rose-200 hover:bg-rose-900/60 flex items-center gap-2 cursor-pointer disabled:opacity-45"
            >
              <AlertOctagon className="w-3.5 h-3.5" />
              <span>I Hated This — Force Pivot Diagnosis</span>
            </button>
          </div>
        </div>
      </div>

      {/* 90-Day High-Accountability Roadmap */}
      <div className="burgundy-card rounded-2xl p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
          <div>
            <div className="text-xs font-mono-data text-gold uppercase tracking-wider mb-1">
              90-Day Execution Plan · {completedCount}/{milestones.length} Complete
            </div>
            <h3 className="font-display-gold text-2xl sm:text-3xl font-bold">
              Weekly Proof-of-Work Milestones
            </h3>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-xl bg-[#130409] border border-[#e6c262]/20">
            {([1, 2, 3] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setActiveMonth(m)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  activeMonth === m
                    ? 'bg-[#e6c262] text-[#18060b]'
                    : 'text-[#D6C2BA] hover:text-[#FAF3EC]'
                }`}
              >
                Month {m}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          {visibleMilestones.map((ms) => (
            <div
              key={ms.id}
              className={`rounded-xl p-5 border transition-colors ${
                ms.completed
                  ? 'bg-emerald-950/20 border-emerald-500/30'
                  : 'bg-[#130409] border-[#e6c262]/20'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <label className="flex items-start gap-3 cursor-pointer flex-1">
                  <input
                    type="checkbox"
                    checked={ms.completed}
                    onChange={() => onToggleMilestone(ms.id)}
                    className="mt-1 accent-[#e6c262] w-4 h-4"
                  />
                  <div>
                    <div className="text-xs font-mono-data text-gold">Week {ms.week}</div>
                    <h4 className="text-base font-bold text-[#FAF3EC] mt-0.5">{ms.title}</h4>
                    <p className="text-xs text-[#E6D5CC] mt-1 leading-relaxed">
                      <span className="text-gold-soft font-medium">Deliverable: </span>
                      {ms.deliverable}
                    </p>
                    <p className="text-xs text-[#D6C2BA] mt-1">
                      <span className="font-mono-data text-emerald-300">Verify via: </span>
                      {ms.verificationMetric}
                    </p>
                  </div>
                </label>
              </div>

              <div className="mt-3 pt-3 border-t border-white/10 flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={ms.studentNote ?? ''}
                  onChange={(e) => onUpdateMilestoneNote(ms.id, e.target.value)}
                  placeholder="Log actual link, output, or honest reason if missed..."
                  className="flex-1 rounded-lg bg-[#240b13] border border-white/10 px-3 py-2 text-xs text-[#FAF3EC] focus:outline-none focus:border-[#e6c262]"
                />
                <button
                  type="button"
                  disabled={isCopilotBusy}
                  onClick={() =>
                    onReportToCopilot(
                      `Week ${ms.week} (${ms.title}) status: ${
                        ms.completed ? 'COMPLETED' : 'INCOMPLETE'
                      }. Student log: ${ms.studentNote || 'No note provided.'}`,
                      'milestone_checkin',
                    )
                  }
                  className="px-3.5 py-2 rounded-lg border border-[#e6c262]/35 text-xs font-semibold text-gold hover:bg-[#e6c262]/10 flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Check In With AI</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
