import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronLeft, ChevronRight, Film, ImageIcon, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { ProgramIcon } from '../../components/common/ProgramIcon';
import { useCms } from '../../context/CmsContext';
import { usePageMeta } from '../../hooks/usePageMeta';
import { useResolvedMediaUrl } from '../../utils/mediaStorage';

type AdSlide =
  | {
      kind: 'image';
      id: string;
      src: string;
      title: string;
      description: string;
    }
  | {
      kind: 'video';
      id: string;
      src: string;
      title: string;
      description: string;
    };

function getYoutubeEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    if (u.hostname.includes('youtube.com')) {
      const v = u.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}?autoplay=1&rel=0`;
      if (u.pathname.startsWith('/embed/')) return url;
      if (u.pathname.startsWith('/shorts/')) {
        const id = u.pathname.split('/')[2];
        if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
      }
    }
    if (u.hostname === 'youtu.be') {
      const id = u.pathname.slice(1);
      if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
    }
  } catch {
    return null;
  }
  return null;
}

function AdSlideStage({
  slide,
  autoPlay,
  isMuted,
  onToggleMute,
  onAutoplayMutedFallback,
  onVideoEnded,
}: {
  slide: AdSlide;
  autoPlay: boolean;
  isMuted: boolean;
  onToggleMute: () => void;
  onAutoplayMutedFallback: () => void;
  onVideoEnded: (e: React.SyntheticEvent<HTMLVideoElement>) => void;
}) {
  const resolvedSrc = useResolvedMediaUrl(slide.src);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || slide.kind !== 'video' || !resolvedSrc) return;
    el.muted = isMuted;
    if (autoPlay) {
      el.play().catch(() => {
        if (!el.muted) {
          el.muted = true;
          onAutoplayMutedFallback();
          void el.play().catch(() => {});
        }
      });
    } else {
      el.pause();
    }
  }, [slide.id, slide.kind, resolvedSrc, autoPlay, isMuted, onAutoplayMutedFallback]);

  if (slide.kind === 'image') {
    if (!resolvedSrc) {
      return (
        <div className="flex h-full w-full items-center justify-center text-[#CBBCE0]">
          <ImageIcon className="h-8 w-8 opacity-75" />
        </div>
      );
    }
    return (
      <img
        key={slide.id}
        src={resolvedSrc}
        alt={slide.title || 'SharpBrain IQ product'}
        className="h-full w-full object-contain bg-[#160928] animate-page-in"
      />
    );
  }

  const ytEmbed = !slide.src.startsWith('idb://') ? getYoutubeEmbedUrl(slide.src) : null;
  if (ytEmbed) {
    return (
      <iframe
        key={slide.id}
        src={ytEmbed}
        title={slide.title || 'Product advertisement video'}
        className="h-full w-full border-0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  }

  if (!resolvedSrc) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 text-[#CBBCE0] p-6 text-center">
        <Film className="h-8 w-8 opacity-75" />
        <span className="text-[0.84rem]">Loading video…</span>
      </div>
    );
  }

  return (
    <>
      <video
        ref={videoRef}
        key={slide.id}
        src={resolvedSrc}
        controls
        autoPlay={autoPlay}
        muted={isMuted}
        playsInline
        onEnded={onVideoEnded}
        className="h-full w-full object-contain bg-[#160928]"
      />
      <button
        type="button"
        onClick={onToggleMute}
        aria-label={isMuted ? 'Unmute video audio' : 'Mute video audio'}
        className="absolute top-3 left-3 sm:top-4 sm:left-4 inline-flex items-center gap-1.5 rounded-full bg-[#1B0930]/85 px-3 py-1.5 text-[0.75rem] font-medium text-white hover:bg-purple border border-white/15 transition-colors cursor-pointer"
      >
        {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
        <span>{isMuted ? 'Unmute' : 'Sound On'}</span>
      </button>
    </>
  );
}

export function ProductsPage() {
  const { store } = useCms();
  const productsPage = store.siteContent.productsPage ?? {
    badge: 'Our Products',
    heading: 'SharpBrain IQ Learning Kits & Tools',
    description:
      'Explore our hands-on cognitive kits, visual thinking cards, and guided learning tools crafted to build focus, memory, and problem-solving at home.',
    headerImages: [],
    videos: [],
  };

  usePageMeta({
    title: 'Our Products — SharpBrain IQ',
    description:
      productsPage.description?.trim() ||
      'Explore SharpBrain IQ hands-on cognitive kits, visual thinking cards, and guided learning tools for children.',
    path: '/products',
  });

  const validImages = productsPage.headerImages.filter((img) => Boolean(img.imageUrl?.trim()));
  const validVideos = productsPage.videos.filter((vid) => Boolean(vid.videoUrl?.trim()));

  const slides: AdSlide[] = [
    ...validVideos.map((vid, idx) => ({
      kind: 'video' as const,
      id: vid.id,
      src: vid.videoUrl,
      title: vid.title?.trim() || `Product Video ${idx + 1}`,
      description: vid.description?.trim() || '',
    })),
    ...validImages.map((img, idx) => ({
      kind: 'image' as const,
      id: img.id,
      src: img.imageUrl,
      title: img.caption?.trim() || `Product Highlight ${idx + 1}`,
      description: '',
    })),
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const slideStartRef = useRef<number>(Date.now());

  const toggleCard = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const safeIndex = slides.length > 0 ? activeIndex % slides.length : 0;
  const activeSlide = slides[safeIndex];

  useEffect(() => {
    slideStartRef.current = Date.now();
  }, [activeSlide?.id]);

  const goNext = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    if (slides.length <= 1) return;
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  const handleVideoEnded = useCallback(
    (e?: React.SyntheticEvent<HTMLVideoElement>) => {
      const elapsed = Date.now() - slideStartRef.current;
      if (elapsed < 120_000 && e?.currentTarget) {
        e.currentTarget.currentTime = 0;
        void e.currentTarget.play().catch(() => {});
        return;
      }
      goNext();
    },
    [goNext]
  );

  // Auto-advance advertisement timer: at least 2 minutes (120,000 ms) per image/YouTube slide
  useEffect(() => {
    if (!autoPlay || slides.length <= 1 || !activeSlide) return;
    const isDirectVideo =
      activeSlide.kind === 'video' &&
      (activeSlide.src.startsWith('idb://') || !getYoutubeEmbedUrl(activeSlide.src));
    if (isDirectVideo) return; // direct <video> loops until 2 minutes have elapsed, then advances

    const timer = window.setTimeout(goNext, 120_000);
    return () => window.clearTimeout(timer);
  }, [autoPlay, slides.length, activeSlide, goNext]);

  return (
    <div className="bg-cream min-h-[75vh]">
      {/* 1. Header Section (kept intact, no divider border) */}
      <section className="pt-10 pb-4 sm:pt-14 sm:pb-6">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-3xl space-y-3">
            <p className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
              <span className="h-2 w-2 rounded-full bg-gold" />
              {productsPage.badge || 'Our Products'}
            </p>
            <h1 className="font-display text-[1.85rem] sm:text-[2.65rem] font-bold tracking-[-0.03em] leading-[1.12] text-purple-deep">
              {productsPage.heading}
            </h1>
            <p className="text-[0.98rem] sm:text-[1.04rem] leading-relaxed text-ink-secondary">
              {productsPage.description}
            </p>
          </div>
        </div>
      </section>

      {/* 2. Picture + Video Advertisement Showcase + Content Below */}
      <section className="pt-4 pb-10 sm:pt-6 sm:pb-16 space-y-8">
        {slides.length > 0 && activeSlide ? (
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="rounded-2xl border border-purple-border bg-white shadow-(--shadow-card) overflow-hidden">
              <div className="relative h-60 sm:h-80 lg:h-96 w-full bg-[#160928]">
                <AdSlideStage
                  slide={activeSlide}
                  autoPlay={autoPlay}
                  isMuted={isMuted}
                  onToggleMute={() => setIsMuted((m) => !m)}
                  onAutoplayMutedFallback={() => setIsMuted(true)}
                  onVideoEnded={handleVideoEnded}
                />

                {/* Top-right Auto-play toggle */}
                {slides.length > 1 && (
                  <button
                    type="button"
                    onClick={() => setAutoPlay((v) => !v)}
                    aria-label={autoPlay ? 'Pause advertisement rotation' : 'Play advertisement rotation'}
                    className="absolute top-3 right-3 sm:top-4 sm:right-4 inline-flex items-center gap-1.5 rounded-full bg-[#1B0930]/85 px-3 py-1.5 text-[0.75rem] font-medium text-white hover:bg-purple border border-white/15 transition-colors cursor-pointer"
                  >
                    {autoPlay ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                    <span>{autoPlay ? 'Auto' : 'Paused'}</span>
                  </button>
                )}

                {/* Left / Right Navigation Arrows */}
                {slides.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={goPrev}
                      aria-label="Previous product slide"
                      className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1B0930]/80 text-white hover:bg-purple border border-white/15 transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={goNext}
                      aria-label="Next product slide"
                      className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1B0930]/80 text-white hover:bg-purple border border-white/15 transition-colors cursor-pointer"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {(slides.length > 1 || activeSlide.description) && (
                <div className="px-5 py-4 sm:px-6 flex flex-wrap items-center justify-between gap-3">
                  {activeSlide.description ? (
                    <p className="text-[0.96rem] sm:text-[1rem] leading-relaxed text-ink-secondary max-w-3xl">
                      {activeSlide.description}
                    </p>
                  ) : (
                    <span />
                  )}
                  {slides.length > 1 && (
                    <div className="flex items-center gap-1.5 ml-auto">
                      {slides.map((s, idx) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => setActiveIndex(idx)}
                          aria-label={`View slide ${idx + 1}`}
                          className={`h-2 rounded-full transition-all cursor-pointer ${
                            idx === safeIndex ? 'w-6 bg-purple' : 'w-2 bg-[#D8C8EC] hover:bg-purple/50'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="mx-auto max-w-7xl px-4 sm:px-8">
            <div className="rounded-2xl border border-border-warm bg-white p-8 sm:p-12 text-center space-y-3">
              <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-soft text-purple">
                <Film className="h-6 w-6" />
              </span>
              <h2 className="font-display text-[1.15rem] font-semibold text-purple-deep">
                Product Pictures &amp; Videos Coming Soon
              </h2>
              <p className="max-w-md mx-auto text-[0.9rem] text-ink-secondary">
                Log in to the Admin Dashboard and upload any number of pictures and product videos under <strong>Our Products</strong>.
              </p>
            </div>
          </div>
        )}

        {/* 3. Product Content Cards & Explanation Section */}
        {((productsPage.productCards?.length ?? 0) > 0 ||
          productsPage.explanationHeading?.trim() ||
          productsPage.explanationBody?.trim()) && (
          <div className="mx-auto max-w-7xl px-4 sm:px-8 space-y-6">
            {productsPage.explanationHeading?.trim() && (
              <h2 className="font-display text-[1.5rem] sm:text-[2rem] font-bold tracking-tight text-purple-deep">
                {productsPage.explanationHeading}
              </h2>
            )}

            {(productsPage.productCards?.length ?? 0) > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-start">
                {(productsPage.productCards ?? []).map((card) => {
                  const isExpanded = Boolean(expandedCards[card.id]);
                  const hasDetail = Boolean(card.detail?.trim());
                  return (
                    <article
                      key={card.id}
                      className="group flex flex-col rounded-2xl border border-border-warm bg-white p-4 sm:p-6 transition-all hover:-translate-y-0.5 hover:border-purple/40 hover:shadow-(--shadow-card)"
                    >
                      <div className="mb-4 sm:mb-5 flex items-start justify-between gap-3">
                        <ProgramIcon
                          name={card.iconName || 'layers'}
                          accent={card.accent || 'lavender'}
                          size="md"
                        />
                        <button
                          type="button"
                          onClick={() => toggleCard(card.id)}
                          aria-expanded={isExpanded}
                          aria-controls={`product-card-detail-${card.id}`}
                          aria-label={
                            isExpanded
                              ? `Collapse ${card.title || 'product'} details`
                              : `Expand ${card.title || 'product'} details`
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

                      {card.title?.trim() &&
                        (productsPage.explanationHeading?.trim() ? (
                          <h3 className="font-display text-[1.15rem] font-semibold text-purple-deep mb-2">
                            {card.title}
                          </h3>
                        ) : (
                          <h2 className="font-display text-[1.15rem] font-semibold text-purple-deep mb-2">
                            {card.title}
                          </h2>
                        ))}

                      {card.summary?.trim() && (
                        <p
                          className={`text-[0.9rem] leading-relaxed text-ink-secondary ${
                            isExpanded ? '' : 'line-clamp-2'
                          }`}
                        >
                          {card.summary}
                        </p>
                      )}

                      {hasDetail && (
                        <div
                          id={`product-card-detail-${card.id}`}
                          className="accordion-panel mt-auto"
                          data-open={isExpanded ? 'true' : 'false'}
                        >
                          <div>
                            {isExpanded && (
                              <div className="mt-3 pt-3 border-t border-border-subtle text-[0.86rem] leading-relaxed text-ink-secondary whitespace-pre-line">
                                {card.detail}
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}

            {productsPage.explanationBody?.trim() && (
              <div className="rounded-3xl border border-border-warm bg-white p-6 sm:p-10 shadow-(--shadow-paper)">
                <div className="text-[0.98rem] sm:text-[1.03rem] leading-[1.78] text-ink-secondary whitespace-pre-line max-w-4xl">
                  {productsPage.explanationBody}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}
