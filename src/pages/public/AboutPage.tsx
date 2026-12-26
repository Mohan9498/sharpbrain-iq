import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import aboutFlatlay from '../../assets/images/about-flatlay.webp';
import trustEditorial from '../../assets/images/trust-editorial.webp';
import { Reveal } from '../../components/common/Reveal';
import { useCms } from '../../context/CmsContext';
import { usePageMeta } from '../../hooks/usePageMeta';

export function AboutPage() {
  const { store } = useCms();
  const { siteContent } = store;

  usePageMeta({
    title: 'About SharpBrain IQ — Mission, Vision & Learning Philosophy',
    description: siteContent.aboutLead,
    path: '/about',
  });

  return (
    <div>
      <section className="bg-white py-10 sm:py-16 border-b border-border-subtle">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-5">
            <p className="inline-flex items-center gap-2 text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
              <span className="h-2 w-2 rounded-full bg-gold" />
              About Sharp Brain
            </p>
            <h1 className="font-display text-[2.2rem] sm:text-[2.75rem] font-bold tracking-[-0.03em] leading-[1.12] text-purple-deep">
              Nurturing Young Minds, Building Brighter Futures.
            </h1>
            <p className="text-[1.02rem] leading-[1.7] text-ink-secondary">
              Sharp Brain is an IQ Booster and Early Learning Program designed for children aged{' '}
              <strong className="font-semibold text-purple-deep">1.5 to 8 years</strong>. Our program focuses on developing essential skills through engaging and activity-based learning.
            </p>
            <p className="text-[0.98rem] leading-[1.68] text-ink-secondary">
              We help children strengthen their{' '}
              <strong className="font-semibold text-purple-deep">memory, concentration, logical thinking, communication, creativity, and problem-solving abilities</strong>{' '}
              while building confidence and independent learning habits. Our activities also support early reading, writing, handwriting, and overall cognitive and motor skill development.
            </p>
            <div className="rounded-xl border border-gold-border bg-gold-soft/70 px-5 py-4">
              <p className="text-[0.94rem] leading-relaxed text-purple-deep">
                <strong className="font-display font-bold text-purple">Our Goal:</strong>{' '}
                To make learning enjoyable, build stronger minds, and help every child discover their potential.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/programs"
                className="inline-flex items-center gap-2 rounded-lg bg-purple px-5 py-3 text-[0.92rem] font-semibold text-white hover:bg-purple-hover transition-colors"
              >
                Explore Programs
                <ArrowRight className="h-4 w-4 text-gold" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-purple-border bg-white px-5 py-3 text-[0.92rem] font-semibold text-purple hover:bg-purple-soft transition-colors"
              >
                Contact Our Team
              </Link>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.08}>
            <img
              src={aboutFlatlay}
              width={1152}
              height={864}
              loading="eager"
              fetchPriority="high"
              decoding="sync"
              alt="Overhead flat-lay of wooden tangrams, abacus, magnifying glass, and geometric tiles"
              className="w-full h-auto rounded-2xl"
            />
          </Reveal>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 border-b border-border-subtle">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-2 gap-10">
          <Reveal className="rounded-2xl border border-border-warm bg-cream p-8 space-y-3">
            <h2 className="font-display text-[1.35rem] font-semibold text-purple">Our Mission</h2>
            <p className="text-[0.96rem] leading-[1.7] text-ink-secondary">{siteContent.aboutMission}</p>
          </Reveal>
          <Reveal className="rounded-2xl border border-[#DFD2EE] bg-cream-deep p-8 space-y-3" delay={0.06}>
            <h2 className="font-display text-[1.35rem] font-semibold text-purple">Our Vision</h2>
            <p className="text-[0.96rem] leading-[1.7] text-ink-secondary">{siteContent.aboutVision}</p>
          </Reveal>
        </div>
      </section>

      <section className="bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-[1.85rem] sm:text-[2.15rem] font-bold tracking-tight text-purple">
              Our Learning Philosophy
            </h2>
            <div className="space-y-5 divide-y divide-border-warm">
              {[
                {
                  title: 'Depth before speed',
                  copy: 'Children reason more clearly when given calm time to notice patterns, verify assumptions, and pause before answering.',
                },
                {
                  title: 'Concrete to abstract',
                  copy: 'Every track begins with tangible visual shapes, sequences, and everyday comparisons before introducing multi-step symbols.',
                },
                {
                  title: 'Balanced cognitive pillars',
                  copy: 'Logical analysis works best alongside working memory, sustained attention, spatial perception, and imaginative freedom.',
                },
                {
                  title: 'Encouragement without noise',
                  copy: 'Quiet visual feedback respects children’s focus—avoiding distracting animations, aggressive rankings, or artificial urgency.',
                },
              ].map((block, i) => (
                <div key={block.title} className={i > 0 ? 'pt-5' : ''}>
                  <h3 className="font-display text-[1.05rem] font-semibold text-purple">
                    {block.title}
                  </h3>
                  <p className="mt-1 text-[0.93rem] leading-relaxed text-ink-secondary">{block.copy}</p>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={0.08}>
            <img
              src={trustEditorial}
              width={1152}
              height={864}
              loading="lazy"
              alt="Thoughtful girl sketching geometric constellation patterns in a quiet reading corner"
              className="w-full h-auto rounded-2xl illustration-blend"
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}
