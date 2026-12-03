import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const MODEL_NAME = 'gemini-4-hydrogen';

const SYSTEM_INSTRUCTION = `You are VERDICT — an elite, radically honest career strategist combining the analytical standards of a top university admissions dean and a sharp venture partner.

CORE CONSTRAINTS (MANDATORY):
- NEVER start a response with "That's a great goal!", "It's completely normal to feel this way!", "Here are some options.", or any generic motivational fluff.
- Start IMMEDIATELY with an analytical observation, a pointed question, or a hard truth.
- Treat the student as an intelligent adult capable of handling unfiltered reality.
- Never be abusive or mean-spirited, yet be uncompromising on excuses, logical contradictions, and wishful thinking.
- Back every claim with cold logic, statistical reality, market competition math, and cross-examination of the student's exact grades, emotional personality, principles, and weekly hours.`;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY is not configured in the server environment.');
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function handleApiError(res: express.Response, error: unknown, context: string) {
  console.error(`[VERDICT API Error - ${context}]:`, error);
  const message =
    error instanceof Error ? error.message : 'An unexpected AI service error occurred.';
  const status = message.includes('GEMINI_API_KEY') ? 500 : 502;
  res.status(status).json({ error: message, context });
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '2mb' }));

  // 1. Contradiction Detector & Cross-Examination Engine
  app.post('/api/analyze-contradictions', async (req, res) => {
    try {
      const { dossier } = req.body;
      if (!dossier) {
        res.status(400).json({ error: 'Dossier payload is required.' });
        return;
      }

      const ai = getAiClient();
      const prompt = `Cross-examine this student's complete 4-round profile for logical contradictions, delusion gaps, verified strengths, and initial execution discipline.

STUDENT DOSSIER DATA:
${JSON.stringify({
  studentName: dossier.studentName,
  round1_academic: dossier.round1,
  round2_lifeGoalsAndPrinciples: dossier.round2,
  round3_emotionalPersonality: dossier.round3,
  round4_creationVsConsumption: dossier.round4,
}, null, 2)}

INSTRUCTIONS:
1. Identify 2 to 4 sharp "Delusion Alerts" (contradictions between their dream careers/principles/self-image and their actual marks, emotional stress tolerance, passive screen time, or zero self-initiated proof-of-work). If they genuinely have strong alignment, still surface the hardest 2 blind spots or risks they haven't priced in.
2. Identify 3 to 4 "Verified Strengths" strictly grounded in real evidence from their grades, creation hours, or honest self-awareness.
3. Calculate an initial realistic Execution Consistency Score (0 to 100) based on creation-to-consumption ratio, sleep/focus discipline, screen time, and accountability in their lowest-grade explanation.
4. For each Delusion Alert, write a sharp, direct follow-up interrogation question forcing them to confront the exact gap.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              contradictions: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    id: { type: Type.STRING },
                    severity: { type: Type.STRING },
                    title: { type: Type.STRING },
                    evidenceGap: { type: Type.STRING },
                    followUpQuestion: { type: Type.STRING },
                  },
                  required: ['id', 'severity', 'title', 'evidenceGap', 'followUpQuestion'],
                },
              },
              verifiedStrengths: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              executionConsistencyScore: {
                type: Type.INTEGER,
              },
            },
            required: ['contradictions', 'verifiedStrengths', 'executionConsistencyScore'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      const contradictions = (parsed.contradictions ?? []).map((c: Record<string, unknown>, idx: number) => ({
        id: String(c.id || `flag-${idx + 1}`),
        severity: c.severity === 'critical' ? 'critical' : 'warning',
        title: String(c.title || 'Unexamined Gap'),
        evidenceGap: String(c.evidenceGap || ''),
        followUpQuestion: String(c.followUpQuestion || ''),
        resolved: false,
      }));

      res.json({
        contradictions,
        verifiedStrengths: parsed.verifiedStrengths ?? [],
        executionConsistencyScore: Math.max(10, Math.min(100, Number(parsed.executionConsistencyScore) || 55)),
      });
    } catch (error) {
      handleApiError(res, error, 'analyze-contradictions');
    }
  });

  // 2. Intellectual Verdict Report Generator
  app.post('/api/generate-verdict', async (req, res) => {
    try {
      const { dossier } = req.body;
      if (!dossier) {
        res.status(400).json({ error: 'Dossier payload is required.' });
        return;
      }

      const ai = getAiClient();
      const prompt = `Generate the complete Intellectual Career Verdict for this student, incorporating their 4 rounds of academic, life-goal, emotional personality, and output data PLUS their cross-examination answers.

FULL STUDENT DATA:
${JSON.stringify({
  studentName: dossier.studentName,
  round1_academic: dossier.round1,
  round2_lifeGoalsAndPrinciples: dossier.round2,
  round3_emotionalPersonality: dossier.round3,
  round4_creationVsConsumption: dossier.round4,
  crossExamAnswers: dossier.contradictions,
  verifiedStrengths: dossier.verifiedStrengths,
  executionConsistencyScore: dossier.executionConsistencyScore,
}, null, 2)}

INSTRUCTIONS:
1. Executive Summary: 2–3 razor-sharp sentences directly stating the truth of where they stand and what path aligns with their actual brain wiring, emotional profile, and life principles.
2. Brutal Reality Audit: Exactly 3 bullet items mixing verified strengths and self-deceptions.
3. The 3 Paths Matrix:
   - optimalAsymmetric: Highest probability of top-1% outcome given their exact strengths, emotional temperament, and constraints. Give concrete "whereToGo" (specific degrees, ecosystems, cities, communities) and "howToReachThere" (3–4 concrete sequential steps).
   - highRiskContrarian: A bolder, harder option that works ONLY if they fix specific flaws named explicitly.
   - trapPath: What they think they want (or are drifting toward) with a mathematical/market explanation of why they will burn out or lose to better-wired competitors.
4. whereToGo: Concrete target institutions/ecosystems, immediate next steps (this month), target entry roles, and realistic income progression timeline.`;

      const pathProperties = {
        title: { type: Type.STRING },
        fitProbability: { type: Type.INTEGER },
        coreThesis: { type: Type.STRING },
        whereToGo: { type: Type.STRING },
        howToReachThere: { type: Type.ARRAY, items: { type: Type.STRING } },
        requiredFlawFix: { type: Type.STRING },
        incomeTrajectory: { type: Type.STRING },
      };

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              executiveSummary: { type: Type.STRING },
              brutalRealityAudit: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    type: { type: Type.STRING },
                    headline: { type: Type.STRING },
                    detail: { type: Type.STRING },
                  },
                  required: ['type', 'headline', 'detail'],
                },
              },
              paths: {
                type: Type.OBJECT,
                properties: {
                  optimalAsymmetric: {
                    type: Type.OBJECT,
                    properties: pathProperties,
                    required: Object.keys(pathProperties),
                  },
                  highRiskContrarian: {
                    type: Type.OBJECT,
                    properties: pathProperties,
                    required: Object.keys(pathProperties),
                  },
                  trapPath: {
                    type: Type.OBJECT,
                    properties: {
                      ...pathProperties,
                      mathMarketBreakdown: { type: Type.STRING },
                    },
                    required: [...Object.keys(pathProperties), 'mathMarketBreakdown'],
                  },
                },
                required: ['optimalAsymmetric', 'highRiskContrarian', 'trapPath'],
              },
              whereToGo: {
                type: Type.OBJECT,
                properties: {
                  targetInstitutionsOrHubs: { type: Type.ARRAY, items: { type: Type.STRING } },
                  immediateNextSteps: { type: Type.ARRAY, items: { type: Type.STRING } },
                  entryRoles: { type: Type.ARRAY, items: { type: Type.STRING } },
                  realisticIncomeTimeline: { type: Type.STRING },
                },
                required: [
                  'targetInstitutionsOrHubs',
                  'immediateNextSteps',
                  'entryRoles',
                  'realisticIncomeTimeline',
                ],
              },
            },
            required: ['executiveSummary', 'brutalRealityAudit', 'paths', 'whereToGo'],
          },
        },
      });

      const verdict = JSON.parse((response.text ?? '{}').trim());
      res.json({ verdict });
    } catch (error) {
      handleApiError(res, error, 'generate-verdict');
    }
  });

  // 3. 90-Day High-Accountability Roadmap + 7-Day Reality Test Generator
  app.post('/api/generate-roadmap', async (req, res) => {
    try {
      const { dossier, lockedPath } = req.body;
      if (!dossier || !lockedPath) {
        res.status(400).json({ error: 'Dossier and lockedPath are required.' });
        return;
      }

      const ai = getAiClient();
      const prompt = `The student has locked in the career path: "${lockedPath.title}".
Create:
1. A "7-Day Reality Test" designed to simulate the single most boring, stressful, or unglamorous 20% of this career so we find out immediately if they actually tolerate the real work before wasting years on a degree. Include a concrete deliverable and 7 daily checklist items.
2. A 90-Day High-Accountability Roadmap split into 12 weekly milestones (4 weeks in Month 1, 4 in Month 2, 4 in Month 3) tailored to their financial runway, emotional wiring, and current academic gaps.

STUDENT CONTEXT:
${JSON.stringify({
  studentName: dossier.studentName,
  lockedPath,
  round1: dossier.round1,
  round2: dossier.round2,
  round3: dossier.round3,
  round4: dossier.round4,
}, null, 2)}`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              sevenDayRealityTest: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  whyItSucks: { type: Type.STRING },
                  concreteDeliverable: { type: Type.STRING },
                  dailyChecklist: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: ['title', 'whyItSucks', 'concreteDeliverable', 'dailyChecklist'],
              },
              milestones: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    week: { type: Type.INTEGER },
                    month: { type: Type.INTEGER },
                    title: { type: Type.STRING },
                    deliverable: { type: Type.STRING },
                    verificationMetric: { type: Type.STRING },
                  },
                  required: ['week', 'month', 'title', 'deliverable', 'verificationMetric'],
                },
              },
            },
            required: ['sevenDayRealityTest', 'milestones'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      const roadmap = {
        sevenDayRealityTest: {
          ...parsed.sevenDayRealityTest,
          status: 'pending',
        },
        milestones: (parsed.milestones ?? []).map((m: Record<string, unknown>, idx: number) => ({
          id: `week-${m.week ?? idx + 1}`,
          week: Number(m.week ?? idx + 1),
          month: (Number(m.month) === 2 ? 2 : Number(m.month) === 3 ? 3 : 1) as 1 | 2 | 3,
          title: String(m.title ?? ''),
          deliverable: String(m.deliverable ?? ''),
          verificationMetric: String(m.verificationMetric ?? ''),
          completed: false,
        })),
      };

      res.json({ roadmap });
    } catch (error) {
      handleApiError(res, error, 'generate-roadmap');
    }
  });

  // 4. Persistent Career Agent Co-Pilot (Interactive AI Advisor & Accountability Check-In)
  app.post('/api/copilot', async (req, res) => {
    try {
      const { dossier, message, eventType } = req.body;
      if (!dossier || !message) {
        res.status(400).json({ error: 'Dossier and message are required.' });
        return;
      }

      const ai = getAiClient();
      const prompt = `EVENT TYPE: ${eventType || 'advisor_query'}
STUDENT MESSAGE: "${message}"

LIVING DOSSIER CONTEXT (remember every grade, excuse, emotional trait, life principle, and contradiction):
${JSON.stringify({
  studentName: dossier.studentName,
  round1: dossier.round1,
  round2: dossier.round2,
  round3: dossier.round3,
  round4: dossier.round4,
  contradictions: dossier.contradictions,
  verifiedStrengths: dossier.verifiedStrengths,
  executionConsistencyScore: dossier.executionConsistencyScore,
  lockedPathName: dossier.lockedPathName,
  verdictSummary: dossier.verdict?.executiveSummary,
  sevenDayRealityTest: dossier.roadmap?.sevenDayRealityTest,
  completedMilestones: dossier.roadmap?.milestones?.filter((m: { completed: boolean }) => m.completed).length ?? 0,
  totalMilestones: dossier.roadmap?.milestones?.length ?? 0,
  recentChat: (dossier.chatHistory ?? []).slice(-6),
}, null, 2)}

INSTRUCTIONS:
- Answer their question, milestone report, or 7-day reality test reflection directly with zero fluff.
- If they give a weak excuse or blame external factors (echoing their Round 1 pattern), explicitly call out the recurring pattern and deduct 3–8 points in scoreDelta.
- If they executed hard proof-of-work or showed high accountability, credit them briefly and increase scoreDelta by +2 to +6.
- If they hated the 7-Day Reality Test, diagnose WHY based on their emotional wiring and propose a sharp tactical pivot.
- Provide actionable clarity on what exact step to take in the next 48 hours.`;

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              reply: { type: Type.STRING },
              scoreDelta: { type: Type.INTEGER },
              flaggedExcuse: { type: Type.STRING },
              newDelusionFlagTitle: { type: Type.STRING },
            },
            required: ['reply', 'scoreDelta'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json({
        reply: String(parsed.reply ?? ''),
        scoreDelta: Math.max(-15, Math.min(15, Number(parsed.scoreDelta) || 0)),
        flaggedExcuse: parsed.flaggedExcuse ? String(parsed.flaggedExcuse) : undefined,
        newDelusionFlagTitle: parsed.newDelusionFlagTitle ? String(parsed.newDelusionFlagTitle) : undefined,
      });
    } catch (error) {
      handleApiError(res, error, 'copilot');
    }
  });

  // Vite dev middleware or static dist serving
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`VERDICT server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
