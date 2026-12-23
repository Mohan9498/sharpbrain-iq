import { useEffect, useState } from 'react';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCms } from '../../context/CmsContext';
import type { AqArea } from '../../types/cms';

const OPTIONS = [
  { label: 'Never', value: 'never', points: 0 },
  { label: 'Rarely', value: 'rarely', points: 0 },
  { label: 'Often', value: 'often', points: 1 },
  { label: 'Very Often', value: 'very_often', points: 1 },
];

const AREAS: AqArea[] = [
  'Social & Eye Contact',
  'Communication',
  'Sensory & Comfort',
  'Routines & Play',
];

function getAqResult(totalScore: number, maxScore: number) {
  const highCutoff = Math.max(1, Math.round(maxScore * 0.6));
  const midCutoff = Math.max(1, Math.round(maxScore * 0.3));

  if (totalScore >= highCutoff) {
    return {
      heading: 'Several Observations Worth Discussing',
      badge: `${highCutoff}+ / ${maxScore} Noted`,
      badgeClass: 'border-gold-border bg-gold-soft text-gold-ink',
      body: 'Your answers show several everyday social, sensory, or routine traits that are worth discussing with a pediatrician or child specialist. Please remember this checklist is only a simple parent guide — it is not a medical diagnosis of autism.',
    };
  }
  if (totalScore >= midCutoff) {
    return {
      heading: 'A Few Everyday Traits Noted',
      badge: 'Moderate Mix',
      badgeClass: 'border-purple-border bg-purple-soft text-purple',
      body: 'Your answers show a few moments where your child may prefer extra calm, predictability, or support. If you have questions about how your child is growing, sharing these notes with a teacher or pediatrician is always helpful.',
    };
  }
  return {
    heading: 'Few Traits Noticed',
    badge: 'Low Score',
    badgeClass: 'border-[#CBE3D6] bg-[#EAF4EE] text-[#1F5C3F]',
    body: 'Based on your answers, very few of these everyday traits were noticed. Please remember this is a friendly parent reflection checklist, not a medical diagnosis.',
  };
}

