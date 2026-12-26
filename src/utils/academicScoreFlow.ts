export type CognitivePillarId =
  | 'attention'
  | 'memory'
  | 'perception'
  | 'language'
  | 'thinking-problem-solving'
  | 'human-intelligence';

export interface CognitivePillar {
  id: CognitivePillarId;
  label: string;
  shortNote: string;
}

export interface ScoreBandProfile {
  id: 'foundational' | 'guided' | 'core' | 'accelerated' | 'enrichment';
  scoreMin: number;
  scoreMax: number;
  bandTitle: string;
  bellCurveRangeLabel: string;
  standardScoreRange: string;
  parentSummary: string;
  neuroplasticityTip: string;
  recommendedSlugs: string[];
  primaryPillars: CognitivePillarId[];
  recommendedStageIndex: number;
  stageTailoredNote: string;
  staircaseStepIndex: number;
  staircaseBenefits: string[];
}

export const COGNITIVE_PILLARS: CognitivePillar[] = [
  {
    id: 'human-intelligence',
    label: 'Human Intelligence',
    shortNote: 'Connecting ideas across patterns and everyday reasoning',
  },
  {
    id: 'perception',
    label: 'Perception',
    shortNote: 'Visual discrimination, spatial awareness, and detail noticing',
  },
  {
    id: 'language',
    label: 'Language',
    shortNote: 'Early reading, vocabulary, expression, and comprehension',
  },
  {
    id: 'attention',
    label: 'Attention',
    shortNote: 'Sustained calm focus without rushing or distraction',
  },
  {
    id: 'thinking-problem-solving',
    label: 'Thinking & Problem Solving',
    shortNote: 'Breaking tasks into clear, manageable steps',
  },
  {
    id: 'memory',
    label: 'Memory',
    shortNote: 'Visual recall, sequence retention, and working memory',
  },
];

