import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ProgramIcon } from '../../components/common/ProgramIcon';
import { useCms } from '../../context/CmsContext';
import { usePageMeta } from '../../hooks/usePageMeta';

export function ProgramDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { store } = useCms();

  const program = store.programs.find((p) => p.slug === slug && p.status === 'published');

  usePageMeta({
    title: program
      ? `${program.title} — SharpBrain IQ`
      : 'Program Not Found — SharpBrain IQ',
    description: program
      ? program.summary
      : 'Explore SharpBrain IQ cognitive learning programs.',
    path: program ? `/programs/${program.slug}` : '/programs',
  });
  const related = store.programs
    .filter((p) => p.status === 'published' && p.slug !== slug)
    .slice(0, 3);

  if (!program) {
    return (
      <div className="mx-auto max-w-3xl px-5 py-24 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold text-purple-deep">Program not found</h1>
        <p className="text-ink-secondary">This program may have been moved or unpublished.</p>
        <Link
          to="/programs"
          className="inline-flex items-center gap-2 rounded-lg bg-purple px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Programs
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-cream">
      <section className="py-10 sm:py-16 border-b border-border-subtle">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <Link
            to="/programs"
            className="inline-flex items-center gap-1.5 text-[0.86rem] font-medium text-purple hover:text-purple-deep mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            All Programs
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
            <ProgramIcon name={program.iconName} accent={program.accent} size="lg" />
            <h1 className="font-display text-[1.8rem] sm:text-[2.6rem] font-bold tracking-[-0.03em] leading-[1.12] text-purple-deep">
              {program.title}
            </h1>
          </div>

          <p className="max-w-3xl text-[1.06rem] leading-[1.72] text-ink-secondary">
            {program.description}
          </p>
        </div>
      </section>

      <section className="py-10 sm:py-16 bg-white border-b border-border-subtle">
        <div className="mx-auto max-w-5xl px-4 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
          <div className="md:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-[1.3rem] font-semibold text-purple-deep mb-4">
                Core Focus Areas
              </h2>
              <ul className="space-y-3">
                {program.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-3 text-[0.95rem] text-ink-secondary">
                    <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-purple" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-[1.3rem] font-semibold text-purple-deep mb-4">
                Typical Session Rhythm
              </h2>
              <ol className="space-y-3 border-l-2 border-[#E4D6F0] pl-5">
                {program.sessionRhythm.map((step, idx) => (
                  <li key={step} className="text-[0.94rem] text-ink-secondary">
                    <span className="font-display font-semibold text-purple mr-2">
                      {idx + 1}.
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="md:col-span-5 space-y-5">
            <div className="rounded-2xl border border-[#DFD2EE] bg-cream-deep p-6 space-y-3">
              <h3 className="font-display text-[1.02rem] font-semibold text-purple-deep">
                Parent Guidance Note
              </h3>
              <p className="text-[0.9rem] leading-relaxed text-ink-secondary">
                {program.parentGuidance}
              </p>
            </div>

            <div className="rounded-2xl border border-gold-border bg-[#FFF9E6] p-6 space-y-4">
              <h3 className="font-display text-[1.02rem] font-semibold text-purple-deep">
                Interested in {program.title}?
              </h3>
              <p className="text-[0.88rem] leading-relaxed text-ink-secondary">
                Share your goals and curiosity areas to request a calm introduction.
              </p>
              <Link
                to={`/get-started?program=${program.slug}`}
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-purple px-5 py-3 text-[0.9rem] font-semibold text-white hover:bg-purple-hover transition-colors"
              >
                Start Your Child&apos;s Journey
                <ArrowRight className="h-4 w-4 text-gold" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-10 sm:py-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-8">
          <h2 className="font-display text-[1.35rem] font-semibold text-purple-deep mb-6">
            Explore Related Programs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/programs/${item.slug}`}
                className="group rounded-2xl border border-border-warm bg-white p-5 transition-all hover:border-purple/40 hover:shadow-(--shadow-paper)"
              >
                <ProgramIcon name={item.iconName} accent={item.accent} size="sm" />
                <h3 className="mt-4 font-display text-[1.02rem] font-semibold text-purple-deep group-hover:text-purple">
                  {item.title}
                </h3>
                <p className="mt-1 text-[0.84rem] text-ink-muted line-clamp-2">{item.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
