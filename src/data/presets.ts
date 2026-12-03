import { StudentDossier } from '../types/dossier';

export function createEmptyDossier(): StudentDossier {
  return {
    studentName: '',
    hasSeenTutorial: false,
    activeView: 'assessment',
    assessmentRound: 1,
    round1: {
      currentEducation: 'High School Senior (Grade 12)',
      subjects: [
        { name: 'Mathematics / Calculus', score: 75 },
        { name: 'Physics / Sciences', score: 72 },
        { name: 'Literature / Writing', score: 80 },
        { name: 'Economics / Business', score: 78 },
        { name: 'Coding / Computer Science', score: 70 },
      ],
      competitiveExams: '',
      lowestGradeReason: '',
      financialRunway: '1–2 years family support while studying',
      familyPressure: 'Moderate — wants a stable, respected career',
      relocateWillingness: 'Open to major hubs in my country',
      dailyScreenTimeHours: 4.5,
    },
    round2: {
      tenYearVision: '',
      successDefinition: ['Financial Independence', 'Mastery of a Craft'],
      corePrinciples: ['Radical Honesty', 'Build Real Value'],
      personalPrincipleNote: '',
      dreamCareers: ['', ''],
      whyDreamCareers: '',
      biggestFear: '',
    },
    round3: {
      energySource: 'Ambivert',
      ambiguityTolerance: 6,
      boringWorkReaction: '',
      stressResponse: '',
      criticismReaction: '',
      emotionalDrivers: ['Driven by Curiosity'],
      riskAppetite: 'Balanced',
      sleepAndFocus: '',
    },
    round4: {
      passiveConsumption: [
        { activity: 'YouTube / Short-form Video', hoursPerWeek: 10 },
        { activity: 'Gaming / Streaming', hoursPerWeek: 5 },
      ],
      activeCreation: [
        { activity: 'Self-taught Projects / Writing / Building', hoursPerWeek: 3 },
      ],
      selfInitiatedProof: '',
    },
    contradictions: [],
    verifiedStrengths: [],
    executionConsistencyScore: 60,
    verdict: null,
    lockedPathKey: null,
    lockedPathName: null,
    roadmap: null,
    chatHistory: [],
    lastUpdated: new Date().toISOString(),
  };
}

export function createSampleAnanyaDossier(): StudentDossier {
  return {
    studentName: 'Ananya Sharma',
    hasSeenTutorial: true,
    activeView: 'assessment',
    assessmentRound: 4,
    round1: {
      currentEducation: 'First-Year Undergraduate (General Studies)',
      subjects: [
        { name: 'Mathematics / Calculus', score: 58 },
        { name: 'Physics / Sciences', score: 61 },
        { name: 'Literature / Writing', score: 88 },
        { name: 'Economics / Business', score: 84 },
        { name: 'Coding / Computer Science', score: 63 },
      ],
      competitiveExams: '94th percentile Verbal & Logical Reasoning; 54th percentile Quantitative',
      lowestGradeReason:
        'My Calculus professor rushed through proofs and the grading curve was unfair, plus I got distracted before finals.',
      financialRunway: 'Family can cover 3 years of tuition, expects high-paying job right after graduation',
      familyPressure: 'High — parents constantly compare me with cousins who are software engineers at big tech firms',
      relocateWillingness: 'Willing to move to any major tech or financial city',
      dailyScreenTimeHours: 6.5,
    },
    round2: {
      tenYearVision:
        'Leading a respected team at a fast-growing company, earning high income, traveling comfortably, and having creative say in big decisions.',
      successDefinition: ['High Income & Wealth', 'Status & Respect', 'Creative Freedom'],
      corePrinciples: ['Never Burn Bridges', 'Protect Family Security', 'Meaningful Human Impact'],
      personalPrincipleNote:
        'I refuse to sit isolated in a basement never talking to people; I need my work to connect with human behavior.',
      dreamCareers: ['AI / Software Engineer', 'Quantitative Research Analyst'],
      whyDreamCareers:
        'Because CS and Quant pay the highest starting salaries right out of college and everyone says AI is the future.',
      biggestFear: 'Graduating into a low-paying dead-end role and disappointing my parents.',
    },
    round3: {
      energySource: 'Extrovert',
      ambiguityTolerance: 5,
      boringWorkReaction:
        'I get restless and procrastinate when I have to stare at dry syntax errors or repetitive spreadsheets alone for hours.',
      stressResponse:
        'I overthink deadlines, feel anxious when stuck without someone to bounce ideas off, and tend to switch tasks.',
      criticismReaction:
        'I take blunt rejection personally for a day or two, though I bounce back if someone explains the reasoning clearly.',
      emotionalDrivers: ['External Recognition', 'Empathy & Persuasion', 'Fear of Falling Behind'],
      riskAppetite: 'Low (Guaranteed Salary)',
      sleepAndFocus: 'Sleep ~6 hrs, 1.5 hrs true uninterrupted focus/day; phone stays next to desk.',
    },
    round4: {
      passiveConsumption: [
        { activity: 'Tech & Career YouTubers / Podcasts', hoursPerWeek: 12 },
        { activity: 'Instagram / Short Video Scrolling', hoursPerWeek: 14 },
      ],
      activeCreation: [
        { activity: 'Personal Coding / Technical Building', hoursPerWeek: 0 },
        { activity: 'Writing Essays, Club Strategy & Pitch Decks', hoursPerWeek: 7 },
      ],
      selfInitiatedProof:
        'Organized a 240-person university debate & consumer pitch summit, wrote 15 behavioral economics essays on Substack, and coached juniors on public speaking.',
    },
    contradictions: [],
    verifiedStrengths: [],
    executionConsistencyScore: 48,
    verdict: null,
    lockedPathKey: null,
    lockedPathName: null,
    roadmap: null,
    chatHistory: [],
    lastUpdated: new Date().toISOString(),
  };
}
