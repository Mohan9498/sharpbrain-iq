import type { AqQuestion, CmsStore } from '../types/cms';

export const DEFAULT_AQ_QUESTIONS: AqQuestion[] = [
  {
    id: 'aq-1',
    text: 'Does your child avoid making eye contact when talking or listening to you?',
    example: 'For example, looking away or down when you speak to them.',
    area: 'Social & Eye Contact',
  },
  {
    id: 'aq-2',
    text: 'Does your child sometimes not respond when you call their name?',
    example: 'Even when they are close by and can hear you clearly.',
    area: 'Communication',
  },
  {
    id: 'aq-3',
    text: 'Does your child rarely point to or show you things they find exciting?',
    example: 'For example, not pointing at a dog, airplane, or favorite toy to share it with you.',
    area: 'Social & Eye Contact',
  },
  {
    id: 'aq-4',
    text: 'Does your child get upset when their daily routine changes suddenly?',
    example: 'For example, taking a different route, switching meal times, or unexpected plans.',
    area: 'Routines & Play',
  },
  {
    id: 'aq-5',
    text: 'Does your child find it hard to have a back-and-forth conversation?',
    example: 'For example, talking only about one favorite topic or giving very short replies.',
    area: 'Communication',
  },
  {
    id: 'aq-6',
    text: 'Does your child prefer playing alone instead of joining other children?',
    example: 'For example, sitting separately at a park, school, or family gathering.',
    area: 'Routines & Play',
  },
  {
    id: 'aq-7',
    text: 'Does your child repeat certain movements or actions over and over?',
    example: 'For example, hand-flapping, rocking back and forth, or lining up toys.',
    area: 'Sensory & Comfort',
  },
  {
    id: 'aq-8',
    text: 'Does your child get bothered by loud sounds, bright lights, or certain clothes?',
    example: 'For example, covering their ears or disliking tags and rough fabrics.',
    area: 'Sensory & Comfort',
  },
  {
    id: 'aq-9',
    text: 'Does your child find it hard to notice when someone else is happy, sad, or upset?',
    example: 'For example, not reacting when a friend or family member is crying or smiling.',
    area: 'Social & Eye Contact',
  },
  {
    id: 'aq-10',
    text: 'Does your child stay deeply focused on one single toy, object, or topic for a long time?',
    example: 'For example, spinning one wheel or repeating facts about the same subject.',
    area: 'Routines & Play',
  },
];

