import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  ChevronDown,
  Compass,
  HeartHandshake,
  Layers,
  Puzzle,
  SlidersHorizontal,
  Sparkles,
  Sprout,
  Target,
  TrendingUp,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutFlatlay from '../../assets/images/about-flatlay.webp';
import trustEditorial from '../../assets/images/trust-editorial.webp';
import { ProgramIcon } from '../common/ProgramIcon';
import { Reveal } from '../common/Reveal';
import { useCms } from '../../context/CmsContext';
import { getScoreProfile } from '../../utils/academicScoreFlow';

const NormalStudyingStaircase = lazy(() =>
  import('../../components/common/NormalStudyingStaircase').then((m) => ({
    default: m.NormalStudyingStaircase,
  }))
);

const SharpBrainStaircase = lazy(() =>
  import('../../components/common/SharpBrainStaircase').then((m) => ({
    default: m.SharpBrainStaircase,
  }))
);

const ProgramMiniGame = lazy(() =>
  import('../../components/programs/ProgramMiniGame').then((m) => ({
    default: m.ProgramMiniGame,
  }))
);

const InteractiveShowcase = lazy(() =>
  import('../../components/showcase/InteractiveShowcase').then((m) => ({
    default: m.InteractiveShowcase,
  }))
);

const FocusCheckPreview = lazy(() =>
  import('../../components/showcase/FocusCheckGame').then((m) => ({
    default: m.FocusCheckPreview,
  }))
);

function DeferredStaircases({
  scoreId,
  climbingStepIndex,
  benefits,
}: {
  scoreId: string;
  climbingStepIndex: number;
  benefits: string[];
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
      <div className="lg:col-span-6 h-full overflow-hidden rounded-2xl border border-purple-border bg-white shadow-(--shadow-card)">
        <div className="flex items-center justify-between border-b border-border-subtle bg-purple-tint px-5 py-3">
          <span className="inline-flex items-center gap-2 font-display text-[0.95rem] font-semibold text-purple-deep">
            <span className="h-2 w-2 rounded-full bg-purple/60" />
            Normal Studying Children
          </span>
        </div>
        <div className="p-3 bg-white min-h-70">
          {shouldLoad ? (
            <Suspense fallback={<div className="h-70 rounded-xl bg-cream/60" />}>
              <NormalStudyingStaircase />
            </Suspense>
          ) : (
            <div className="h-70 rounded-xl bg-cream/60" />
          )}
        </div>
      </div>

      <div className="lg:col-span-6 h-full overflow-hidden rounded-2xl border border-gold-border bg-white shadow-(--shadow-card)">
        <div className="flex items-center justify-between border-b border-gold-border/70 bg-gold-soft/75 px-5 py-3">
          <span className="inline-flex items-center gap-2 font-display text-[0.95rem] font-semibold text-purple-deep">
            <span className="h-2 w-2 rounded-full bg-gold" />
            With SharpBrain IQ
          </span>
        </div>
        <div className="p-3 bg-white min-h-70">
          {shouldLoad ? (
            <Suspense fallback={<div className="h-70 rounded-xl bg-cream/60" />}>
              <SharpBrainStaircase
                key={scoreId}
                climbingStepIndex={climbingStepIndex}
                benefits={benefits}
              />
            </Suspense>
          ) : (
            <div className="h-70 rounded-xl bg-cream/60" />
          )}
        </div>
      </div>
    </div>
  );
}

function DeferredFocusCard() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div className="rounded-2xl border border-purple-border bg-white shadow-(--shadow-card) overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle bg-purple-tint px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-purple text-gold">
              <Target className="h-5 w-5" strokeWidth={1.9} />
            </span>
            <div>
              <h3 className="font-display text-[1.14rem] font-semibold text-purple-deep leading-tight">
                AQ-10 Child Reflection Check
              </h3>
              <p className="text-[0.83rem] text-ink-muted">
                Parent self-reflection checklist with instant summary guide.
              </p>
            </div>
          </div>
          <span className="inline-flex items-center rounded-full border border-gold-border bg-gold-soft px-3 py-1 text-[0.74rem] font-semibold text-gold-ink">
            AQ Test
          </span>
        </div>

        <div className="p-6 sm:p-8">
          {shouldLoad ? (
            <Suspense
              fallback={
                <div className="h-56 rounded-xl border border-border-warm bg-cream/70" />
              }
            >
              <FocusCheckPreview />
            </Suspense>
          ) : (
            <div className="h-56 rounded-xl border border-border-warm bg-cream/70" />
          )}
        </div>
      </div>
    </div>
  );
}

