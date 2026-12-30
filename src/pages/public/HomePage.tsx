import { Suspense, lazy, useEffect, useRef, useState } from 'react';
// import { Link,ArrowRight } from 'lucide-react';
import {  useLocation } from 'react-router-dom';
import { ENDPOINTS } from '../../router/endpoints';
import brainClean from '../../assets/images/brain-clean.webp';
import neuroBg from '../../assets/images/neuro-bg.webp';
import { NeuralHeroCanvas } from '../../components/common/NeuralHeroCanvas';
import { useCms } from '../../context/CmsContext';
import { usePageMeta } from '../../hooks/usePageMeta';
import { getScoreProfile } from '../../utils/academicScoreFlow';

const AcademicScorePanel = lazy(() =>
  import('../../components/home/AcademicScorePanel').then((m) => ({
    default: m.AcademicScorePanel,
  }))
);

const HomeBelowFold = lazy(() =>
  import('../../components/home/HomeBelowFold').then((m) => ({
    default: m.HomeBelowFold,
  }))
);

export function HomePage() {
  const { store } = useCms();
  const location = useLocation();

  usePageMeta({
    title: 'SharpBrain IQ',
    description: store.siteContent.heroDescription,
    path: location.pathname,
  });

  // Ephemeral parent-entered academic score (never persisted)
  const [academicScore, setAcademicScore] = useState<number>(74);
  const scoreProfile = getScoreProfile(academicScore);

  // Glowing active stage in How It Works
  const [activeStage, setActiveStage] = useState<number>(scoreProfile.recommendedStageIndex);

  const handleAcademicScoreChange = (nextScore: number) => {
    setAcademicScore(nextScore);
    const nextProfile = getScoreProfile(nextScore);
    setActiveStage(nextProfile.recommendedStageIndex);
  };

  const hasSectionTarget =
    location.pathname === ENDPOINTS.HOW_IT_WORKS ||
    location.pathname === ENDPOINTS.BENEFITS ||
    location.pathname === ENDPOINTS.SHOWCASE ||
    Boolean(location.hash);

  const [showBelowFold, setShowBelowFold] = useState<boolean>(hasSectionTarget);
  const belowFoldSentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (hasSectionTarget) {
      setShowBelowFold(true);
    }
  }, [hasSectionTarget]);

  useEffect(() => {
    if (showBelowFold) return;
    const el = belowFoldSentinelRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShowBelowFold(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setShowBelowFold(true);
          observer.disconnect();
        }
      },
      { rootMargin: '250px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [showBelowFold]);

  // Smoothly scroll to the matching section for clean paths or hash links
  useEffect(() => {
    const targetMap: Record<string, string> = {
      [ENDPOINTS.HOW_IT_WORKS]: 'how-it-works',
      [ENDPOINTS.BENEFITS]: 'benefits',
      [ENDPOINTS.SHOWCASE]: 'showcase',
    };
    const hashId = location.hash ? location.hash.slice(1) : '';
    const targetId = targetMap[location.pathname] || hashId;
    if (!targetId) return;

    const timer = window.setTimeout(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);

    return () => window.clearTimeout(timer);
  }, [location.pathname, location.hash, showBelowFold]);

  const { siteContent } = store;

  return (
    <div>
      {/* ------------------------------------------------------------------ */}
      {/* B. HERO SECTION — Living animated neural network + breathing brain */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden bg-[#120724] pt-10 pb-14 sm:pt-24 sm:pb-28 border-b border-purple-deep">
        {/* Layer 1: Slowly drifting color-graded neuron background */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
          <img
            src={neuroBg}
            width={1600}
            height={760}
            loading="eager"
            fetchPriority="high"
            decoding="sync"
            alt=""
            className="animate-bg-drift h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-[#120724]/42 lg:bg-transparent" />
        </div>

        {/* Layer 2: Pulsing ambient violet-lavender halo behind the brain */}
        <div
          aria-hidden="true"
          className="animate-halo-pulse pointer-events-none absolute right-2 lg:right-14 top-1/2 h-85 w-85 sm:h-110 sm:w-110 lg:h-135 lg:w-135 rounded-full bg-[radial-gradient(circle,rgba(167,139,250,0.38)_0%,rgba(88,39,136,0.28)_45%,transparent_72%)]"
        />

        {/* Layer 3: Live 60 FPS animated neural filaments & traveling cyan/gold pulses */}
        <NeuralHeroCanvas />

        {/* Layer 4: Desktop/tablet glowing brain on the right */}
        <img
          src={brainClean}
          width={760}
          height={458}
          loading="eager"
          fetchPriority="low"
          decoding="async"
          alt=""
          aria-hidden="true"
          className="hidden sm:block animate-brain-breathe pointer-events-none absolute right-4 lg:right-8 top-1/2 w-[78%] max-w-120 lg:max-w-150 h-auto object-contain mix-blend-screen opacity-82 will-change-transform"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-xl lg:max-w-2xl space-y-4 sm:space-y-6">
            <div className="clip-mask">
              <p className="animate-clip-1 inline-flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[0.76rem] sm:text-[0.78rem] font-semibold uppercase tracking-[0.11em] text-gold">
                <span className="h-2 w-2 rounded-full bg-gold shadow-[0_0_8px_rgba(247,190,13,0.9)]" />
                <span>{siteContent.heroBadge || 'IQ Booster Program'}</span>
                <span className="text-white/35">·</span>
                <span className="text-[#E6DAF4]">{siteContent.heroAgeRange || 'For Children Aged 1.5 to 8 Years'}</span>
              </p>
            </div>

            <div className="clip-mask">
              <h1 className="animate-clip-2 font-display text-[1.85rem] sm:text-[3rem] lg:text-[3.4rem] font-bold tracking-[-0.03em] leading-[1.12] text-white">
                {siteContent.heroHeading}
              </h1>
            </div>

            <div className="clip-mask">
              <p className="animate-clip-3 max-w-xl text-[0.98rem] sm:text-[1.08rem] leading-[1.68] text-[#E6DAF4]">
                {siteContent.heroDescription}
              </p>
            </div>

            <div className="clip-mask">
              <div className="animate-clip-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-[0.82rem] sm:text-[0.86rem] font-medium text-white backdrop-blur-xs">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                <span>{siteContent.heroTimings || 'Class Timings: 10:00 AM – 8:00 PM'}</span>
              </div>
            </div>

            {/* <div className="clip-mask pt-1">
              <div className="animate-clip-4 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
                <Link
                  to="/get-started"
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-gold px-6 py-3.5 text-[0.94rem] font-semibold text-purple-deep transition-all duration-200 hover:bg-[#ffca28] hover:-translate-y-0.5 active:scale-[0.98] shadow-(--shadow-paper)"
                >
                  {siteContent.heroPrimaryCta}
                  <ArrowRight className="h-4 w-4 text-purple-deep" />
                </Link>
                <a
                  href="#programs"
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3.5 text-[0.94rem] font-semibold text-white backdrop-blur-xs transition-all duration-200 hover:bg-white/18 hover:-translate-y-0.5 active:scale-[0.98]"
                >
                  {siteContent.heroSecondaryCta}
                </a>
              </div>
            </div> */}

            <div className="clip-mask pt-4 mt-2 ">
              <div className="animate-clip-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.82rem] sm:text-[0.84rem] text-[#E6DAF4]">
                {(siteContent.heroHighlights ?? []).map((highlight, idx) => (
                  <span key={highlight} className="inline-flex items-center gap-x-4">
                    {idx > 0 && <span className="hidden sm:inline text-gold/70">·</span>}
                    <span>{highlight}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Mobile-only clearly visible glowing brain below hero text */}
          <div className="sm:hidden relative mt-6 mx-auto w-[86%] max-w-75 pointer-events-none">
            <img
              src={brainClean}
              width={760}
              height={458}
              loading="eager"
              fetchPriority="low"
              decoding="async"
              alt=""
              aria-hidden="true"
              className="animate-brain-breathe-mobile w-full h-auto object-contain mix-blend-screen opacity-90 will-change-transform"
            />
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* B1. ACADEMIC SCORE PLANNER — Ephemeral live score-reactive guide   */}
      {/* ------------------------------------------------------------------ */}
      {showBelowFold ? (
        <Suspense
          fallback={
            <section
              id="score-planner"
              className="relative bg-white py-10 sm:py-16 border-b border-purple-border"
            >
              <div className="mx-auto max-w-7xl px-4 sm:px-8">
                <div className="h-96 rounded-2xl sm:rounded-3xl border border-purple-border bg-white" />
              </div>
            </section>
          }
        >
          <AcademicScorePanel
            score={academicScore}
            onScoreChange={handleAcademicScoreChange}
          />
        </Suspense>
      ) : (
        <div className="h-64 bg-white border-b border-purple-border" />
      )}

      <div ref={belowFoldSentinelRef} aria-hidden="true" className="h-px w-full" />

      {showBelowFold ? (
        <Suspense fallback={<div className="min-h-screen bg-white" />}>
          <HomeBelowFold
            academicScore={academicScore}
            activeStage={activeStage}
            setActiveStage={setActiveStage}
          />
        </Suspense>
      ) : (
        <div className="min-h-[40vh] bg-white" />
      )}
    </div>
  );
}
