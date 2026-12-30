import { useEffect, useState } from 'react';
import { ArrowDown, Brain,  RotateCcw,  } from 'lucide-react';
import {
  COGNITIVE_PILLARS,
  academicScoreToStandardPosition,
  clampAcademicScore,
  getScoreProfile,
} from '../../utils/academicScoreFlow';

interface AcademicScorePanelProps {
  score: number;
  onScoreChange: (nextScore: number) => void;
}

const PRESET_SCORES = [
  { label: '35%', value: 35, hint: 'Foundational' },
  { label: '52%', value: 52, hint: 'Guided' },
  { label: '74%', value: 74, hint: 'Core' },
  { label: '86%', value: 86, hint: 'Accelerated' },
  { label: '96%', value: 96, hint: 'Enrichment' },
];

const CURVE_TICKS = [55, 70, 85, 100, 115, 130, 145];

/** Normal distribution curve y-value (SVG coordinates: x in [30..390], baseline y=152) */
function bellCurveY(standardScore: number): number {
  const z = (standardScore - 100) / 15;
  const pdf = Math.exp(-0.5 * z * z);
  return 152 - pdf * 116;
}

function bellCurveX(standardScore: number): number {
  const clamped = Math.max(50, Math.min(150, standardScore));
  return 30 + ((clamped - 50) / 100) * 360;
}

function buildBellCurvePath(): string {
  const points: string[] = [];
  for (let s = 50; s <= 150; s += 2) {
    const x = bellCurveX(s).toFixed(1);
    const y = bellCurveY(s).toFixed(1);
    points.push(`${s === 50 ? 'M' : 'L'} ${x} ${y}`);
  }
  return points.join(' ');
}

const BELL_CURVE_LINE = buildBellCurvePath();
const BELL_CURVE_AREA = `${BELL_CURVE_LINE} L ${bellCurveX(150).toFixed(1)} 152 L ${bellCurveX(50).toFixed(1)} 152 Z`;