export const DEFAULT_CMS_STORE: CmsStore = {
  lastUpdated: '2026-12-19T09:00:00.000Z',
  siteContent: {
    heroHeading: "Make Your Child's Brain Potential.",
    heroDescription:
      'Help your child develop stronger memory, concentration, logical thinking, communication and problem-solving skills through engaging early learning activities.',
    heroPrimaryCta: "Start Your Child's Journey",
    heroSecondaryCta: 'Explore Our Programs',
    aboutHeading: 'Nurturing Young Minds. Building Brighter Futures.',
    aboutLead:
      'Sharp Brain is an IQ Booster and Early Learning Program thoughtfully designed for children aged 1.5 to 8 years. Through engaging, activity-based sessions, we build essential thinking skills and joyful, independent learning habits.',
    aboutMission:
      'To strengthen memory, concentration, logical thinking, communication, creativity, and problem-solving abilities—alongside early reading, writing, handwriting, and motor skill development.',
    aboutVision:
      'To make learning enjoyable, build stronger minds, and help every child discover their full potential as they prepare for their academic journey.',
    trustHeading: 'Every Child Deserves the Opportunity to Think Bigger.',
    trustLead:
      'Thoughtful cognitive growth takes time, encouragement, and room to explore. Our platform avoids noisy distractions, rushed timers, and rigid labels in favour of calm, meaningful practice.',
    finalCtaHeading: 'Give Your Child a Smarter Start Today.',
    finalCtaDescription:
      'Explore our eight structured programs and request a guided introduction tailored to your learner’s curiosity and pace.',
    finalCtaButton: 'Get Started Today',
    contactEmail: 'hello@sharpbrainiq.example',
    contactPhone: '+91 9941350646',
    contactAddress: '240 Learning Commons Way, Suite 300',
    officeHours: 'Monday – Friday, 9:00 AM – 8:00 PM',
    footerDescription:
      'Calm, structured cognitive learning programs crafted to help children build lasting habits in reasoning, memory, focus, and creative problem-solving.',
    whatsappNumber: '919941350646',
    instagramUrl: 'https://www.instagram.com/sharpbrainiq',
    youtubeUrl: 'https://www.youtube.com/@sharpbrainiq',
  },
  programs: [
    {
      id: 'prog-iq-dev',
      slug: 'iq-development',
      title: 'IQ Development',
      summary:
        'A balanced foundation integrating pattern awareness, verbal sequencing, spatial reasoning, and structured thinking exercises.',
      description:
        'Our IQ Development track introduces children to multi-faceted reasoning tasks in calm, short sessions. Rather than teaching to test scores, activities strengthen the underlying habits of careful observation, comparison, and structured thought across everyday learning contexts.',
      ageBands: ['4-6', '7-9', '10-13'],
      ageLabel: 'Ages 5–13',
      iconName: 'compass',
      accent: 'navy',
      focusAreas: [
        'Pattern comparison and analogy building',
        'Multi-step rule following and sequencing',
        'Balanced verbal, visual, and quantitative prompts',
        'Reflective checking before answering',
      ],
      sessionRhythm: [
        'Warm-up observation puzzle (3 minutes)',
        'Guided core reasoning activity (12 minutes)',
        'Calm reflection prompt with hints available (5 minutes)',
      ],
      parentGuidance:
        'Encourage your child to describe how they spotted a clue rather than praising only the final answer.',
      status: 'published',
      order: 1,
    },
    {
      id: 'prog-memory',
      slug: 'memory-training',
      title: 'Memory Training',
      summary:
        'Gentle visual, auditory, and working-memory exercises that help children retain sequences, stories, and multi-step instructions.',
      description:
        'Working memory underpins reading comprehension, mental arithmetic, and classroom focus. Through playful matching grids, recall stories, and sequence builders, children practice simple strategies—such as grouping and visual association—without pressure.',
      ageBands: ['4-6', '7-9', '10-13'],
      ageLabel: 'Ages 4–12',
      iconName: 'layers',
      accent: 'lavender',
      focusAreas: [
        'Visual recall and positional memory',
        'Short-sequence ordering and reversal',
        'Chunking and storytelling association strategies',
        'Dual-step instruction retention',
      ],
      sessionRhythm: [
        'Brief focus breath and visual preview (2 minutes)',
        'Two progressive recall exercises (10 minutes)',
        'Optional recap challenge at comfortable pace (3 minutes)',
      ],
      parentGuidance:
        'Invite your child to explain their own memory trick—funny visual links often stick best.',
      status: 'published',
      order: 2,
    },
    {
      id: 'prog-logic',
      slug: 'logical-reasoning',
      title: 'Logical Reasoning',
      summary:
        'Cause-and-effect deduction, sorting, classification, and step-by-step argument puzzles designed for young thinkers.',
      description:
        'Logical reasoning teaches children to slow down, separate clues from guesses, and verify whether an idea holds up. Exercises progress gently from attribute sorting for younger learners to constraint-based deduction grids for older children.',
      ageBands: ['7-9', '10-13'],
      ageLabel: 'Ages 6–13',
      iconName: 'gitBranch',
      accent: 'slate',
      focusAreas: [
        'Deductive clue elimination',
        'Grouping by shared and contrasting rules',
        'If–then conditional thinking',
        'Spotting contradictions calmly',
      ],
      sessionRhythm: [
        'Quick sorting warm-up (4 minutes)',
        'Layered clue puzzle with visual markers (12 minutes)',
        'Explain-your-rule check-in (4 minutes)',
      ],
      parentGuidance:
        'When a guess doesn’t fit, treat it as a useful clue that narrows down the remaining options.',
      status: 'published',
      order: 3,
    },
    {
      id: 'prog-concentration',
      slug: 'concentration-training',
      title: 'Concentration Training',
      summary:
        'Uncluttered attention-building routines that nurture sustained focus, calm visual scanning, and thoughtful task completion.',
      description:
        'Designed specifically without flashing rewards or loud timers, Concentration Training helps children settle into a single task and carry it steadily to completion. Activities strengthen selective attention, impulse pause, and careful visual tracking.',
      ageBands: ['4-6', '7-9'],
      ageLabel: 'Ages 4–11',
      iconName: 'target',
      accent: 'sage',
      focusAreas: [
        'Sustained single-task attention',
        'Selective visual scanning and detail noticing',
        'Pause-and-check habits before acting',
        'Smooth transitions between short tasks',
      ],
      sessionRhythm: [
        'Settling dot-path visual warm-up (3 minutes)',
        'Focused spot-and-match activity (8 minutes)',
        'Wrap-up noticing exercise (4 minutes)',
      ],
      parentGuidance:
        'A quiet desk and predictable short duration build steadier focus than long study stretches.',
      status: 'published',
      order: 4,
    },
    {
      id: 'prog-math',
      slug: 'mathematical-thinking',
      title: 'Mathematical Thinking',
      summary:
        'Intuitive number sense, estimation, balance reasoning, and visual pattern arithmetic beyond rote memorisation.',
      description:
        'Mathematical Thinking invites children to see numbers as flexible relationships rather than rigid drills. Using visual grids, balance scales, and friendly number puzzles, learners discover why rules work and build comfort with quantitative reasoning.',
      ageBands: ['4-6', '7-9', '10-13'],
      ageLabel: 'Ages 5–13',
      iconName: 'grid',
      accent: 'coral',
      focusAreas: [
        'Visual number decomposition and symmetry',
        'Missing-value grid and balance reasoning',
        'Estimation and reasonableness checks',
        'Arithmetic patterns and flexible mental math',
      ],
      sessionRhythm: [
        'Mental noticing warm-up (3 minutes)',
        'Visual puzzle exploration (13 minutes)',
        'Alternative-method reflection (4 minutes)',
      ],
      parentGuidance:
        'Ask “Is there another way to reach that total?” to encourage flexible number intuition.',
      status: 'published',
      order: 5,
    },
    {
      id: 'prog-creative',
      slug: 'creative-intelligence',
      title: 'Creative Intelligence',
      summary:
        'Open-ended visual composition, divergent thinking prompts, and playful reframing that connect imagination with structure.',
      description:
        'Creativity thrives alongside gentle structure. In this program, children explore multiple uses for familiar shapes, remix partial drawings into unexpected compositions, and invent original variations of classic puzzle constraints.',
      ageBands: ['4-6', '7-9', '10-13'],
      ageLabel: 'Ages 4–12',
      iconName: 'sparkles',
      accent: 'coral',
      focusAreas: [
        'Divergent idea generation and variation',
        'Visual storytelling from abstract cues',
        'Playful constraint-based invention',
        'Connecting ideas across unrelated topics',
      ],
      sessionRhythm: [
        'Imagination prompt warm-up (4 minutes)',
        'Open-ended geometric or story build (12 minutes)',
        'Optional parent-child share moment (4 minutes)',
      ],
      parentGuidance:
        'Celebrate unusual or playful ideas first before discussing practical refinements.',
      status: 'published',
      order: 6,
    },
    {
      id: 'prog-problem-solving',
      slug: 'problem-solving-skills',
      title: 'Problem-Solving Skills',
      summary:
        'Breaking larger challenges into calm, manageable steps while learning to test hypotheses and revise approaches.',
      description:
        'Children encounter unfamiliar problems more confidently when they have a dependable mental toolkit. Learners practice understanding the goal, trying a small case, checking what worked, and adjusting their strategy without discouragement.',
      ageBands: ['7-9', '10-13'],
      ageLabel: 'Ages 7–13',
      iconName: 'puzzle',
      accent: 'navy',
      focusAreas: [
        'Breaking multi-part puzzles into smaller steps',
        'Trial, observation, and calm revision',
        'Planning ahead on constrained paths',
        'Working backward from a finished goal',
      ],
      sessionRhythm: [
        'Goal-reading and strategy pause (4 minutes)',
        'Two-stage interactive challenge (16 minutes)',
        'What-would-you-try-next reflection (5 minutes)',
      ],
      parentGuidance:
        'Allow a brief thinking pause before stepping in with hints—productive struggle builds resilience.',
      status: 'published',
      order: 7,
    },
    {
      id: 'prog-visual',
      slug: 'visual-perception',
      title: 'Visual Perception',
      summary:
        'Spatial orientation, symmetry, figure-ground distinction, and mental rotation exercises built with crisp geometric forms.',
      description:
        'Strong visual perception supports reading fluency, geometry, art, and everyday spatial confidence. Children compare silhouettes, trace dot-based constellations, rotate shapes mentally, and notice subtle figure-ground relationships.',
      ageBands: ['4-6', '7-9', '10-13'],
      ageLabel: 'Ages 4–12',
      iconName: 'eye',
      accent: 'slate',
      focusAreas: [
        'Mental rotation and mirror recognition',
        'Figure-ground separation in layered designs',
        'Spatial symmetry and dot-grid reconstruction',
        'Relative size, angle, and proportion noticing',
      ],
      sessionRhythm: [
        'Shape-matching warm-up (3 minutes)',
        'Dot-joining and rotation challenges (9 minutes)',
        'Mirror symmetry check (3 minutes)',
      ],
      parentGuidance:
        'Hands-on tangram or paper-folding play at home pairs naturally with this program.',
      status: 'published',
      order: 8,
    },
  ],
  showcaseItems: [
    {
      id: 'show-memory',
      key: 'memory',
      title: 'Memory Games',
      shortDescription:
        'Flip pairs of calm geometric cards to match identical emblems using visual recall and position memory.',
      ageGuidance: 'Ages 4–12',
      skillFocus: 'Visual & spatial recall',
      enabled: true,
      featured: true,
    },
    {
      id: 'show-dots',
      key: 'dots',
      title: 'Dot Joining',
      shortDescription:
        'Connect numbered nodes in order to reveal a balanced geometric constellation—encouraging steady tracking.',
      ageGuidance: 'Ages 4–9',
      skillFocus: 'Fine tracking & sequencing',
      enabled: true,
      featured: true,
    },
    {
      id: 'show-pattern',
      key: 'pattern',
      title: 'Pattern Recognition',
      shortDescription:
        'Observe the rule governing a short sequence of shapes and choose the missing element that completes it.',
      ageGuidance: 'Ages 5–13',
      skillFocus: 'Rule discovery & analogy',
      enabled: true,
      featured: true,
    },
    {
      id: 'show-numbers',
      key: 'numbers',
      title: 'Number Puzzles',
      shortDescription:
        'Fill the missing values in a gentle sum grid so every row and column adds up to the target total.',
      ageGuidance: 'Ages 6–13',
      skillFocus: 'Flexible number sense',
      enabled: true,
      featured: false,
    },
    {
      id: 'show-logic',
      key: 'logic',
      title: 'Logical Challenges',
      shortDescription:
        'Read three calm clues and place colored blocks into their only consistent left-to-right arrangement.',
      ageGuidance: 'Ages 7–13',
      skillFocus: 'Deductive elimination',
      enabled: true,
      featured: false,
    },
    {
      id: 'show-visual',
      key: 'visual',
      title: 'Visual Intelligence',
      shortDescription:
        'Compare rotated geometric tiles to identify which candidate matches the reference silhouette exactly.',
      ageGuidance: 'Ages 5–12',
      skillFocus: 'Mental rotation & proportion',
      enabled: true,
      featured: false,
    },
  ],
  aqQuestions: DEFAULT_AQ_QUESTIONS,
  inquiries: [],
  enrollments: [],
};