export function FocusCheckPreview() {
  const { store } = useCms();
  const questions = store.aqQuestions;
  const totalSteps = questions.length;

  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(() =>
    Array(questions.length).fill(null)
  );
  const [submitted, setSubmitted] = useState(false);

  // Sync answer array cleanly if admin adds/removes questions
  useEffect(() => {
    setAnswers((prev) => {
      if (prev.length === questions.length) return prev;
      return questions.map((_, idx) => prev[idx] ?? null);
    });
    setStep((prev) => Math.min(prev, Math.max(0, questions.length - 1)));
  }, [questions.length]);

  if (totalSteps === 0) {
    return (
      <p className="text-center text-[0.9rem] text-ink-muted py-8">
        No AQ Test questions are currently configured. Add questions from the Admin portal.
      </p>
    );
  }

  const currentAnswer = answers[step] ?? null;
  const isLastStep = step === totalSteps - 1;
  const highCutoff = Math.max(1, Math.round(totalSteps * 0.6));

  const handleSelect = (optionValue: string) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = optionValue;
      return next;
    });
    if (!isLastStep) {
      window.setTimeout(() => {
        setStep((s) => Math.min(s + 1, totalSteps - 1));
      }, 220);
    }
  };

  const handlePrevious = () => setStep((s) => Math.max(0, s - 1));

  const handleNextOrSubmit = () => {
    if (isLastStep) {
      setSubmitted(true);
    } else {
      setStep((s) => Math.min(s + 1, totalSteps - 1));
    }
  };

  const handleRetake = () => {
    setAnswers(Array(totalSteps).fill(null));
    setStep(0);
    setSubmitted(false);
  };

  if (submitted) {
    const itemScores = questions.map((_, idx) => {
      const picked = OPTIONS.find((o) => o.value === answers[idx]);
      return picked ? picked.points : 0;
    });
    const totalScore = itemScores.reduce<number>((sum, s) => sum + s, 0);
    const tier = getAqResult(totalScore, totalSteps);

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h4 className="font-display text-[1.2rem] sm:text-[1.35rem] font-bold text-purple-deep">
            {tier.heading}
          </h4>
          <span
            className={`inline-flex items-center rounded-full border px-3 py-1 text-[0.76rem] font-semibold ${tier.badgeClass}`}
          >
            AQ Score: {totalScore} / {totalSteps}
          </span>
        </div>

        {/* Visual Score Bar */}
        <div className="space-y-1.5">
          <div className="h-2.5 w-full rounded-full bg-purple-soft overflow-hidden">
            <div
              className="h-full rounded-full bg-linear-to-r from-purple to-gold transition-all duration-500"
              style={{ width: `${(totalScore / totalSteps) * 100}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[0.72rem] text-ink-muted">
            <span>0 — Few traits</span>
            <span>{highCutoff}+ — Worth checking with a specialist</span>
            <span>{totalSteps}</span>
          </div>
        </div>

        <p className="text-[0.94rem] leading-[1.7] text-ink-secondary">{tier.body}</p>

        {/* Area Breakdown */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {AREAS.map((area) => {
            const areaIndices = questions
              .map((q, i) => (q.area === area ? i : -1))
              .filter((i) => i >= 0);
            if (areaIndices.length === 0) return null;
            const areaScore = areaIndices.reduce((sum, i) => sum + itemScores[i], 0);
            return (
              <div
                key={area}
                className="rounded-xl border border-border-warm bg-cream px-4 py-3 flex items-center justify-between gap-3"
              >
                <span className="text-[0.84rem] font-medium text-purple-deep">{area}</span>
                <span className="font-display text-[0.9rem] font-bold text-purple">
                  {areaScore} / {areaIndices.length}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <Link
            to="/get-started"
            className="inline-flex items-center gap-2 rounded-lg bg-purple px-5 py-2.5 text-[0.88rem] font-semibold text-white hover:bg-purple-hover transition-colors"
          >
            Request a Guided Introduction
            <ArrowRight className="h-4 w-4 text-gold" />
          </Link>
          <button
            type="button"
            onClick={handleRetake}
            className="inline-flex items-center gap-1.5 rounded-lg border border-border-warm bg-white px-4 py-2.5 text-[0.86rem] font-medium text-ink-secondary hover:bg-cream-deep transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Retake Check
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2 text-center">
        <p className="text-[0.82rem] font-semibold text-ink-secondary">
          Question {step + 1} of {totalSteps}
        </p>
        <div className="mx-auto h-1.5 max-w-md rounded-full bg-purple-soft overflow-hidden">
          <div
            className="h-full rounded-full bg-purple transition-all duration-300"
            style={{ width: `${((step + 1) / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-purple/35 bg-white">
        <div
          className="flex transition-transform duration-350 ease-out"
          style={{ transform: `translateX(-${step * 100}%)` }}
        >
          {questions.map((question, qIndex) => {
            const selected = answers[qIndex];
            return (
              <div
                key={question.id}
                className="w-full shrink-0 px-5 py-8 sm:px-10 sm:py-10 flex flex-col items-center text-center"
              >
                <span className="inline-flex items-center rounded-full bg-purple-soft px-3 py-1 text-[0.72rem] font-semibold text-purple mb-3">
                  {question.area}
                </span>

                <p className="max-w-2xl font-display text-[1.06rem] sm:text-[1.18rem] font-semibold leading-[1.45] text-purple-deep">
                  {question.text}
                </p>

                {question.example && (
                  <p className="mt-2 max-w-xl text-[0.84rem] leading-relaxed text-ink-muted">
                    {question.example}
                  </p>
                )}

                <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full max-w-xl">
                  {OPTIONS.map((opt) => {
                    const isActive = selected === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => handleSelect(opt.value)}
                        aria-pressed={isActive}
                        className={`rounded-lg border px-3 py-3 text-[0.88rem] font-medium transition-colors cursor-pointer ${
                          isActive
                            ? 'border-purple bg-purple text-white shadow-sm'
                            : 'border-purple/40 bg-white text-purple-deep hover:bg-purple-soft hover:border-purple'
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                <div className="mt-7 flex items-center justify-center gap-3">
                  {qIndex > 0 && (
                    <button
                      type="button"
                      onClick={handlePrevious}
                      className="rounded-lg border border-border-warm bg-white px-5 py-2 text-[0.88rem] font-medium text-ink-secondary hover:bg-cream-deep transition-colors cursor-pointer"
                    >
                      Previous
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleNextOrSubmit}
                    disabled={currentAnswer === null}
                    className="rounded-lg bg-gold px-6 py-2 text-[0.88rem] font-bold text-purple-deep hover:bg-gold-hover disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {qIndex === totalSteps - 1 ? 'See Summary' : 'Next'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <p className="text-center text-[0.74rem] text-ink-muted">
        Helpful parent reflection guide only — not a medical or clinical autism diagnosis.
      </p>
    </div>
  );
}
