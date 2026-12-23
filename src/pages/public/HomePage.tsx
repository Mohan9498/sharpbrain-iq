import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  CheckCircle2,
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
import { Link, useLocation } from 'react-router-dom';
import { ENDPOINTS } from '../../router/endpoints';
import aboutFlatlay from '../../assets/images/about-flatlay.webp';
import benefitsEditorial from '../../assets/images/benefits-editorial.webp';
import founderPortrait from '../../assets/images/founder-portrait-opt.webp';
import trustEditorial from '../../assets/images/trust-editorial.webp';
import { ProgramIcon } from '../../components/common/ProgramIcon';
import { Reveal } from '../../components/common/Reveal';
import { useCms } from '../../context/CmsContext';
import { usePageMeta } from '../../hooks/usePageMeta';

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

const BENEFITS_LIST = [
  {
    title: 'Better concentration',
    description: 'Practice staying steadily with a single puzzle from start to finish.',
  },
  {
    title: 'Improved memory',
    description: 'Strengthen visual recall and short-sequence retention through gentle repetition.',
  },
  {
    title: 'Stronger logical thinking',
    description: 'Learn to test clues calmly and notice clear cause-and-effect rules.',
  },
  {
    title: 'Enhanced creativity',
    description: 'Explore multiple ways to combine shapes, patterns, and original ideas.',
  },
  {
    title: 'Independent problem-solving',
    description: 'Build the habit of pausing, trying a small step, and revising patiently.',
  },
  {
    title: 'Improved confidence',
    description: 'Experience steady, encouraging progress without harsh scores or pressure.',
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

export function HomePage() {
  const { store } = useCms();
  const location = useLocation();

  usePageMeta({
    title: 'SharpBrain IQ',
    description: store.siteContent.heroDescription,
    path: location.pathname,
  });

  // Smoothly scroll to the matching section for clean paths (no # in URL)
  useEffect(() => {
    const targetMap: Record<string, string> = {
      [ENDPOINTS.HOW_IT_WORKS]: 'how-it-works',
      [ENDPOINTS.BENEFITS]: 'benefits',
      [ENDPOINTS.SHOWCASE]: 'showcase',
      [ENDPOINTS.AQ_TEST]: 'aq-test',
    };
    const targetId = targetMap[location.pathname];
    if (!targetId) return;

    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [location.pathname]);

  // Interactive Why Choose cards — fixed order, click to expand
  const [expandedWhyId, setExpandedWhyId] = useState<string | null>(INITIAL_WHY_ITEMS[0].id);

  // Independent expand/collapse state for Learning Programs cards
  const [expandedPrograms, setExpandedPrograms] = useState<Record<string, boolean>>({});
  const toggleProgram = (id: string) => {
    setExpandedPrograms((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Glowing active stage in How It Works
  const [activeStage, setActiveStage] = useState<number>(0);

  const publishedPrograms = store.programs
    .filter((p) => p.status === 'published')
    .sort((a, b) => a.order - b.order);

  const { siteContent } = store;

  return (
    <div>
      {/* ------------------------------------------------------------------ */}
      {/* B. HERO SECTION — With Founder Portrait                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden bg-cream pt-10 pb-16 sm:pt-14 sm:pb-20 border-b border-border-subtle">
        {/* Very subtle logo-tinted background ambient glow (desktop only to keep mobile fast) */}
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute -top-24 right-0 h-110 w-110 rounded-full bg-gold/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute bottom-0 left-0 h-90 w-90 rounded-full bg-purple/6 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <div className="clip-mask">
                <p className="animate-clip-1 inline-flex items-center gap-2 text-[0.76rem] sm:text-[0.78rem] font-semibold uppercase tracking-[0.11em] text-purple">
                  <span className="h-2 w-2 rounded-full bg-gold" />
                  IQ Booster Program · Cognitive Learning
                </p>
              </div>

              <div className="clip-mask">
                <h1 className="animate-clip-2 font-display text-[2.05rem] sm:text-[2.95rem] lg:text-[3.35rem] font-bold tracking-[-0.03em] leading-[1.1] text-purple-deep">
                  {siteContent.heroHeading}
                </h1>
              </div>

              <div className="clip-mask">
                <p className="animate-clip-3 max-w-xl text-[0.98rem] sm:text-[1.08rem] leading-[1.68] text-ink-secondary">
                  {siteContent.heroDescription}
                </p>
              </div>

              <div className="clip-mask pt-1">
                <div className="animate-clip-4 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                  <Link
                    to="/get-started"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-purple px-6 py-3.5 text-[0.94rem] font-semibold text-white transition-all hover:bg-purple-hover hover:-translate-y-0.5 shadow-(--shadow-paper)"
                  >
                    {siteContent.heroPrimaryCta}
                    <ArrowRight className="h-4 w-4 text-gold" />
                  </Link>
                  <a
                    href="#programs"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#D9CBE8] bg-white px-6 py-3.5 text-[0.94rem] font-semibold text-purple transition-all hover:bg-purple-soft hover:-translate-y-0.5"
                  >
                    {siteContent.heroSecondaryCta}
                  </a>
                </div>
              </div>

              <div className="clip-mask pt-4 mt-2 border-t border-border-warm">
                <div className="animate-clip-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.82rem] sm:text-[0.84rem] text-ink-muted">
                  <span>8 structured cognitive tracks</span>
                  <span className="hidden sm:inline text-[#D1C3E0]">·</span>
                  <span>Calm, ad-free learning</span>
                  <span className="hidden sm:inline text-[#D1C3E0]">·</span>
                  <span>Interactive brain training</span>
                </div>
              </div>
            </div>

            {/* Founder Portrait Stage */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="animate-hero-scale relative w-full max-w-105">
                {/* Royal Purple editorial arch backdrop with Golden Yellow accent border */}
                <div className="relative overflow-hidden rounded-4xl border border-purple-border bg-linear-to-b from-[#F5EFFB] via-[#EDE3F7] to-[#DFD0EE] pt-8 shadow-(--shadow-lift) transition-transform duration-500 hover:-translate-y-1">
                  {/* Subtle golden halo ring behind founder */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 h-64 w-64 rounded-full border-2 border-gold/55 bg-gold/12"
                  />
                  {/* Diagonal purple accent stripe echoing the logo lightning motif */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-purple/10"
                  />

                  <img
                    src={founderPortrait}
                    width={600}
                    height={800}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    alt="Founder of SharpBrain IQ smiling with arms crossed"
                    className="relative z-10 mx-auto block h-auto w-full max-w-82.5 aspect-3/4 object-contain object-bottom drop-shadow-[0_14px_24px_rgba(43,15,71,0.18)]"
                  />

                  {/* Subtle grounded caption bar */}
                  <div className="relative z-20 flex items-center justify-between gap-3 bg-purple-deep px-6 py-4 text-white">
                    <div>
                      <p className="font-display text-[0.98rem] font-semibold leading-tight text-white">
                        Founder
                      </p>
                      <p className="mt-0.5 text-[0.8rem] text-[#E3D5F2]">
                        SharpBrain IQ · IQ Booster Program
                      </p>
                    </div>
                    <span className="h-2.5 w-2.5 rounded-full bg-gold shadow-[0_0_10px_rgba(247,190,13,0.9)]" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* C. ABOUT SECTION                                                   */}
      {/* ------------------------------------------------------------------ */}
      <section id="about" className="bg-cream-deep py-20 sm:py-24 border-b border-[#E4DAEE]">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6 order-2 lg:order-1" direction="left">
              <div className="overflow-hidden rounded-2xl bg-cream-deep">
                <img
                  src={aboutFlatlay}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  alt="Overhead flat-lay of wooden tangrams, abacus beads, dot-grid sketchbook, magnifying glass, and geometric pattern tiles"
                  className="w-full h-auto illustration-blend transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6 order-1 lg:order-2 space-y-6" delay={0.08} direction="right">
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
                About SharpBrain IQ
              </p>
              <h2 className="font-display text-[2rem] sm:text-[2.35rem] font-bold tracking-tight leading-[1.16] text-purple-deep">
                {siteContent.aboutHeading}
              </h2>
              <p className="text-[1.02rem] leading-[1.68] text-ink-secondary">
                {siteContent.aboutLead}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-3 border-t border-[#DCD0EB]">
                <div>
                  <h3 className="font-display text-[0.95rem] font-semibold text-purple mb-1.5">
                    Our Mission
                  </h3>
                  <p className="text-[0.9rem] leading-relaxed text-ink-secondary">
                    {siteContent.aboutMission}
                  </p>
                </div>
                <div>
                  <h3 className="font-display text-[0.95rem] font-semibold text-purple mb-1.5">
                    Our Vision
                  </h3>
                  <p className="text-[0.9rem] leading-relaxed text-ink-secondary">
                    {siteContent.aboutVision}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-x-6 gap-y-4 pt-4 border-t border-[#DCD0EB]">
                {[
                  { label: 'Logic & Reasoning', note: 'Clue-based deduction and clear thinking.' },
                  { label: 'Memory & Concentration', note: 'Calm visual recall and sustained attention.' },
                  { label: 'Creative Exploration', note: 'Open-ended shape and idea building.' },
                  { label: 'Future-Ready Thinking', note: 'Patient habits for unfamiliar challenges.' },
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
      {/* D. PROGRAMS SECTION — No age tags, no age filter, no "Learn More"  */}
      {/* ------------------------------------------------------------------ */}
      <section id="programs" className="bg-cream py-20 sm:py-24 border-b border-border-subtle">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Reveal className="max-w-2xl space-y-3 mb-12">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
              Learning Programs
            </p>
            <h2 className="font-display text-[1.85rem] sm:text-[2.15rem] font-bold tracking-tight leading-[1.16] text-purple-deep">
              Eight Focused Pathways for Growing Minds
            </h2>
            <p className="text-[0.98rem] leading-relaxed text-ink-secondary">
              Explore our core cognitive disciplines — designed to complement school learning with thoughtful, structured practice.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 items-start">
            {publishedPrograms.map((program, idx) => {
              const isExpanded = Boolean(expandedPrograms[program.id]);
              return (
                <Reveal key={program.id} delay={Math.min(idx * 0.04, 0.2)}>
                  <article className="group flex flex-col rounded-2xl border border-border-warm bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-purple/40 hover:shadow-(--shadow-card)">
                    <div className="mb-5 flex items-start justify-between gap-3">
                      <ProgramIcon name={program.iconName} accent={program.accent} size="md" />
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
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                          isExpanded
                            ? 'border-purple/40 bg-purple-soft text-purple'
                            : 'border-border-warm bg-cream text-ink-muted hover:border-purple/35 hover:text-purple'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180 text-purple' : ''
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
                      className={`text-[0.9rem] leading-[1.62] text-ink-secondary ${
                        isExpanded ? '' : 'line-clamp-1'
                      }`}
                    >
                      {program.summary}
                    </p>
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
      <section className="bg-white py-20 sm:py-24 border-b border-border-subtle">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <Reveal className="lg:col-span-5 lg:sticky lg:top-28 space-y-5">
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-gold-ink">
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

              <div className="pt-1">
                <Link
                  to="/get-started"
                  className="inline-flex items-center gap-1.5 text-[0.92rem] font-semibold text-purple hover:text-purple-hover transition-colors"
                >
                  Request a guided introduction
                  <ArrowRight className="h-4 w-4 text-gold-hover" />
                </Link>
              </div>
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
                            className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                              isOpen ? 'rotate-180 text-purple' : ''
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

            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3.5 py-1.5 text-[0.8rem] text-gold self-start md:self-auto">
              Stage {String(activeStage + 1).padStart(2, '0')} active · {HOW_IT_WORKS_STAGES[activeStage].title}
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
      {/* G. BENEFITS SECTION                                                */}
      {/* ------------------------------------------------------------------ */}
      <section id="benefits" className="bg-cream py-20 sm:py-24 border-b border-border-subtle">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            <Reveal className="lg:col-span-6" direction="left">
              <div className="overflow-hidden rounded-2xl">
                <img
                  src={benefitsEditorial}
                  width={800}
                  height={600}
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                  alt="Parent and child sitting together at a sunlit wooden desk completing a geometric shape puzzle"
                  className="w-full h-auto rounded-2xl illustration-blend transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </Reveal>

            <Reveal className="lg:col-span-6 space-y-6" delay={0.08} direction="right">
              <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
                Everyday Benefits
              </p>
              <h2 className="font-display text-[2rem] sm:text-[2.35rem] font-bold tracking-tight leading-[1.16] text-purple-deep">
                Skills That Carry Far Beyond the Screen
              </h2>
              <p className="text-[0.98rem] leading-[1.66] text-ink-secondary">
                Consistent, low-pressure cognitive practice supports how learners read, listen, organise ideas, and approach unfamiliar challenges.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 pt-3">
                {BENEFITS_LIST.map((benefit) => (
                  <div key={benefit.title} className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 shrink-0 mt-0.5 text-purple"
                      strokeWidth={1.9}
                    />
                    <div>
                      <h3 className="font-display text-[0.98rem] font-semibold text-purple-deep">
                        {benefit.title}
                      </h3>
                      <p className="mt-1 text-[0.87rem] leading-relaxed text-ink-secondary">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* H. INTERACTIVE LEARNING SHOWCASE                                   */}
      {/* ------------------------------------------------------------------ */}
      <section id="showcase" className="bg-cream-deep py-20 sm:py-24 border-b border-[#E4DAEE]">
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
      <section id="aq-test" className="bg-white py-16 sm:py-20 border-b border-border-subtle scroll-mt-16">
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
      <section className="bg-cream py-20 sm:py-24 border-b border-border-subtle">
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
      {/* J. FINAL CALL TO ACTION                                            */}
      {/* ------------------------------------------------------------------ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-[#DFD2EE] bg-linear-to-br from-purple-soft via-[#F7F2FC] to-[#FFF9E6] px-7 py-14 sm:px-14 sm:py-16">
              <svg
                viewBox="0 0 220 220"
                className="pointer-events-none hidden md:block absolute -right-10 -bottom-10 h-64 w-64 opacity-40"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="120" cy="120" r="88" stroke="#582788" strokeWidth="1.4" />
                <rect x="78" y="78" width="84" height="84" rx="14" stroke="#E0A900" strokeWidth="1.5" />
                <polygon points="120,48 164,124 76,124" stroke="#582788" strokeWidth="1.2" />
              </svg>

              <div className="relative max-w-2xl space-y-5">
                <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
                  Begin Gently
                </p>
                <h2 className="font-display text-[2rem] sm:text-[2.5rem] font-bold tracking-[-0.028em] leading-[1.14] text-purple-deep">
                  {siteContent.finalCtaHeading}
                </h2>
                <p className="text-[1.02rem] leading-[1.66] text-ink-secondary">
                  {siteContent.finalCtaDescription}
                </p>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    to="/get-started"
                    className="inline-flex items-center gap-2 rounded-lg bg-purple px-7 py-3.5 text-[0.95rem] font-semibold text-white transition-colors hover:bg-purple-hover shadow-(--shadow-paper)"
                  >
                    {siteContent.finalCtaButton}
                    <ArrowRight className="h-4 w-4 text-gold" />
                  </Link>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#D4C3E6] bg-white px-6 py-3.5 text-[0.94rem] font-semibold text-purple transition-colors hover:bg-purple-soft"
                  >
                    Ask a Question
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