function DeferredShowcase() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      {shouldLoad ? (
        <Suspense
          fallback={
            <div className="h-96 rounded-2xl border border-border-warm bg-white/70" />
          }
        >
          <InteractiveShowcase />
        </Suspense>
      ) : (
        <div className="h-96 rounded-2xl border border-border-warm bg-white/70" />
      )}
    </div>
  );
}

interface WhyItem {
  id: string;
  index: string;
  title: string;
  description: string;
  detail: string;
  icon: typeof Puzzle;
}

const INITIAL_WHY_ITEMS: WhyItem[] = [
  {
    id: 'interactive-training',
    index: '01',
    title: 'Interactive Brain Training',
    description:
      'Hands-on visual and logical exercises keep learners actively reasoning instead of passively watching screens.',
    detail:
      'Every activity asks for observation, choice, and checking — turning screen time into calm, active problem-solving.',
    icon: Puzzle,
  },
  {
    id: 'child-friendly',
    index: '02',
    title: 'Child-Friendly Learning',
    description:
      'Calm colours, clear instructions, and unhurried pacing create a welcoming space free from loud distractions.',
    detail:
      'No flashing ads, jarring timers, or noisy pop-ups — just clear typography, steady feedback, and breathing room.',
    icon: HeartHandshake,
  },
  {
    id: 'structured-skill',
    index: '03',
    title: 'Structured Skill Development',
    description:
      'Each program progresses thoughtfully from concrete visual patterns to multi-step abstract challenges.',
    detail:
      'Skills build in sequence so learners feel steady competence before stepping up to richer puzzles.',
    icon: Layers,
  },
  {
    id: 'engaging-activities',
    index: '04',
    title: 'Engaging Activities',
    description:
      'Short, varied puzzle formats spark curiosity so learners look forward to returning each week.',
    detail:
      'Memory matching, dot constellations, shape rotations, and logic deduction keep practice varied and enjoyable.',
    icon: Sparkles,
  },
  {
    id: 'progress-tracking',
    index: '05',
    title: 'Progress Tracking',
    description:
      'Families gain clear, plain-language visibility into completed activities and emerging strengths over time.',
    detail:
      'Calm summaries highlight consistency and growing confidence without reducing learning to stressful labels.',
    icon: BarChart3,
  },
  {
    id: 'personalised-experience',
    index: '06',
    title: 'Personalised Learning Experience',
    description:
      'Difficulty and pacing adapt around each learner’s comfort level rather than comparing them to peers.',
    detail:
      'Optional hints and flexible session rhythms let curious minds spend extra time wherever they need it most.',
    icon: SlidersHorizontal,
  },
  {
    id: 'future-oriented',
    index: '07',
    title: 'Future-Oriented Development',
    description:
      'Builds adaptable thinking habits — observation, patience, and independent reasoning — that serve every subject.',
    detail:
      'Strong cognitive foundations support reading comprehension, quantitative fluency, and calm creative confidence.',
    icon: Sprout,
  },
];

const HOW_IT_WORKS_STAGES = [
  {
    step: '01',
    title: 'Discover',
    icon: Compass,
    description:
      'Begin by exploring which program themes match your learner’s curiosity, interests, and comfort level.',
  },
  {
    step: '02',
    title: 'Practice',
    icon: BookOpen,
    description:
      'Complete short, focused sessions designed to feel approachable, hands-on, and free from rushed timers.',
  },
  {
    step: '03',
    title: 'Improve',
    icon: TrendingUp,
    description:
      'Gradually step into richer patterns, multi-clue reasoning, and thoughtful self-checking habits.',
  },
  {
    step: '04',
    title: 'Grow',
    icon: Sprout,
    description:
      'Carry stronger concentration, curiosity, and quiet problem-solving confidence into everyday learning.',
  },
];

