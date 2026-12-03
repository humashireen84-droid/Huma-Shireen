export interface SubjectScore {
  name: string;
  score: number;
}

export interface ActivityHours {
  activity: string;
  hoursPerWeek: number;
}

export interface Round1Academic {
  currentEducation: string;
  subjects: SubjectScore[];
  competitiveExams: string;
  lowestGradeReason: string;
  financialRunway: string;
  familyPressure: string;
  relocateWillingness: string;
  dailyScreenTimeHours: number;
}

export interface Round2LifeGoals {
  tenYearVision: string;
  successDefinition: string[];
  corePrinciples: string[];
  personalPrincipleNote: string;
  dreamCareers: [string, string];
  whyDreamCareers: string;
  biggestFear: string;
}

export interface Round3EmotionalPersonality {
  energySource: 'Introvert' | 'Ambivert' | 'Extrovert';
  ambiguityTolerance: number;
  boringWorkReaction: string;
  stressResponse: string;
  criticismReaction: string;
  emotionalDrivers: string[];
  riskAppetite: 'Low (Guaranteed Salary)' | 'Balanced' | 'High (Asymmetric Equity/Research)';
  sleepAndFocus: string;
}

export interface Round4CreationVsConsumption {
  passiveConsumption: ActivityHours[];
  activeCreation: ActivityHours[];
  selfInitiatedProof: string;
}

export interface DelusionFlag {
  id: string;
  severity: 'critical' | 'warning';
  title: string;
  evidenceGap: string;
  followUpQuestion: string;
  studentResponse?: string;
  resolved: boolean;
}

export interface RealityAuditPoint {
  type: 'strength' | 'deception';
  headline: string;
  detail: string;
}

export interface CareerPathOption {
  title: string;
  fitProbability: number;
  coreThesis: string;
  whereToGo: string;
  howToReachThere: string[];
  requiredFlawFix: string;
  incomeTrajectory: string;
}

export interface TrapPathOption extends CareerPathOption {
  mathMarketBreakdown: string;
}

export interface VerdictReport {
  executiveSummary: string;
  brutalRealityAudit: RealityAuditPoint[];
  paths: {
    optimalAsymmetric: CareerPathOption;
    highRiskContrarian: CareerPathOption;
    trapPath: TrapPathOption;
  };
  whereToGo: {
    targetInstitutionsOrHubs: string[];
    immediateNextSteps: string[];
    entryRoles: string[];
    realisticIncomeTimeline: string;
  };
}

export interface SevenDayRealityTest {
  title: string;
  whyItSucks: string;
  concreteDeliverable: string;
  dailyChecklist: string[];
  status: 'pending' | 'in_progress' | 'passed' | 'hated_pivot';
  reflection?: string;
}

export interface WeeklyMilestone {
  id: string;
  week: number;
  month: 1 | 2 | 3;
  title: string;
  deliverable: string;
  verificationMetric: string;
  completed: boolean;
  studentNote?: string;
}

export interface RoadmapPlan {
  sevenDayRealityTest: SevenDayRealityTest;
  milestones: WeeklyMilestone[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  scoreDelta?: number;
  flaggedExcuse?: string;
}

export type AppView =
  | 'assessment'
  | 'cross_exam'
  | 'verdict'
  | 'roadmap'
  | 'advisor'
  | 'earn_roi';

export interface StudentDossier {
  studentName: string;
  hasSeenTutorial: boolean;
  activeView: AppView;
  assessmentRound: 1 | 2 | 3 | 4;
  round1: Round1Academic;
  round2: Round2LifeGoals;
  round3: Round3EmotionalPersonality;
  round4: Round4CreationVsConsumption;
  contradictions: DelusionFlag[];
  verifiedStrengths: string[];
  executionConsistencyScore: number;
  verdict: VerdictReport | null;
  lockedPathKey: 'optimalAsymmetric' | 'highRiskContrarian' | null;
  lockedPathName: string | null;
  roadmap: RoadmapPlan | null;
  chatHistory: ChatMessage[];
  lastUpdated: string;
}
