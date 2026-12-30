import { Suspense, lazy, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { ProgramIcon } from '../../components/common/ProgramIcon';
import { useCms } from '../../context/CmsContext';
import { usePageMeta } from '../../hooks/usePageMeta';

const ProgramMiniGame = lazy(() =>
  import('../../components/programs/ProgramMiniGame').then((m) => ({
    default: m.ProgramMiniGame,
  }))
);

export function ProgramsPage() {
  const { store } = useCms();
  const [query] = useState('');
  const [expandedPrograms, setExpandedPrograms] = useState<Record<string, boolean>>({});

  usePageMeta({
    title: 'Cognitive Development Programs — SharpBrain IQ',
    description:
      'Explore all eight SharpBrain IQ programs covering IQ development, memory, logical reasoning, concentration, mathematical thinking, creativity, problem-solving, and visual perception.',
    path: '/programs',
  });

  const toggleProgram = (id: string) => {
    setExpandedPrograms((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filtered = store.programs
    .filter((p) => p.status === 'published')
    .sort((a, b) => a.order - b.order)
    .filter((p) => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return (
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.focusAreas.some((f) => f.toLowerCase().includes(q))
      );
    });

  return (
    <div className="bg-cream py-8 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-[0.76rem] font-semibold uppercase tracking-[0.11em] text-purple">
              Program Directory
            </p>
            <h1 className="font-display text-[1.8rem] sm:text-[2.7rem] font-bold tracking-[-0.03em] leading-[1.12] text-purple-deep">
              Cognitive Development Programs
            </h1>
            <p className="text-[1.01rem] leading-relaxed text-ink-secondary">
              Browse our core tracks designed to strengthen logic, memory, concentration, creativity, and independent thinking.
            </p>
          </div>

          {/* <div className="relative w-full md:w-72">
            <Search className="h-4 w-4 text-[#8E7DA4] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search programs or skills…"
              className="w-full rounded-xl border border-border-warm bg-white pl-10 pr-4 py-2.5 text-[0.9rem] text-ink placeholder:text-[#8E7DA4] focus:border-purple focus:outline-none"
            />
          </div> */}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-2xl border border-border-warm bg-white p-12 text-center">
            <p className="font-display text-[1.1rem] font-semibold text-purple-deep">
              No matching programs found
            </p>
            <p className="mt-1 text-[0.9rem] text-ink-muted">
              Try clearing your search to view all eight programs.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 items-start">
            {filtered.map((program) => {
              const isExpanded = Boolean(expandedPrograms[program.id]);
              return (
                <article
                  key={program.id}
                  className={`group flex flex-col rounded-2xl border border-border-warm bg-white p-4 sm:p-6 transition-all hover:-translate-y-0.5 hover:border-purple/40 hover:shadow-(--shadow-card) ${
                    isExpanded ? '' : 'min-h-70'
                  }`}
                >
                  <div className="mb-4 sm:mb-5 flex items-start justify-between gap-3 ">
                    <ProgramIcon name={program.iconName} accent={program.accent} size="md" />
                    <button
                      type="button"
                      onClick={() => toggleProgram(program.id)}
                      aria-expanded={isExpanded}
                      aria-controls={`directory-program-summary-${program.id}`}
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
                  <h2 className="font-display text-[1.15rem] font-semibold text-purple-deep mb-2">
                    {program.title}
                  </h2>
                  <p
                    id={`directory-program-summary-${program.id}`}
                    className={`text-[0.9rem] leading-relaxed text-ink-secondary mb-4 ${
                      isExpanded ? 'min-h-24' : 'line-clamp-2 min-h-12'
                    }`}
                  >
                    {program.summary}
                  </p>
                  <ul className="min-h-19 space-y-1.5 text-[0.82rem] text-ink-muted">
                    {program.focusAreas.slice(0, 2).map((area) => (
                      <li key={area} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                        {area}
                      </li>
                    ))}
                  </ul>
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
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