const TRUST_PRINCIPLES = [
  {
    title: 'Thoughtful learning philosophy',
    text: 'Grounded in patience, clarity, and structured progression rather than rushed drilling.',
  },
  {
    title: 'Child-friendly environment',
    text: 'Quiet editorial aesthetics designed to protect attention — no flashing pop-ups or noisy gimmicks.',
  },
  {
    title: 'Respect for individual pace',
    text: 'Every learner develops curiosity on their own timeline; our activities leave space to think.',
  },
  {
    title: 'Encouragement and confidence',
    text: 'Gentle hints frame every misstep as a helpful clue instead of a penalty.',
  },
  {
    title: 'Meaningful cognitive skills',
    text: 'Focuses on durable habits of observation, recall, reasoning, and creative expression.',
  },
];

interface HomeBelowFoldProps {
  academicScore: number;
  activeStage: number;
  setActiveStage: (index: number) => void;
  onScoreChange: (score: number) => void;
}

export function HomeBelowFold({
  academicScore,
  activeStage,
  setActiveStage,
  onScoreChange,
}: HomeBelowFoldProps) {
  const { store } = useCms();
  const scoreProfile = getScoreProfile(academicScore);
  const [expandedWhyId, setExpandedWhyId] = useState<string | null>(INITIAL_WHY_ITEMS[0].id);
  const [expandedPrograms, setExpandedPrograms] = useState<Record<string, boolean>>({});
  const toggleProgram = (id: string) => {
    setExpandedPrograms((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const publishedPrograms = store.programs
    .filter((p) => p.status === 'published')
    .sort((a, b) => {
      const aRank = scoreProfile.recommendedSlugs.indexOf(a.slug);
      const bRank = scoreProfile.recommendedSlugs.indexOf(b.slug);
      const aRecommended = aRank !== -1;
      const bRecommended = bRank !== -1;
      if (aRecommended && bRecommended) return aRank - bRank;
      if (aRecommended) return -1;
      if (bRecommended) return 1;
      return a.order - b.order;
    });

  const { siteContent } = store;

  return (
    <>
      {/* B2. NEUROPLASTICITY SPOTLIGHT — High-visibility editorial band     */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="neuroplasticity"
        className="relative bg-purple-tint py-16 sm:py-20 border-b border-purple-border"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal>
            <div className="rounded-3xl border border-purple-border bg-white shadow-(--shadow-card) overflow-hidden">
              {/* Top golden-yellow accent rail (10% accent) */}
              <div className="h-1.5 w-full bg-linear-to-r from-purple via-gold to-purple" />

              <div className="p-7 sm:p-10 lg:p-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  {/* Left: Editorial headline & clear definition */}
                  <div className="lg:col-span-5 space-y-4">
                    <p className="inline-flex items-center gap-2 text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-purple">
                      <span className="h-2 w-2 rounded-full bg-gold" />
                      Core Learning Science
                    </p>
                    <h2 className="font-display text-[1.75rem] sm:text-[2.1rem] font-bold tracking-tight leading-[1.18] text-purple-deep">
                      The Science Behind Growing Minds: Neuroplasticity
                    </h2>
                    <p className="text-[0.98rem] leading-[1.7] text-ink-secondary">
                      <strong className="font-semibold text-purple-deep">Neuroplasticity</strong> is the brain&rsquo;s natural ability to adapt, reorganize, and form stronger neural connections through learning and practice—especially during childhood, when thinking habits are actively taking shape.
                    </p>
                    <div className="pt-2 flex flex-wrap items-center gap-3 text-[0.82rem] font-medium text-purple">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-border bg-gold-soft px-3 py-1 text-gold-ink">
                        {academicScore}% Focus: {scoreProfile.bandTitle}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-border bg-purple-soft px-3 py-1 text-purple">
                        {scoreProfile.neuroplasticityTip}
                      </span>
                    </div>
                  </div>

                  {/* Right: 3 clear pillars showing how plasticity works */}
                  <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[
                      {
                        step: '01',
                        title: 'Forming Connections',
                        copy: 'Every new puzzle, pattern, or idea encourages neurons to link together and communicate more clearly.',
                        icon: Sparkles,
                      },
                      {
                        step: '02',
                        title: 'Strengthening Pathways',
                        copy: 'Steady, focused repetition reinforces helpful pathways—making recall, attention, and reasoning smoother.',
                        icon: TrendingUp,
                      },
                      {
                        step: '03',
                        title: 'Adapting With Confidence',
                        copy: 'Varied challenges teach young minds to stay flexible, check assumptions, and learn calmly from mistakes.',
                        icon: Compass,
                      },
                    ].map((pillar) => {
                      const Icon = pillar.icon;
                      return (
                        <div
                          key={pillar.step}
                          className="flex flex-col rounded-2xl border border-border-warm bg-purple-tint/55 p-5 transition-colors hover:border-purple/40 hover:bg-purple-soft/60"
                        >
                          <div className="flex items-center justify-between mb-4">
                            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple text-gold">
                              <Icon className="h-4.5 w-4.5" strokeWidth={1.9} />
                            </span>
                            <span className="font-display text-[0.76rem] font-bold tracking-[0.08em] text-gold-ink">
                              {pillar.step}
                            </span>
                          </div>
                          <h3 className="font-display text-[0.98rem] font-semibold text-purple-deep mb-1.5">
                            {pillar.title}
                          </h3>
                          <p className="text-[0.86rem] leading-[1.6] text-ink-secondary">
                            {pillar.copy}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Grounded comparison strip */}
                <div className="mt-8 pt-6 border-t border-border-subtle grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3 rounded-xl bg-purple-soft/60 px-4 py-3.5 border border-purple-border">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-purple" />
                    <p className="text-[0.86rem] leading-relaxed text-ink-secondary">
                      <strong className="font-semibold text-purple-deep">Neurodevelopment</strong> is the overall journey of how a child&rsquo;s brain grows and organizes attention, memory, language, and reasoning over time.
                    </p>
                  </div>
                  <div className="flex items-start gap-3 rounded-xl bg-gold-soft/75 px-4 py-3.5 border border-gold-border">
                    <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-gold" />
                    <p className="text-[0.86rem] leading-relaxed text-ink-secondary">
                      <strong className="font-semibold text-purple-deep">Neuroplasticity</strong> is the everyday mechanism inside that journey—how guided curiosity and structured practice help young minds grow stronger.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* C. ABOUT SECTION — White canvas (60%) + Purple & Gold accents      */}
      {/* ------------------------------------------------------------------ */}
      <section id="about" className="bg-white py-20 sm:py-24 border-b border-border-subtle [content-visibility:auto] [contain-intrinsic-size:auto_520px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1" direction="left">
              <div className="overflow-hidden rounded-2xl border border-purple-border bg-purple-soft p-2">
                <img
                  src={aboutFlatlay}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  alt="Overhead flat-lay of wooden tangrams, abacus beads, dot-grid sketchbook, magnifying glass, and geometric pattern tiles"
                  className="w-full h-auto rounded-xl illustration-blend transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6 order-1 lg:order-2 space-y-5" delay={0.08} direction="right">
              <p className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
                <span className="h-2 w-2 rounded-full bg-gold" />
                About Sharp Brain
              </p>
              <h2 className="font-display text-[2rem] sm:text-[2.35rem] font-bold tracking-tight leading-[1.16] text-purple-deep">
                {siteContent.aboutHeading}
              </h2>
              <p className="text-[1rem] leading-[1.7] text-ink-secondary">
                {siteContent.aboutLead}
              </p>
              <p className="text-[0.96rem] leading-[1.68] text-ink-secondary">
                {siteContent.aboutMission}
              </p>

              {/* Our Goal highlight */}
              <div className="rounded-xl border border-gold-border bg-gold-soft/70 px-5 py-4">
                <p className="text-[0.92rem] leading-relaxed text-purple-deep">
                  <strong className="font-display font-bold text-purple">Our Goal:</strong>{' '}
                  {siteContent.aboutVision}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-3 border-t border-purple-border">
                {[
                  { label: 'Ages 1.5 to 8 Years', note: 'Early learning & foundational growth.' },
                  { label: 'Memory & Focus', note: 'Stronger recall, attention & logic.' },
                  { label: 'Reading & Writing', note: 'Early literacy & neat handwriting.' },
                  { label: 'Motor & Speech Skills', note: 'Communication, fine & gross motor.' },
                ].map((pillar) => (
                  <div key={pillar.label}>
                    <p className="font-display text-[0.9rem] font-semibold text-purple-deep">
                      {pillar.label}
                    </p>
                    <p className="mt-0.5 text-[0.83rem] leading-snug text-ink-muted">
                      {pillar.note}
                    </p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* D. PROGRAMS SECTION — Soft Purple band (30%) + crisp White cards   */}
      {/* ------------------------------------------------------------------ */}
      <section id="programs" className="bg-purple-tint py-20 sm:py-24 border-b border-purple-border [content-visibility:auto] [contain-intrinsic-size:auto_620px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
                Learning Programs
              </p>
              <h2 className="font-display text-[1.85rem] sm:text-[2.15rem] font-bold tracking-tight leading-[1.16] text-purple-deep">
                Eight Focused Pathways for Growing Minds
              </h2>
              <p className="text-[0.98rem] leading-relaxed text-ink-secondary">
                Explore our core cognitive disciplines — prioritized for a{' '}
                <strong className="font-semibold text-purple-deep">{academicScore}%</strong>{' '}
                academic score ({scoreProfile.bandTitle}).
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-purple-border bg-white px-4 py-3 shadow-(--shadow-paper) self-start lg:self-auto">
              <span className="text-[0.78rem] font-semibold text-purple-deep mr-1">
                Score: {academicScore}%
              </span>
              {[35, 52, 74, 86, 96].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => onScoreChange(preset)}
                  className={`rounded-lg border px-2.5 py-1 text-[0.76rem] font-semibold transition-colors cursor-pointer ${academicScore === preset
                      ? 'border-purple bg-purple text-gold'
                      : 'border-purple-border bg-purple-tint text-purple-deep hover:border-purple/50'
                    }`}
                >
                  {preset}%
                </button>
              ))}
              <a
                href="#score-planner"
                className="ml-1 text-[0.76rem] font-semibold text-purple underline underline-offset-2 hover:text-purple-hover"
              >
                Custom
              </a>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
            {publishedPrograms.map((program, idx) => {
              const isExpanded = Boolean(expandedPrograms[program.id]);
              const isRecommended = scoreProfile.recommendedSlugs.includes(program.slug);
              return (
                <Reveal key={program.id} delay={Math.min(idx * 0.04, 0.2)} className="h-full">
                  <article
                    className={`group flex h-full flex-col rounded-2xl border bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-(--shadow-card) ${isRecommended
                        ? 'border-purple/55 ring-1 ring-gold/60 hover:border-purple'
                        : 'border-border-warm hover:border-purple/40'
                      }`}
                  >
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <ProgramIcon name={program.iconName} accent={program.accent} size="md" />
                        {isRecommended && (
                          <span className="rounded-full border border-gold-border bg-gold-soft px-2.5 py-0.5 text-[0.7rem] font-semibold text-gold-ink">
                            Focus for {academicScore}%
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleProgram(program.id)}
                        aria-expanded={isExpanded}
                        aria-controls={`program-summary-${program.id}`}
                        aria-label={
                          isExpanded
                            ? `Collapse ${program.title} summary`
                            : `Expand ${program.title} summary`
                        }
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${isExpanded
                            ? 'border-purple/40 bg-purple-soft text-purple'
                            : 'border-border-warm bg-cream text-ink-muted hover:border-purple/35 hover:text-purple'
                          }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-purple' : ''
                            }`}
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <h3 className="font-display text-[1.12rem] font-semibold tracking-[-0.015em] text-purple-deep mb-2 group-hover:text-purple transition-colors">
                      {program.title}
                    </h3>

                    <p
                      id={`program-summary-${program.id}`}
                      className={`text-[0.9rem] leading-[1.62] text-ink-secondary ${isExpanded ? 'min-h-30' : 'line-clamp-1'
                        }`}
                    >
                      {program.summary}
                    </p>

                    <div className="accordion-panel mt-auto" data-open={isExpanded ? 'true' : 'false'}>
                      <div>
                        {isExpanded && (
                          <div className="mt-3 pt-3 border-t border-border-subtle">
                            <Suspense
                              fallback={
                                <div className="h-36 rounded-xl border border-border-warm bg-cream/70" />
                              }
                            >
                              <ProgramMiniGame slug={program.slug} />
                            </Suspense>
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* E. WHY CHOOSE SHARPBRAIN IQ? — Interactive Click + Drag Cards      */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-white py-20 sm:py-24 border-b border-border-subtle [content-visibility:auto] [contain-intrinsic-size:auto_520px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <p className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
                <span className="h-2 w-2 rounded-full bg-gold" />
                Why Families Choose Us
              </p>
              <h2 className="font-display text-[2rem] sm:text-[2.35rem] font-bold tracking-tight leading-[1.16] text-purple-deep">
                Why Choose SharpBrain IQ?
              </h2>
              <p className="text-[0.98rem] leading-[1.68] text-ink-secondary">
                We intentionally design for steady thinking habits rather than loud engagement tricks. Every feature supports calm focus, visible growth, and genuine curiosity.
              </p>

              {/* <div className="rounded-xl border border-gold-border bg-[#FFF9E6] p-4 text-[0.86rem] text-[#6C4E00] leading-relaxed">
                <strong className="font-semibold text-purple">Explore details:</strong> Click any card on the right to expand more information about how each strength supports learning.
              </div> */}

              {/* <div className="pt-1">
                <Link
                  to="/get-started"
                  className="inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-purple hover:text-purple-hover transition-colors"
                >
                  Request a guided introduction
                  <ArrowRight className="h-4 w-4 text-gold-hover" />
                </Link>
              </div> */}
            </Reveal>

            <div className="lg:col-span-7 space-y-3">
              {INITIAL_WHY_ITEMS.map((item, idx) => {
                const Icon = item.icon;
                const isOpen = expandedWhyId === item.id;
                return (
                  <Reveal key={item.id} delay={Math.min(idx * 0.05, 0.3)} direction="right">
                    <div
                      className={`group rounded-2xl border transition-colors ${isOpen
                        ? 'border-purple/55 bg-[#F9F5FC] shadow-(--shadow-paper)'
                        : 'border-border-warm bg-white hover:border-purple/35 hover:bg-cream'
                        }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setExpandedWhyId(isOpen ? null : item.id)}
                        className="w-full text-left flex items-start gap-3 sm:gap-4 p-4 sm:p-5 cursor-pointer"
                      >
                        <span className="font-display text-[0.78rem] font-bold text-gold-ink bg-gold-soft border border-gold-border rounded-md px-2 py-1 mt-0.5 shrink-0">
                          {String(idx + 1).padStart(2, '0')}
                        </span>

                        <span
                          className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${isOpen
                            ? 'border-purple bg-purple text-gold'
                            : 'border-border-warm bg-purple-soft text-purple'
                            }`}
                        >
                          <Icon className="h-4 w-4" strokeWidth={1.9} />
                        </span>

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <h3 className="font-display text-[1rem] sm:text-[1.03rem] font-semibold text-purple-deep">
                              {item.title}
                            </h3>
                            <ChevronDown
                              className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${isOpen ? 'rotate-180 text-purple' : ''
                                }`}
                            />
                          </div>
                          <p className="mt-1 text-[0.88rem] sm:text-[0.9rem] leading-relaxed text-ink-secondary">
                            {item.description}
                          </p>

                          <div className="accordion-panel" data-open={isOpen ? 'true' : 'false'}>
                            <div>
                              <p className="mt-3 pt-3 border-t border-[#E4D6F0] text-[0.86rem] leading-relaxed text-purple">
                                {item.detail}
                              </p>
                            </div>
                          </div>
                        </div>
                      </button>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* F. HOW IT WORKS — Interactive Glow Stage                           */}
      {/* ------------------------------------------------------------------ */}
      <section
        id="how-it-works"
        className="how-glow-stage relative overflow-hidden text-white py-20 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 relative z-10">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl space-y-3">
              <p className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-gold">
                <span className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_#F7BE0D]" />
                How It Works
              </p>
              <h2 className="font-display text-[2rem] sm:text-[2.35rem] font-bold tracking-tight leading-[1.16] text-white">
                A Clear Four-Stage Learning Rhythm
              </h2>
              <p className="text-[0.98rem] leading-relaxed text-[#E0D2F0]">
                Hover or select any stage below to illuminate how each phase builds calmly toward lasting confidence.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end gap-1.5 self-start md:self-auto">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-[0.8rem] text-gold">
                Stage {String(activeStage + 1).padStart(2, '0')} active · {HOW_IT_WORKS_STAGES[activeStage].title}
              </div>
              <p className="text-[0.8rem] text-[#E0D2F0]/90 md:text-right max-w-xs">
                {scoreProfile.stageTailoredNote}
              </p>
            </div>
          </Reveal>

          {/* Animated glowing progress beam */}
          <div className="relative hidden lg:block mb-8 h-0.75 rounded-full bg-white/12 overflow-hidden">
            <div
              className="h-full rounded-full bg-linear-to-r from-[#A56FE0] via-gold to-[#FFE17D] transition-all duration-500 ease-out"
              style={{
                width: `${((activeStage + 1) / HOW_IT_WORKS_STAGES.length) * 100}%`,
                boxShadow: '0 0 18px rgba(247, 190, 13, 0.7)',
              }}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {HOW_IT_WORKS_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const isActive = idx === activeStage;
              const isReached = idx <= activeStage;
              return (
                <button
                  key={stage.step}
                  type="button"
                  onMouseEnter={() => setActiveStage(idx)}
                  onFocus={() => setActiveStage(idx)}
                  onClick={() => setActiveStage(idx)}
                  style={
                    isActive
                      ? {
                        boxShadow:
                          '0 0 0 1px rgba(247, 190, 13, 0.65), 0 0 28px rgba(247, 190, 13, 0.25), 0 0 56px rgba(139, 77, 204, 0.38)',
                      }
                      : undefined
                  }
                  className={`relative text-left rounded-2xl border p-6 transition-all duration-300 ${isActive
                    ? 'bg-[#3C1663]/95 border-gold/75 -translate-y-1'
                    : isReached
                      ? 'bg-white/9 border-white/22 hover:border-gold/40'
                      : 'bg-white/5 border-white/12 hover:bg-white/8 hover:border-white/25'
                    }`}
                >
                  {/* Soft ambient top glow highlight inside active card */}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 h-28 w-44 rounded-full bg-gold/20 blur-2xl"
                    />
                  )}

                  <div className="relative flex items-center justify-between mb-5">
                    <span
                      className={`font-display text-[0.78rem] font-bold tracking-[0.08em] ${isActive ? 'text-gold' : 'text-[#CBBCE0]'
                        }`}
                    >
                      STAGE {stage.step}
                    </span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-300 ${isActive
                        ? 'bg-gold border-gold text-purple-deep shadow-[0_0_20px_rgba(247,190,13,0.65)]'
                        : 'bg-white/10 border-white/15 text-[#E5DAF3]'
                        }`}
                    >
                      <Icon className="h-5 w-5" strokeWidth={1.9} />
                    </span>
                  </div>

                  <h3 className="relative font-display text-[1.28rem] font-semibold tracking-[-0.015em] text-white mb-2.5">
                    {stage.title}
                  </h3>
                  <p className="relative text-[0.91rem] leading-[1.65] text-[#D8CAE8]">
                    {stage.description}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* G. BENEFITS SECTION — Side-by-side staircase comparison + benefits */}
      {/* ------------------------------------------------------------------ */}
      <section id="benefits" className="bg-cream py-20 sm:py-24 border-b border-border-subtle [content-visibility:auto] [contain-intrinsic-size:auto_520px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 space-y-12">
          <Reveal className="max-w-2xl space-y-3">
            <p className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
              <span className="h-2 w-2 rounded-full bg-gold" />
              Everyday Benefits
            </p>
            <h2 className="font-display text-[2rem] sm:text-[2.35rem] font-bold tracking-tight leading-[1.16] text-purple-deep">
              Skills That Carry Far Beyond the Screen
            </h2>
            <p className="text-[0.98rem] leading-[1.66] text-ink-secondary">
              Consistent, low-pressure cognitive practice supports how learners read, listen, organise ideas, and approach unfamiliar challenges.
            </p>
          </Reveal>

          <DeferredStaircases
            scoreId={scoreProfile.id}
            climbingStepIndex={scoreProfile.staircaseStepIndex}
            benefits={scoreProfile.staircaseBenefits}
          />
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* H. INTERACTIVE LEARNING SHOWCASE                                   */}
      {/* ------------------------------------------------------------------ */}
      <section id="showcase" className="bg-cream-deep py-20 sm:py-24 border-b border-[#E4DAEE] [content-visibility:auto] [contain-intrinsic-size:auto_520px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-10">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
              Interactive Learning Showcase
            </p>
            <h2 className="font-display text-[2rem] sm:text-[2.35rem] font-bold tracking-tight leading-[1.16] text-purple-deep">
              Explore Calm, Playable Activity Previews
            </h2>
            <p className="text-[0.98rem] leading-relaxed text-ink-secondary">
              Try six verified interactive demonstrations illustrating the thinking skills practiced across our programs. These previews are for exploration only and do not generate assessments or record learner data.
            </p>
          </Reveal>

          <DeferredShowcase />
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* H2. STANDALONE AQ TEST SECTION (Managed via Admin Portal)          */}
      {/* ------------------------------------------------------------------ */}
      <section id="aq-test" className="bg-white py-16 sm:py-20 border-b border-border-subtle scroll-mt-16 [content-visibility:auto] [contain-intrinsic-size:auto_420px]">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <Reveal className="max-w-2xl space-y-2.5 mb-8">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
              Parent Reflection Tool
            </p>
            <h2 className="font-display text-[1.9rem] sm:text-[2.25rem] font-bold tracking-tight leading-[1.16] text-purple-deep">
              AQ Test — Child Reflection Checklist
            </h2>
            <p className="text-[0.96rem] leading-relaxed text-ink-secondary">
              Answer a few simple everyday questions to review social, communication, sensory, and routine traits at a glance.
            </p>
          </Reveal>

          <DeferredFocusCard />
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* I. PARENT TRUST SECTION                                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-cream py-20 sm:py-24 border-b border-border-subtle [content-visibility:auto] [contain-intrinsic-size:auto_420px]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 space-y-6">
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-gold-ink">
                For Parents &amp; Guardians
              </p>
              <h2 className="font-display text-[2rem] sm:text-[2.35rem] font-bold tracking-tight leading-[1.16] text-purple-deep">
                {siteContent.trustHeading}
              </h2>
              <p className="text-[0.98rem] leading-[1.68] text-ink-secondary">
                {siteContent.trustLead}
              </p>

              <dl className="divide-y divide-[#EAE2F2] border-t border-b border-[#EAE2F2]">
                {TRUST_PRINCIPLES.map((item) => (
                  <div key={item.title} className="py-3.5 sm:grid sm:grid-cols-12 sm:gap-4">
                    <dt className="font-display text-[0.92rem] font-semibold text-purple sm:col-span-5">
                      {item.title}
                    </dt>
                    <dd className="mt-1 sm:mt-0 text-[0.88rem] leading-relaxed text-ink-secondary sm:col-span-7">
                      {item.text}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            <Reveal className="lg:col-span-6" delay={0.08} direction="right">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={trustEditorial}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  alt="A thoughtful child sitting on a cushion sketching geometric logic diagrams in calm sunlight"
                  className="w-full h-auto rounded-2xl illustration-blend transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* J. FINAL CALL TO ACTION — Deep Purple band + Golden Yellow CTA     */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-white py-20 sm:py-24 [content-visibility:auto] [contain-intrinsic-size:auto_320px]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-purple-deep bg-purple-deep px-7 py-14 sm:px-14 sm:py-16 shadow-(--shadow-lift)">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold/18 blur-3xl"
              />
              <svg
                viewBox="0 0 220 220"
                className="pointer-events-none hidden md:block absolute -right-10 -bottom-10 h-64 w-64 opacity-25"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="120" cy="120" r="88" stroke="#F7BE0D" strokeWidth="1.4" />
                <rect x="78" y="78" width="84" height="84" rx="14" stroke="#C4A5F5" strokeWidth="1.5" />
                <polygon points="120,48 164,124 76,124" stroke="#F7BE0D" strokeWidth="1.2" />
              </svg>

              <div className="relative max-w-2xl space-y-5">
                <p className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-gold">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  Begin Gently
                </p>
                <h2 className="font-display text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.028em] leading-[1.14] text-white">
                  {siteContent.finalCtaHeading}
                </h2>
                <p className="text-[1.02rem] leading-[1.66] text-[#E6DAF4]">
                  {siteContent.finalCtaDescription}
                </p>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    to="/get-started"
                    className="inline-flex items-center gap-2 rounded-lg bg-gold px-7 py-3.5 text-[0.95rem] font-semibold text-purple-deep transition-colors hover:bg-gold-hover shadow-(--shadow-paper)"
                  >
                    {siteContent.finalCtaButton}
                    <ArrowRight className="h-4 w-4 text-purple-deep" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-[0.94rem] font-semibold text-white transition-colors hover:bg-white/18"
                  >
                    Ask a Question
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