export function AcademicScorePanel({ score, onScoreChange }: AcademicScorePanelProps) {
  const safeScore = clampAcademicScore(score);
  const [draftScore, setDraftScore] = useState<string>(String(safeScore));

  useEffect(() => {
    setDraftScore(String(safeScore));
  }, [safeScore]);

  const profile = getScoreProfile(safeScore);
  const stdPos = academicScoreToStandardPosition(safeScore);
  const markerX = bellCurveX(stdPos);
  const markerY = bellCurveY(stdPos);

  return (
    <section
      id="score-planner"
      className="relative bg-white py-10 sm:py-16 border-b border-purple-border scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        <div className="rounded-2xl sm:rounded-3xl border border-purple-border bg-white shadow-(--shadow-card) overflow-hidden">
          <div className="h-1.5 w-full bg-linear-to-r from-purple via-gold to-purple" />

          <div className="p-4 sm:p-9 lg:p-10 space-y-6 sm:space-y-8">
            {/* Header + Score Input Controls */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
              <div className="lg:col-span-6 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  {/* <span className="inline-flex items-center gap-1.5 rounded-full border border-purple-border bg-purple-soft px-3 py-1 text-[0.74rem] font-semibold uppercase tracking-[0.09em] text-purple">
                    <Sparkles className="h-3.5 w-3.5 text-gold-ink" />
                    Parent Score Explorer
                  </span> */}
                  {/* <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-border bg-gold-soft px-3 py-1 text-[0.74rem] font-semibold text-gold-ink">
                    <EyeOff className="h-3.5 w-3.5" />
                    Not saved · Live preview only
                  </span> */}
                </div>

                <h2 className="font-display text-[1.45rem] sm:text-[2.05rem] font-bold tracking-tight leading-[1.18] text-purple-deep">
                  Enter Your Child&rsquo;s Recent Academic Score
                </h2>
                <p className="text-[0.95rem] leading-[1.65] text-ink-secondary">
                  Adjust the score below to see how this entire page—recommended learning pathways, cognitive psychology focus areas, learning stages, and growth milestones—adapts immediately to your child&rsquo;s current needs.
                </p>
              </div>

              <div className="lg:col-span-6 rounded-2xl border border-purple-border bg-purple-tint/70 p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label
                    htmlFor="parent-academic-score"
                    className="font-display text-[0.96rem] font-semibold text-purple-deep"
                  >
                    Recent School / Assessment Score (%)
                  </label>

                  <div className="flex items-center gap-2">
                    <input
                      id="parent-academic-score"
                      type="text"
                      inputMode="numeric"
                      maxLength={3}
                      value={draftScore}
                      onChange={(e) => {
                        const raw = e.target.value.replace(/[^0-9]/g, '');
                        setDraftScore(raw);
                        if (raw !== '') {
                          onScoreChange(clampAcademicScore(Number(raw)));
                        }
                      }}
                      onBlur={() => {
                        if (draftScore === '') {
                          setDraftScore(String(safeScore));
                        } else {
                          const clamped = clampAcademicScore(Number(draftScore));
                          setDraftScore(String(clamped));
                          onScoreChange(clamped);
                        }
                      }}
                      className="w-20 rounded-xl border border-purple-border bg-white px-3 py-1.5 text-center font-display text-[1.2rem] font-bold text-purple-deep focus:border-purple focus:outline-none"
                    />
                    <span className="font-display text-[1.1rem] font-bold text-purple">%</span>
                    <button
                      type="button"
                      onClick={() => onScoreChange(74)}
                      title="Reset to 74%"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-purple-border bg-white text-purple hover:bg-purple-soft transition-colors cursor-pointer"
                      aria-label="Reset academic score to 74%"
                    >
                      <RotateCcw className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <input
                  type="range"
                  min={0}
                  max={100}
                  value={safeScore}
                  aria-label="Academic score percentage slider"
                  onChange={(e) => onScoreChange(clampAcademicScore(Number(e.target.value)))}
                  className="w-full accent-purple cursor-pointer"
                />

                {/* Smooth animated score progress indicator */}
                {/* <div className="h-1.5 w-full overflow-hidden rounded-full bg-purple-soft">
                  <div
                    className="h-full rounded-full bg-linear-to-r from-purple via-[#8A56C4] to-gold transition-[width] duration-500 ease-out"
                    style={{ width: `${safeScore}%` }}
                  />
                </div> */}

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[0.76rem] font-medium text-ink-muted mr-1">Try score:</span>
                  {PRESET_SCORES.map((preset) => {
                    const active = safeScore === preset.value;
                    return (
                      <button
                        key={preset.value}
                        type="button"
                        onClick={() => onScoreChange(preset.value)}
                        className={`rounded-lg border px-2.5 py-1 text-[0.78rem] font-semibold transition-all duration-200 active:scale-[0.97] cursor-pointer ${
                          active
                            ? 'border-purple bg-purple text-gold shadow-xs'
                            : 'border-purple-border bg-white text-purple-deep hover:border-purple/50 hover:bg-purple-soft'
                        }`}
                      >
                        {preset.label} · {preset.hint}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Live Visual Insights: Bell Curve + Cognitive Psychology 6 Pillars */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              {/* Left: Understanding Your Child's Scores (Bell Curve) */}
              <div className="lg:col-span-6 rounded-2xl border border-border-warm bg-cream/60 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-widest text-purple">
                      Understanding Your Child&rsquo;s Scores
                    </p>
                    <h3 className="font-display text-[1.18rem] font-bold text-purple-deep mt-0.5">
                      {profile.bandTitle}
                    </h3>
                  </div>
                  <span className="rounded-full border border-gold-border bg-gold-soft px-3 py-1 text-[0.76rem] font-semibold text-gold-ink">
                    {profile.bellCurveRangeLabel}
                  </span>
                </div>

                <p className="text-[0.89rem] leading-relaxed text-ink-secondary">
                  {profile.parentSummary}
                </p>

                {/* SVG Bell Curve */}
                <div className="rounded-xl border border-purple-border bg-white p-3">
                  <svg
                    viewBox="0 0 420 185"
                    className="w-full h-auto"
                    role="img"
                    aria-label={`Illustrative bell curve showing ${profile.bellCurveRangeLabel} at ${safeScore}%`}
                  >
                    <defs>
                      <linearGradient id="sbBellFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#582788" stopOpacity="0.22" />
                        <stop offset="100%" stopColor="#582788" stopOpacity="0.03" />
                      </linearGradient>
                    </defs>

                    {/* Vertical tick lines */}
                    {CURVE_TICKS.map((tick) => {
                      const x = bellCurveX(tick);
                      const yTop = bellCurveY(tick);
                      return (
                        <g key={tick}>
                          <line
                            x1={x}
                            y1={yTop}
                            x2={x}
                            y2={152}
                            stroke="#DFD2EE"
                            strokeWidth="1"
                            strokeDasharray={tick === 100 ? undefined : '3 3'}
                          />
                          <text
                            x={x}
                            y={170}
                            textAnchor="middle"
                            fontSize="10"
                            fontWeight="600"
                            fill="#4A2E6B"
                          >
                            {tick}
                          </text>
                        </g>
                      );
                    })}

                    {/* Bell area + curve */}
                    <path d={BELL_CURVE_AREA} fill="url(#sbBellFill)" />
                    <path d={BELL_CURVE_LINE} fill="none" stroke="#582788" strokeWidth="2.5" />
                    <line x1="24" y1="152" x2="396" y2="152" stroke="#582788" strokeWidth="1.5" />

                    {/* Range labels */}
                    <text x="64" y="24" textAnchor="middle" fontSize="8.5" fill="#6B5A82">
                      Significantly below
                    </text>
                    <text x="132" y="24" textAnchor="middle" fontSize="8.5" fill="#6B5A82">
                      Below avg
                    </text>
                    <text x="210" y="24" textAnchor="middle" fontSize="9" fontWeight="700" fill="#582788">
                      Average range
                    </text>
                    <text x="288" y="24" textAnchor="middle" fontSize="8.5" fill="#6B5A82">
                      Above avg
                    </text>
                    <text x="358" y="24" textAnchor="middle" fontSize="8.5" fill="#6B5A82">
                      Significantly above
                    </text>

                    {/* Active Score Marker (smooth glide along curve) */}
                    <line
                      x1={markerX}
                      y1={markerY}
                      x2={markerX}
                      y2={152}
                      stroke="#F7BE0D"
                      strokeWidth="2"
                      style={{ transition: 'all 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                    <circle
                      cx={markerX}
                      cy={markerY}
                      r="9"
                      fill="#F7BE0D"
                      fillOpacity="0.28"
                      className="animate-milestone-pulse"
                      style={{
                        transformOrigin: `${markerX}px ${markerY}px`,
                        transition: 'all 450ms cubic-bezier(0.16, 1, 0.3, 1)',
                      }}
                    />
                    <circle
                      cx={markerX}
                      cy={markerY}
                      r="5.5"
                      fill="#F7BE0D"
                      stroke="#2B0F47"
                      strokeWidth="2"
                      style={{ transition: 'all 450ms cubic-bezier(0.16, 1, 0.3, 1)' }}
                    />
                  </svg>
                  <p className="mt-1 text-center text-[0.73rem] text-ink-muted">
                    Illustrative Standard Scale ({profile.standardScoreRange}) · Educational learning guide only, not a clinical diagnosis.
                  </p>
                </div>
              </div>

              {/* Right: Cognitive Psychology 6-Pillar Focus */}
              <div className="lg:col-span-6 rounded-2xl border border-purple-border bg-purple-tint/55 p-5 sm:p-6 flex flex-col justify-between space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <p className="text-[0.72rem] font-semibold uppercase tracking-widest text-purple">
                      Cognitive Psychology Focus
                    </p>
                    <h3 className="font-display text-[1.18rem] font-bold text-purple-deep mt-0.5">
                      6 Core Pillars for {safeScore}% Score
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-purple px-3 py-1 text-[0.75rem] font-semibold text-gold">
                    <Brain className="h-3.5 w-3.5" />
                    Top 3 Highlighted
                  </span>
                </div>

                {/* 6 Pillars Grid surrounding Cognitive Psychology */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {COGNITIVE_PILLARS.map((pillar) => {
                    const isPrimary = profile.primaryPillars.includes(pillar.id);
                    return (
                      <div
                        key={pillar.id}
                        className={`rounded-xl border p-3.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-(--shadow-paper) ${
                          isPrimary
                            ? 'border-purple bg-white shadow-(--shadow-paper)'
                            : 'border-purple-border/70 bg-white/70 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-display text-[0.9rem] font-bold text-purple-deep">
                            {pillar.label}
                          </p>
                          {isPrimary && (
                            <span className="rounded-full bg-gold-soft border border-gold-border px-2 py-0.5 text-[0.68rem] font-semibold text-gold-ink">
                              Priority
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-[0.8rem] leading-snug text-ink-secondary">
                          {pillar.shortNote}
                        </p>
                      </div>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <p className="text-[0.82rem] font-medium text-purple">
                    {profile.neuroplasticityTip}
                  </p>
                  <a
                    href="#programs"
                    className="inline-flex items-center gap-1.5 rounded-xl bg-purple px-4 py-2 text-[0.83rem] font-semibold text-gold hover:bg-purple-hover transition-colors shrink-0"
                  >
                    See Tailored Programs
                    <ArrowDown className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
