import { useEffect, useState } from 'react';
import { FileText } from 'lucide-react';
import AdvisorCopilotView from './components/AdvisorCopilotView';
import AssessmentWizard from './components/AssessmentWizard';
import CrossExamView from './components/CrossExamView';
import EarnRoiView from './components/EarnRoiView';
import LivingDossierSidebar from './components/LivingDossierSidebar';
import RoadmapView from './components/RoadmapView';
import TutorialGate from './components/TutorialGate';
import VerdictView from './components/VerdictView';
import { createEmptyDossier, createSampleAnanyaDossier } from './data/presets';
import { AppView, StudentDossier } from './types/dossier';

const STORAGE_KEY = 'verdict_student_dossier_v1';

function loadInitialDossier(): StudentDossier {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return JSON.parse(raw) as StudentDossier;
    }
  } catch {
    // ignore corrupted localStorage
  }
  return createEmptyDossier();
}

export default function App() {
  const [dossier, setDossier] = useState<StudentDossier>(loadInitialDossier);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isGeneratingVerdict, setIsGeneratingVerdict] = useState(false);
  const [isLockingPath, setIsLockingPath] = useState(false);
  const [isCopilotBusy, setIsCopilotBusy] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [mobileDossierOpen, setMobileDossierOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(dossier));
    } catch {
      // ignore quota errors
    }
  }, [dossier]);

  const updateDossier = (updater: (prev: StudentDossier) => StudentDossier) => {
    setDossier((prev) => ({
      ...updater(prev),
      lastUpdated: new Date().toISOString(),
    }));
  };

  const setActiveView = (view: AppView) => {
    setApiError(null);
    updateDossier((prev) => ({ ...prev, activeView: view }));
  };

  const handleLoadSample = () => {
    setApiError(null);
    setDossier(createSampleAnanyaDossier());
  };

  const handleReset = () => {
    setApiError(null);
    const fresh = createEmptyDossier();
    fresh.hasSeenTutorial = true;
    setDossier(fresh);
  };

  const handleFinishAssessment = async () => {
    setApiError(null);
    setIsAnalyzing(true);
    try {
      const res = await fetch('/api/analyze-contradictions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dossier }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to run contradiction audit.');
      }

      updateDossier((prev) => ({
        ...prev,
        contradictions: data.contradictions,
        verifiedStrengths: data.verifiedStrengths,
        executionConsistencyScore: data.executionConsistencyScore,
        activeView: 'cross_exam',
      }));
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Unable to reach AI audit server.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAnswerFlag = (flagId: string, answer: string) => {
    updateDossier((prev) => ({
      ...prev,
      contradictions: prev.contradictions.map((c) =>
        c.id === flagId
          ? { ...c, studentResponse: answer, resolved: answer.trim().length >= 8 }
          : c,
      ),
    }));
  };

  const handleGenerateVerdict = async () => {
    setApiError(null);
    setIsGeneratingVerdict(true);
    try {
      const res = await fetch('/api/generate-verdict', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dossier }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to generate Career Verdict.');
      }

      updateDossier((prev) => ({
        ...prev,
        verdict: data.verdict,
        activeView: 'verdict',
      }));
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Unable to generate Career Verdict.');
    } finally {
      setIsGeneratingVerdict(false);
    }
  };

  const handleLockPath = async (pathKey: 'optimalAsymmetric' | 'highRiskContrarian') => {
    if (!dossier.verdict) return;
    if (dossier.lockedPathKey === pathKey && dossier.roadmap) {
      setActiveView('roadmap');
      return;
    }

    const lockedPath = dossier.verdict.paths[pathKey];
    setApiError(null);
    setIsLockingPath(true);
    try {
      const res = await fetch('/api/generate-roadmap', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ dossier, lockedPath }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to build 90-day execution roadmap.');
      }

      updateDossier((prev) => ({
        ...prev,
        lockedPathKey: pathKey,
        lockedPathName: lockedPath.title,
        roadmap: data.roadmap,
        activeView: 'roadmap',
      }));
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Unable to generate roadmap.');
    } finally {
      setIsLockingPath(false);
    }
  };

  const handleCopilotQuery = async (message: string, eventType = 'advisor_query') => {
    setApiError(null);
    setIsCopilotBusy(true);
    const userMsgId = `u-${Date.now()}`;
    const userMsg = {
      id: userMsgId,
      role: 'user' as const,
      content: message,
      timestamp: new Date().toISOString(),
    };

    try {
      const res = await fetch('/api/copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dossier: { ...dossier, chatHistory: [...dossier.chatHistory, userMsg] },
          message,
          eventType,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'AI Mentor failed to respond.');
      }

      const aiMsg = {
        id: `a-${Date.now()}`,
        role: 'assistant' as const,
        content: data.reply,
        timestamp: new Date().toISOString(),
        scoreDelta: data.scoreDelta,
        flaggedExcuse: data.flaggedExcuse,
      };

      updateDossier((prev) => {
        const nextScore = Math.max(
          5,
          Math.min(100, prev.executionConsistencyScore + (Number(data.scoreDelta) || 0)),
        );
        const extraFlags = data.newDelusionFlagTitle
          ? [
              ...prev.contradictions,
              {
                id: `live-${Date.now()}`,
                severity: 'warning' as const,
                title: String(data.newDelusionFlagTitle),
                evidenceGap: `Detected during check-in: ${data.flaggedExcuse || message}`,
                followUpQuestion: 'Address this pattern directly with concrete execution.',
                resolved: false,
              },
            ]
          : prev.contradictions;

        return {
          ...prev,
          executionConsistencyScore: nextScore,
          contradictions: extraFlags,
          chatHistory: [...prev.chatHistory, userMsg, aiMsg],
          activeView: eventType === 'advisor_query' ? prev.activeView : 'advisor',
        };
      });
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Unable to reach AI Mentor.');
    } finally {
      setIsCopilotBusy(false);
    }
  };

  const handleUpdateRealityStatus = async (
    status: 'passed' | 'hated_pivot',
    reflection: string,
  ) => {
    updateDossier((prev) =>
      prev.roadmap
        ? {
            ...prev,
            roadmap: {
              ...prev.roadmap,
              sevenDayRealityTest: {
                ...prev.roadmap.sevenDayRealityTest,
                status,
                reflection,
              },
            },
          }
        : prev,
    );

    const prompt =
      status === 'passed'
        ? `7-DAY REALITY TEST PASSED. Student reflection: "${reflection}"`
        : `7-DAY REALITY TEST FAILED — STUDENT HATED THE GRIND. Diagnose why based on my emotional personality and propose an immediate career pivot. Reflection: "${reflection}"`;

    await handleCopilotQuery(prompt, 'reality_test_checkin');
  };

  const navItems: { id: AppView; label: string }[] = [
    { id: 'assessment', label: 'Assessment' },
    { id: 'verdict', label: 'Verdict' },
    { id: 'roadmap', label: '90-Day Plan' },
    { id: 'advisor', label: 'AI Mentor' },
    { id: 'earn_roi', label: 'Earn & ROI' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[#18060b]/90 backdrop-blur-md border-b border-[#e6c262]/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setActiveView('assessment')}
            className="font-display-gold text-2xl sm:text-3xl font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          >
            VERDICT
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            {navItems.map((item) => {
              const isActive =
                dossier.activeView === item.id ||
                (item.id === 'assessment' && dossier.activeView === 'cross_exam');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (!dossier.hasSeenTutorial) {
                      updateDossier((prev) => ({
                        ...prev,
                        hasSeenTutorial: true,
                        activeView: item.id,
                      }));
                    } else {
                      setActiveView(item.id);
                    }
                  }}
                  className={`whitespace-nowrap shrink-0 transition-colors pb-0.5 cursor-pointer ${
                    isActive
                      ? 'text-gold border-b border-[#e6c262]'
                      : 'text-[#D6C2BA] hover:text-[#FAF3EC]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={dossier.studentName === 'Ananya Sharma' ? handleReset : handleLoadSample}
              className="gold-btn rounded-xl px-4 py-2 text-xs whitespace-nowrap shrink-0 cursor-pointer"
            >
              {dossier.studentName === 'Ananya Sharma' ? 'Start Fresh' : 'Load Sample'}
            </button>
          </div>
        </div>

        {/* Mobile quick nav */}
        <div className="md:hidden flex items-center gap-4 overflow-x-auto px-4 py-2 border-t border-[#e6c262]/10 text-xs">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveView(item.id)}
              className={`whitespace-nowrap shrink-0 px-2 py-1 rounded-md ${
                dossier.activeView === item.id ? 'text-gold font-semibold' : 'text-[#D6C2BA]'
              }`}
            >
              {item.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setMobileDossierOpen(true)}
            className="ml-auto whitespace-nowrap shrink-0 text-gold flex items-center gap-1 font-medium"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Dossier</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      {!dossier.hasSeenTutorial ? (
        <TutorialGate
          onCompleteTutorial={() =>
            updateDossier((prev) => ({ ...prev, hasSeenTutorial: true }))
          }
          onSkipTutorial={() =>
            updateDossier((prev) => ({ ...prev, hasSeenTutorial: true }))
          }
          onLoadSample={handleLoadSample}
        />
      ) : (
        <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-7 flex gap-7 items-start">
          <div className="flex-1 min-w-0">
            {dossier.activeView === 'assessment' && (
              <AssessmentWizard
                dossier={dossier}
                onUpdate={updateDossier}
                onFinishAssessment={handleFinishAssessment}
                isAnalyzing={isAnalyzing}
                apiError={apiError}
              />
            )}

            {dossier.activeView === 'cross_exam' && (
              <CrossExamView
                dossier={dossier}
                onAnswerFlag={handleAnswerFlag}
                onGenerateVerdict={handleGenerateVerdict}
                onBackToEdit={() => setActiveView('assessment')}
                isGenerating={isGeneratingVerdict}
                apiError={apiError}
              />
            )}

            {dossier.activeView === 'verdict' && (
              <VerdictView
                dossier={dossier}
                onLockPath={handleLockPath}
                isLocking={isLockingPath}
                onGoToAssessment={() => setActiveView('assessment')}
                apiError={apiError}
              />
            )}

            {dossier.activeView === 'roadmap' && (
              <RoadmapView
                dossier={dossier}
                onToggleMilestone={(id) =>
                  updateDossier((prev) =>
                    prev.roadmap
                      ? {
                          ...prev,
                          roadmap: {
                            ...prev.roadmap,
                            milestones: prev.roadmap.milestones.map((m) =>
                              m.id === id ? { ...m, completed: !m.completed } : m,
                            ),
                          },
                        }
                      : prev,
                  )
                }
                onUpdateMilestoneNote={(id, note) =>
                  updateDossier((prev) =>
                    prev.roadmap
                      ? {
                          ...prev,
                          roadmap: {
                            ...prev.roadmap,
                            milestones: prev.roadmap.milestones.map((m) =>
                              m.id === id ? { ...m, studentNote: note } : m,
                            ),
                          },
                        }
                      : prev,
                  )
                }
                onReportToCopilot={handleCopilotQuery}
                onUpdateRealityStatus={handleUpdateRealityStatus}
                onGoToVerdict={() => setActiveView('verdict')}
                isCopilotBusy={isCopilotBusy}
              />
            )}

            {dossier.activeView === 'advisor' && (
              <AdvisorCopilotView
                dossier={dossier}
                onSendMessage={(msg) => handleCopilotQuery(msg, 'advisor_query')}
                isBusy={isCopilotBusy}
                apiError={apiError}
              />
            )}

            {dossier.activeView === 'earn_roi' && <EarnRoiView dossier={dossier} />}
          </div>

          <LivingDossierSidebar
            dossier={dossier}
            mobileOpen={mobileDossierOpen}
            onCloseMobile={() => setMobileDossierOpen(false)}
          />
        </main>
      )}
    </div>
  );
}