export const SCORE_BAND_PROFILES: ScoreBandProfile[] = [
  {
    id: 'foundational',
    scoreMin: 0,
    scoreMax: 39,
    bandTitle: 'Foundational Support Focus',
    bellCurveRangeLabel: 'Significantly below average range',
    standardScoreRange: '< 70',
    parentSummary:
      'Focuses on gentle, confidence-first sensory-motor and attention building. Short, calm activities help your child succeed on step one without overwhelm.',
    neuroplasticityTip:
      'Frequent 10-minute visual & tactile routines strengthen early neural pathways gently.',
    recommendedSlugs: [
      'concentration-training',
      'memory-training',
      'visual-perception',
    ],
    primaryPillars: ['attention', 'perception', 'memory'],
    recommendedStageIndex: 0,
    stageTailoredNote:
      'Starts with calm baseline observation and short single-step attention games.',
    staircaseStepIndex: 2,
    staircaseBenefits: [
      'Gentle 1-on-1 Pacing',
      'Calm Attention Habits',
      'Visual & Motor Cues',
      'Small Confidence Wins',
      'Zero Rush Learning',
      'Parent Guided Steps',
    ],
  },
  {
    id: 'guided',
    scoreMin: 40,
    scoreMax: 59,
    bandTitle: 'Guided Skill Building',
    bellCurveRangeLabel: 'Below average range',
    standardScoreRange: '70 – 84',
    parentSummary:
      'Targets working memory, clear step-by-step problem breakdown, and steady reading/number foundations to turn classroom hesitation into clarity.',
    neuroplasticityTip:
      'Consistent daily repetition helps bridge short-term recall into lasting understanding.',
    recommendedSlugs: [
      'memory-training',
      'concentration-training',
      'problem-solving-skills',
    ],
    primaryPillars: ['memory', 'attention', 'language'],
    recommendedStageIndex: 1,
    stageTailoredNote:
      'Focuses on custom-paced memory & recall exercises before increasing difficulty.',
    staircaseStepIndex: 3,
    staircaseBenefits: [
      'Stronger Recall Habits',
      'Step-by-Step Clarity',
      'Better Classroom Focus',
      'Early Reading Support',
      'Patient Repetition',
      'Steady Daily Growth',
    ],
  },
  {
    id: 'core',
    scoreMin: 60,
    scoreMax: 79,
    bandTitle: 'Steady Core Growth',
    bellCurveRangeLabel: 'Within average range',
    standardScoreRange: '85 – 114',
    parentSummary:
      'Builds deeper concentration stamina, logical deduction, and structured problem-solving so schoolwork feels smoother and more independent.',
    neuroplasticityTip:
      'Balanced challenge across logic, memory, and math builds resilient thinking habits.',
    recommendedSlugs: [
      'logical-reasoning',
      'mathematical-thinking',
      'problem-solving-skills',
    ],
    primaryPillars: ['thinking-problem-solving', 'memory', 'attention'],
    recommendedStageIndex: 2,
    stageTailoredNote:
      'Emphasizes daily structured thinking sessions that build independent focus.',
    staircaseStepIndex: 4,
    staircaseBenefits: [
      'Sharp Memory & Focus',
      'Logical Reasoning',
      'Independent Thinking',
      'Confident Communication',
      'Structured Habits',
      'Strong School Foundation',
    ],
  },
  {
    id: 'accelerated',
    scoreMin: 80,
    scoreMax: 91,
    bandTitle: 'Accelerated Thinking',
    bellCurveRangeLabel: 'Above average range',
    standardScoreRange: '115 – 129',
    parentSummary:
      'Channels strong classroom performance into multi-step reasoning, faster pattern synthesis, and creative problem-solving.',
    neuroplasticityTip:
      'Varied multi-step challenges keep neural networks flexible and prevent passive coasting.',
    recommendedSlugs: [
      'iq-development',
      'mathematical-thinking',
      'creative-intelligence',
    ],
    primaryPillars: [
      'thinking-problem-solving',
      'human-intelligence',
      'perception',
    ],
    recommendedStageIndex: 2,
    stageTailoredNote:
      'Introduces multi-step patterns and creative divergence to stretch reasoning.',
    staircaseStepIndex: 6,
    staircaseBenefits: [
      'Multi-Step Deduction',
      'Fast Pattern Synthesis',
      'Creative Divergence',
      'Math Fluency',
      'Curiosity Driven',
      'Confident Expression',
    ],
  },
  {
    id: 'enrichment',
    scoreMin: 92,
    scoreMax: 100,
    bandTitle: 'Enrichment & Mastery',
    bellCurveRangeLabel: 'Significantly above average range',
    standardScoreRange: '130 – 145+',
    parentSummary:
      'Nurtures high-potential learners with abstract visual-spatial challenges, open-ended creative synthesis, and calm intellectual depth.',
    neuroplasticityTip:
      'Open-ended synthesis and spatial rotation deepen higher-order executive connections.',
    recommendedSlugs: [
      'creative-intelligence',
      'visual-perception',
      'iq-development',
    ],
    primaryPillars: [
      'human-intelligence',
      'thinking-problem-solving',
      'perception',
    ],
    recommendedStageIndex: 3,
    stageTailoredNote:
      'Tracks higher-order creative synthesis and visible mastery milestones.',
    staircaseStepIndex: 8,
    staircaseBenefits: [
      'Abstract Spatial Logic',
      'Creative Synthesis',
      'Deep Executive Focus',
      'Original Thinking',
      'Advanced Problem Solving',
      'Joyful Mastery',
    ],
  },
];

export function clampAcademicScore(raw: number): number {
  if (!Number.isFinite(raw)) return 72;
  return Math.max(0, Math.min(100, Math.round(raw)));
}

export function getScoreProfile(score: number): ScoreBandProfile {
  const s = clampAcademicScore(score);
  return (
    SCORE_BAND_PROFILES.find((b) => s >= b.scoreMin && s <= b.scoreMax) ??
    SCORE_BAND_PROFILES[2]
  );
}

/**
 * Maps an Academic Score (0–100%) smoothly onto an illustrative Standard Score (55–145)
 * for the Bell Curve visualization. Strictly educational/illustrative — not a diagnosis.
 */
export function academicScoreToStandardPosition(score: number): number {
  const s = clampAcademicScore(score);
  // Piecewise linear mapping aligned with the 5 educational bands:
  // 0->55, 40->70, 60->85, 80->115, 92->130, 100->145
  if (s <= 40) return 55 + (s / 40) * 15;
  if (s <= 60) return 70 + ((s - 40) / 20) * 15;
  if (s <= 80) return 85 + ((s - 60) / 20) * 30;
  if (s <= 92) return 115 + ((s - 80) / 12) * 15;
  return 130 + ((s - 92) / 8) * 15;
}
