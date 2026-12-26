import { type CSSProperties, type ReactNode, useState } from 'react';

/**
 * Shared utility: Fisher-Yates shuffle.
 */
function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Consistent editorial game frame across all 8 Learning Program cards.
 * Sized cleanly for narrow 4-column desktop cards (60% White · 30% Purple · 10% Yellow).
 */
function GameFrame({
  status,
  done = false,
  onReset,
  children,
}: {
  status: string;
  done?: boolean;
  onReset?: () => void;
  children: ReactNode;
}) {
  return (
    <div
      onClick={() => done && onReset?.()}
      title={done ? 'Tap for next round' : undefined}
      className={`w-full h-44 flex flex-col rounded-xl border bg-white px-3 py-2.5 shadow-2xs transition-colors ${
        done
          ? 'border-gold cursor-pointer bg-gold-soft/20'
          : 'border-purple-border/90'
      }`}
    >
      <div className="mb-1.5 flex shrink-0 items-center justify-center gap-1.5">
        <span
          className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
            done ? 'bg-gold' : 'bg-purple/55'
          }`}
        />
        <span
          className={`font-display text-[0.68rem] font-semibold tracking-[0.04em] truncate ${
            done ? 'text-gold-ink' : 'text-ink-muted'
          }`}
        >
          {status}
        </span>
      </div>

      <div className="flex flex-1 flex-col items-center justify-center">{children}</div>
    </div>
  );
}

const SHARDS = [
  { sx: '-24px', sy: '-20px', sr: '-42deg', clip: 'polygon(0 0, 100% 15%, 45% 100%)' },
  { sx: '24px', sy: '-18px', sr: '38deg', clip: 'polygon(20% 0, 100% 0, 75% 100%)' },
  { sx: '-28px', sy: '14px', sr: '-55deg', clip: 'polygon(0 25%, 90% 0, 60% 100%)' },
  { sx: '26px', sy: '16px', sr: '48deg', clip: 'polygon(10% 10%, 100% 40%, 35% 100%)' },
  { sx: '-4px', sy: '-26px', sr: '22deg', clip: 'polygon(50% 0, 100% 80%, 0 90%)' },
  { sx: '6px', sy: '26px', sr: '-28deg', clip: 'polygon(15% 0, 85% 20%, 50% 100%)' },
];

/**
 * Shared mirror-shatter wrong-answer overlay (glass cracks SVG + flying shards).
 */
function MirrorShatterOverlay({ shatterKey }: { shatterKey: number }) {
  return (
    <>
      <svg
        key={`crack-${shatterKey}`}
        viewBox="0 0 32 30"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M16 15 L4 3 M16 15 L28 4 M16 15 L3 22 M16 15 L29 24 M16 15 L16 2 M16 15 L10 28"
          stroke="#582788"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
      {SHARDS.map((s, si) => (
        <span
          key={`${shatterKey}-${si}`}
          aria-hidden="true"
          style={
            {
              '--sx': s.sx,
              '--sy': s.sy,
              '--sr': s.sr,
              clipPath: s.clip,
            } as CSSProperties
          }
          className="pointer-events-none absolute left-1/2 top-1/2 z-20 -ml-1.5 -mt-1.5 h-3 w-3 bg-linear-to-br from-white via-[#E6D9F6] to-[#B794E6] shadow-2xs animate-pg-shard"
        />
      ))}
    </>
  );
}

/**
 * Real, playable, randomized mini-games matched to each Learning Program.
 */
export function ProgramMiniGame({ slug }: { slug: string }) {
  return (
    <div
      role="group"
      aria-label={`Interactive game for ${slug.replace(/-/g, ' ')}`}
      className="relative w-full rounded-xl bg-purple-tint/75 p-1.5 select-none"
    >
      {slug === 'iq-development' && <IqPatternGame />}
      {slug === 'memory-training' && <MemoryFlipGame />}
      {slug === 'logical-reasoning' && <LogicOddOneOutGame />}
      {slug === 'concentration-training' && <FocusTargetGame />}
      {slug === 'mathematical-thinking' && <MathMissingGame />}
      {slug === 'creative-intelligence' && <CreativeBuilderGame />}
      {slug === 'problem-solving-skills' && <ProblemAdditionGame />}
      {slug === 'visual-perception' && <VisualTwinGame />}
      {![
        'iq-development',
        'memory-training',
        'logical-reasoning',
        'concentration-training',
        'mathematical-thinking',
        'creative-intelligence',
        'problem-solving-skills',
        'visual-perception',
      ].includes(slug) && <IqPatternGame />}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 1. IQ Development — Dynamic Pattern Completion                             */
/* -------------------------------------------------------------------------- */
const PATTERN_SHAPES = ['●', '◆', '▲', '■'] as const;

function makePatternRound() {
  const [a, b, c] = shuffle([...PATTERN_SHAPES]).slice(0, 3);
  const templates = [
    { seq: [a, b, a], answer: b },
    { seq: [a, a, b], answer: a },
    { seq: [a, b, c], answer: a },
  ];
  const chosen = templates[Math.floor(Math.random() * templates.length)];
  return { seq: chosen.seq, answer: chosen.answer, options: shuffle([a, b, c]) };
}

function IqPatternGame() {
  const [round, setRound] = useState(() => makePatternRound());
  const [selected, setSelected] = useState<string | null>(null);
  const [wrongOpt, setWrongOpt] = useState<string | null>(null);
  const [shatterKey, setShatterKey] = useState(0);
  const isSolved = selected === round.answer;

  const choose = (opt: string) => {
    if (isSolved || wrongOpt !== null) return;
    if (opt === round.answer) {
      setSelected(opt);
      setWrongOpt(null);
      return;
    }
    setWrongOpt(opt);
    setShatterKey((k) => k + 1);
    window.setTimeout(() => setWrongOpt(null), 640);
  };

  const reset = () => {
    setRound(makePatternRound());
    setSelected(null);
    setWrongOpt(null);
  };

  return (
    <GameFrame
      status={isSolved ? 'Pattern complete · Tap to replay' : 'Complete the pattern'}
      done={isSolved}
      onReset={reset}
    >
      <div className="flex flex-col items-center gap-2.5 font-display">
        <div className="flex items-center gap-1.5">
          {round.seq.map((sym, i) => (
            <span
              key={i}
              className="flex h-7.5 w-7.5 items-center justify-center rounded-lg bg-purple-soft text-[0.9rem] font-bold text-purple"
            >
              {sym}
            </span>
          ))}
          <span
            className={`flex h-7.5 w-7.5 items-center justify-center rounded-lg border text-[0.9rem] font-bold transition-all ${
              isSolved
                ? 'border-gold bg-gold text-purple-deep'
                : 'border-dashed border-purple/40 bg-purple-tint text-ink-muted'
            }`}
          >
            {isSolved ? selected : '?'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {round.options.map((opt) => {
            const isShattering = wrongOpt === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => choose(opt)}
                disabled={isSolved}
                aria-label={`Choose ${opt}`}
                className={`relative overflow-visible flex h-7.5 w-9 items-center justify-center rounded-lg border text-[0.9rem] font-bold transition-all cursor-pointer ${
                  isShattering
                    ? 'border-purple/50 bg-purple-soft text-purple-deep animate-pg-shake'
                    : isSolved && opt === round.answer
                      ? 'border-gold bg-gold text-purple-deep'
                      : 'border-purple-border bg-white text-purple shadow-2xs hover:border-purple hover:bg-purple-tint'
                }`}
              >
                <span className={isShattering ? 'opacity-35' : ''}>{opt}</span>
                {isShattering && <MirrorShatterOverlay shatterKey={shatterKey} />}
              </button>
            );
          })}
        </div>
      </div>
    </GameFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Memory Training — 4x2 Picture Card Match (Cup, Ball, Dog, Apple)        */
/* -------------------------------------------------------------------------- */
type PictureKind = 'cup' | 'ball' | 'dog' | 'apple';

interface MemCard {
  id: number;
  kind: PictureKind;
  label: string;
  matched: boolean;
}

const PICTURE_ITEMS: { kind: PictureKind; label: string }[] = [
  { kind: 'cup', label: 'Cup' },
  { kind: 'ball', label: 'Ball' },
  { kind: 'dog', label: 'Dog' },
  { kind: 'apple', label: 'Apple' },
];

function PictureSvg({ kind }: { kind: PictureKind }) {
  switch (kind) {
    case 'cup':
      return (
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path d="M7 12h13v8a5 5 0 0 1-5 5h-3a5 5 0 0 1-5-5v-8z" fill="#582788" />
          <path d="M20 14h2.5a2.5 2.5 0 0 1 0 5H20" fill="none" stroke="#582788" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M11 8c0-1.5 1.5-2 1.5-3.5M15.5 8c0-1.5 1.5-2 1.5-3.5" fill="none" stroke="#F7BE0D" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'ball':
      return (
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <circle cx="16" cy="16" r="10.5" fill="#F7BE0D" stroke="#582788" strokeWidth="2" />
          <path d="M9.5 8.5c3.5 4.5 3.5 10.5 0 15M22.5 8.5c-3.5 4.5-3.5 10.5 0 15" fill="none" stroke="#582788" strokeWidth="1.8" />
          <line x1="5.5" y1="16" x2="26.5" y2="16" stroke="#582788" strokeWidth="1.6" />
        </svg>
      );
    case 'dog':
      return (
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <ellipse cx="8" cy="13" rx="3.2" ry="6" transform="rotate(-14 8 13)" fill="#582788" />
          <ellipse cx="24" cy="13" rx="3.2" ry="6" transform="rotate(14 24 13)" fill="#582788" />
          <circle cx="16" cy="16.5" r="7.5" fill="#FFF8DD" stroke="#582788" strokeWidth="2" />
          <circle cx="13.2" cy="15.2" r="1.3" fill="#2B0F47" />
          <circle cx="18.8" cy="15.2" r="1.3" fill="#2B0F47" />
          <ellipse cx="16" cy="18.5" rx="2" ry="1.4" fill="#582788" />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 32 32" className="h-5 w-5" aria-hidden="true">
          <path d="M16 10c-3.8-1.2-7.5 1.4-7.5 6.4 0 5 3.3 9.6 6.2 9.6.8 0 1.3-.4 1.3-.4s.5.4 1.3.4c2.9 0 6.2-4.6 6.2-9.6 0-5-3.7-7.6-7.5-6.4z" fill="#582788" />
          <path d="M16 10V6" stroke="#2B0F47" strokeWidth="2" strokeLinecap="round" />
          <path d="M16.5 7.5c2.2-2.2 5-1.6 5.5.2-1.8 1.2-4.2 1.1-5.5-.2z" fill="#F7BE0D" />
        </svg>
      );
  }
}

function makeMemoryDeck(): MemCard[] {
  return shuffle([...PICTURE_ITEMS, ...PICTURE_ITEMS]).map((item, id) => ({
    id,
    kind: item.kind,
    label: item.label,
    matched: false,
  }));
}

function MemoryFlipGame() {
  const [deck, setDeck] = useState<MemCard[]>(() => makeMemoryDeck());
  const [open, setOpen] = useState<number[]>([]);
  const [locked, setLocked] = useState(false);
  const [shatterPair, setShatterPair] = useState<number[]>([]);
  const [shatterKey, setShatterKey] = useState(0);

  const matchedPairs = deck.filter((c) => c.matched).length / 2;
  const allMatched = matchedPairs === 4;

  const flip = (idx: number) => {
    if (locked || deck[idx].matched || open.includes(idx)) return;
    const nextOpen = [...open, idx];
    setOpen(nextOpen);

    if (nextOpen.length === 2) {
      const [a, b] = nextOpen;
      if (deck[a].kind === deck[b].kind) {
        setDeck((prev) =>
          prev.map((c, i) => (i === a || i === b ? { ...c, matched: true } : c))
        );
        setOpen([]);
      } else {
        setLocked(true);
        setShatterPair([a, b]);
        setShatterKey((k) => k + 1);
        window.setTimeout(() => {
          setShatterPair([]);
          setOpen([]);
          setLocked(false);
        }, 680);
      }
    }
  };

  const reset = () => {
    setDeck(makeMemoryDeck());
    setOpen([]);
    setShatterPair([]);
    setLocked(false);
  };

  return (
    <GameFrame
      status={allMatched ? 'Matched · Tap to replay' : `Find pairs · ${matchedPairs}/4`}
      done={allMatched}
      onReset={reset}
    >
      <div className="grid grid-cols-4 gap-1.5">
        {deck.map((card, idx) => {
          const isUp = card.matched || open.includes(idx);
          const isShattering = shatterPair.includes(idx);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => flip(idx)}
              disabled={card.matched}
              aria-label={isUp ? card.label : 'Hidden picture card'}
              className={`relative overflow-visible flex h-9 w-9.5 items-center justify-center rounded-lg border transition-all cursor-pointer ${
                card.matched
                  ? 'border-gold bg-gold-soft'
                  : isShattering
                    ? 'border-purple/50 bg-purple-soft animate-pg-shake'
                    : isUp
                      ? 'border-purple bg-white shadow-xs scale-[1.03]'
                      : 'border-purple/20 bg-purple text-gold/90 hover:bg-purple-hover'
              }`}
            >
              {isUp ? (
                <span className={isShattering ? 'opacity-35' : ''}>
                  <PictureSvg kind={card.kind} />
                </span>
              ) : (
                <span className="h-2 w-2 rounded-full bg-gold/80" />
              )}
              {isShattering && <MirrorShatterOverlay shatterKey={shatterKey} />}
            </button>
          );
        })}
      </div>
    </GameFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Logical Reasoning — Odd-One-Out Deduction                               */
/* -------------------------------------------------------------------------- */
function makeOddRound() {
  const oddRules = [
    { group: ['2', '4', '6', '8'], odd: ['3', '5', '7', '9'], label: 'Odd number' },
    { group: ['▲', '▲', '▲'], odd: ['●'], label: 'Different shape' },
    { group: ['★', '★', '★'], odd: ['◆'], label: 'Different symbol' },
    { group: ['5', '10', '15', '20'], odd: ['7', '11', '13', '17'], label: 'Not ×5' },
  ];
  const rule = oddRules[Math.floor(Math.random() * oddRules.length)];
  const normals = shuffle(rule.group).slice(0, 3);
  const oddOne = rule.odd[Math.floor(Math.random() * rule.odd.length)];
  return {
    items: shuffle([
      ...normals.map((v, i) => ({ id: `n-${i}`, val: v, isOdd: false })),
      { id: 'odd', val: oddOne, isOdd: true },
    ]),
    label: rule.label,
  };
}

function LogicOddOneOutGame() {
  const [round, setRound] = useState(() => makeOddRound());
  const [solved, setSolved] = useState(false);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [shatterKey, setShatterKey] = useState(0);

  const pick = (id: string, isOdd: boolean) => {
    if (solved || wrongId !== null) return;
    if (isOdd) {
      setSolved(true);
      setWrongId(null);
      return;
    }
    setWrongId(id);
    setShatterKey((k) => k + 1);
    window.setTimeout(() => setWrongId(null), 640);
  };

  const reset = () => {
    setRound(makeOddRound());
    setSolved(false);
    setWrongId(null);
  };

  return (
    <GameFrame
      status={solved ? `${round.label} · Tap for next` : 'Tap the odd one out'}
      done={solved}
      onReset={reset}
    >
      <div className="flex items-center gap-1.5 font-display">
        {round.items.map((item) => {
          const isShattering = wrongId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => pick(item.id, item.isOdd)}
              aria-label={`Select ${item.val}`}
              className={`relative overflow-visible flex h-9 w-9.5 items-center justify-center rounded-lg border text-[0.92rem] font-bold transition-all cursor-pointer ${
                isShattering
                  ? 'border-purple/50 bg-purple-soft text-purple-deep animate-pg-shake'
                  : solved && item.isOdd
                    ? 'border-gold bg-gold text-purple-deep'
                    : 'border-purple-border bg-white text-purple-deep shadow-2xs hover:border-purple hover:bg-purple-tint'
              }`}
            >
              <span className={isShattering ? 'opacity-35' : ''}>{item.val}</span>
              {isShattering && <MirrorShatterOverlay shatterKey={shatterKey} />}
            </button>
          );
        })}
      </div>
    </GameFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Concentration Training — 3x3 Target Tap (5 hits)                        */
/* -------------------------------------------------------------------------- */
const GOAL_HITS = 5;

function FocusTargetGame() {
  const [target, setTarget] = useState(() => Math.floor(Math.random() * 9));
  const [hits, setHits] = useState(0);
  const [wrongCell, setWrongCell] = useState<number | null>(null);
  const [shatterKey, setShatterKey] = useState(0);
  const done = hits >= GOAL_HITS;

  const tapCell = (idx: number) => {
    if (done || wrongCell !== null) return;
    if (idx !== target) {
      setWrongCell(idx);
      setShatterKey((k) => k + 1);
      window.setTimeout(() => setWrongCell(null), 640);
      return;
    }
    const nextHits = hits + 1;
    setHits(nextHits);
    if (nextHits < GOAL_HITS) {
      let next = Math.floor(Math.random() * 9);
      while (next === target) next = Math.floor(Math.random() * 9);
      setTarget(next);
    }
  };

  const reset = () => {
    setHits(0);
    setWrongCell(null);
    setTarget(Math.floor(Math.random() * 9));
  };

  return (
    <GameFrame
      status={done ? '5/5 focused · Tap to replay' : `Tap the gold dot · ${hits}/${GOAL_HITS}`}
      done={done}
      onReset={reset}
    >
      <div className="grid grid-cols-3 gap-1.5">
        {Array.from({ length: 9 }, (_, idx) => {
          const isTarget = !done && idx === target;
          const isShattering = wrongCell === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => tapCell(idx)}
              aria-label={isTarget ? 'Target dot' : 'Empty spot'}
              className={`relative overflow-visible flex h-7 w-10 items-center justify-center rounded-lg border transition-all cursor-pointer ${
                done
                  ? 'border-gold bg-gold-soft'
                  : isShattering
                    ? 'border-purple/50 bg-purple-soft animate-pg-shake'
                    : isTarget
                      ? 'border-gold bg-gold-soft/50 hover:scale-[1.03]'
                      : 'border-border-subtle bg-purple-tint/50'
              }`}
            >
              {isTarget && (
                <span className="h-3 w-3 rounded-full bg-gold shadow-[0_0_6px_rgba(247,190,13,0.85)] animate-pg-pop" />
              )}
              {isShattering && <MirrorShatterOverlay shatterKey={shatterKey} />}
            </button>
          );
        })}
      </div>
    </GameFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Mathematical Thinking — Random Multiplication Tables (5 to 9)           */
/* -------------------------------------------------------------------------- */
function makeMathRound() {
  const a = 5 + Math.floor(Math.random() * 5); // 5..9 table
  const b = 1 + Math.floor(Math.random() * 10); // × 1..10
  const answer = a * b;

  // Plausible nearby distractors from the same / adjacent tables
  const candidatePool = shuffle([
    answer + a,
    Math.max(5, answer - a),
    answer + b,
    Math.max(5, answer - b),
    answer + 2,
    Math.max(5, answer - 2),
    answer + 10,
  ]);

  const opts = new Set<number>([answer]);
  for (const val of candidatePool) {
    if (opts.size >= 4) break;
    if (val > 0 && val !== answer) opts.add(val);
  }
  while (opts.size < 4) {
    opts.add(5 + Math.floor(Math.random() * 85));
  }

  return { a, b, answer, options: shuffle(Array.from(opts)) };
}

function MathMissingGame() {
  const [round, setRound] = useState(() => makeMathRound());
  const [solved, setSolved] = useState(false);
  const [wrongVal, setWrongVal] = useState<number | null>(null);
  const [shatterKey, setShatterKey] = useState(0);

  const pick = (val: number) => {
    if (solved || wrongVal !== null) return;
    if (val === round.answer) {
      setSolved(true);
      setWrongVal(null);
      return;
    }
    setWrongVal(val);
    setShatterKey((k) => k + 1);
    window.setTimeout(() => setWrongVal(null), 640);
  };

  const reset = () => {
    setRound(makeMathRound());
    setSolved(false);
    setWrongVal(null);
  };

  return (
    <GameFrame
      status={solved ? 'Correct · Tap for next' : `Table of ${round.a} · Find answer`}
      done={solved}
      onReset={reset}
    >
      <div className="flex flex-col items-center gap-2.5 font-display">
        <div className="flex items-center gap-1.5 text-[0.95rem] font-bold text-purple-deep">
          <span className="flex h-7.5 w-8 items-center justify-center rounded-lg border border-purple-border bg-purple-tint text-purple">
            {round.a}
          </span>
          <span className="text-purple">×</span>
          <span className="flex h-7.5 w-8 items-center justify-center rounded-lg border border-purple-border bg-purple-tint text-purple">
            {round.b}
          </span>
          <span className="text-purple">=</span>
          <span
            className={`flex h-7.5 min-w-9 px-2 items-center justify-center rounded-lg border text-[0.92rem] font-bold transition-all ${
              solved
                ? 'border-gold bg-gold text-purple-deep'
                : 'border-dashed border-purple/40 bg-white text-ink-muted'
            }`}
          >
            {solved ? round.answer : '?'}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {round.options.map((opt) => {
            const isShattering = wrongVal === opt;
            return (
              <button
                key={opt}
                type="button"
                onClick={() => pick(opt)}
                disabled={solved}
                aria-label={`Choose ${opt}`}
                className={`relative overflow-visible flex h-7.5 min-w-9 px-2 items-center justify-center rounded-lg border text-[0.86rem] font-bold transition-all cursor-pointer ${
                  isShattering
                    ? 'border-purple/50 bg-purple-soft text-purple-deep animate-pg-shake'
                    : solved && opt === round.answer
                      ? 'border-gold bg-gold text-purple-deep'
                      : 'border-purple-border bg-white text-purple-deep shadow-2xs hover:border-purple hover:bg-purple-tint'
                }`}
              >
                <span className={isShattering ? 'opacity-35' : ''}>{opt}</span>
                {isShattering && <MirrorShatterOverlay shatterKey={shatterKey} />}
              </button>
            );
          })}
        </div>
      </div>
    </GameFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Creative Intelligence — Visual Shape Picture Builder (zero reading)     */
/* -------------------------------------------------------------------------- */
type SceneId = 'house' | 'rocket' | 'tree';

interface SceneSpec {
  id: SceneId;
  parts: { key: string; label: string }[];
}

const SCENES: (SceneSpec & { decoy: { key: string; label: string } })[] = [
  {
    id: 'house',
    parts: [
      { key: 'roof', label: 'Triangle roof' },
      { key: 'wall', label: 'Square walls' },
      { key: 'door', label: 'Door' },
    ],
    decoy: { key: 'sun', label: 'Sun' },
  },
  {
    id: 'rocket',
    parts: [
      { key: 'nose', label: 'Rocket cone' },
      { key: 'body', label: 'Rocket body' },
      { key: 'flame', label: 'Rocket boost' },
    ],
    decoy: { key: 'crown', label: 'Tree leaves' },
  },
  {
    id: 'tree',
    parts: [
      { key: 'crown', label: 'Tree leaves' },
      { key: 'trunk', label: 'Tree trunk' },
      { key: 'sun', label: 'Sun' },
    ],
    decoy: { key: 'roof', label: 'Triangle' },
  },
];

function PartShapeIcon({ partKey }: { partKey: string }) {
  switch (partKey) {
    case 'roof':
      return (
        <svg viewBox="0 0 28 24" className="h-5 w-5" aria-hidden="true">
          <polygon points="14,3 26,21 2,21" fill="#582788" stroke="#2B0F47" strokeWidth="1.5" strokeLinejoin="round" />
        </svg>
      );
    case 'wall':
      return (
        <svg viewBox="0 0 28 24" className="h-5 w-5" aria-hidden="true">
          <rect x="4" y="4" width="20" height="16" rx="2" fill="#E6D9F6" stroke="#582788" strokeWidth="2" />
        </svg>
      );
    case 'door':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-4.5" aria-hidden="true">
          <rect x="5" y="3" width="14" height="18" rx="2" fill="#F7BE0D" stroke="#825D00" strokeWidth="1.6" />
          <circle cx="15" cy="12" r="1.4" fill="#2B0F47" />
        </svg>
      );
    case 'nose':
      return (
        <svg viewBox="0 0 28 24" className="h-5 w-5" aria-hidden="true">
          <polygon points="14,3 23,21 5,21" fill="#F7BE0D" stroke="#825D00" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'body':
      return (
        <svg viewBox="0 0 28 24" className="h-5 w-5" aria-hidden="true">
          <rect x="6" y="2" width="16" height="20" rx="3" fill="#582788" />
          <circle cx="14" cy="12" r="3.2" fill="#FFFFFF" />
        </svg>
      );
    case 'flame':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-4.5" aria-hidden="true">
          <polygon points="5,4 19,4 12,21" fill="#F7BE0D" stroke="#582788" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'crown':
      return (
        <svg viewBox="0 0 28 24" className="h-5 w-5" aria-hidden="true">
          <circle cx="14" cy="12" r="9.5" fill="#E6D9F6" stroke="#582788" strokeWidth="2" />
        </svg>
      );
    case 'trunk':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-4.5" aria-hidden="true">
          <rect x="7" y="3" width="10" height="18" rx="2" fill="#582788" />
        </svg>
      );
    case 'sun':
      return (
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" fill="#F7BE0D" stroke="#825D00" strokeWidth="1.6" />
        </svg>
      );
    default:
      return null;
  }
}

function CreativeBuilderGame() {
  const [sceneIdx, setSceneIdx] = useState(() => Math.floor(Math.random() * SCENES.length));
  const [placed, setPlaced] = useState<string[]>([]);
  const [trayParts, setTrayParts] = useState(() =>
    shuffle([...SCENES[sceneIdx].parts, SCENES[sceneIdx].decoy])
  );
  const [draggingKey, setDraggingKey] = useState<string | null>(null);
  const [overCanvas, setOverCanvas] = useState(false);
  const [wrongKey, setWrongKey] = useState<string | null>(null);
  const [shatterKey, setShatterKey] = useState(0);

  const scene = SCENES[sceneIdx];
  const complete = placed.length === scene.parts.length;

  const placePart = (key: string) => {
    if (complete || wrongKey !== null) return;
    setDraggingKey(null);
    setOverCanvas(false);

    if (!scene.parts.some((p) => p.key === key)) {
      setWrongKey(key);
      setShatterKey((k) => k + 1);
      window.setTimeout(() => setWrongKey(null), 640);
      return;
    }

    setPlaced((prev) => (prev.includes(key) ? prev : [...prev, key]));
  };

  const nextScene = () => {
    const nextIdx = (sceneIdx + 1) % SCENES.length;
    setSceneIdx(nextIdx);
    setTrayParts(shuffle([...SCENES[nextIdx].parts, SCENES[nextIdx].decoy]));
    setPlaced([]);
    setWrongKey(null);
  };

  const has = (k: string) => placed.includes(k);

  return (
    <GameFrame
      status={complete ? 'Built! Tap for next' : 'Drag or tap shapes'}
      done={complete}
      onReset={nextScene}
    >
      <div className="flex flex-col items-center gap-2.5">
        {/* Blueprint Drop Zone */}
        <div
          onDragOver={(e) => {
            if (complete) return;
            e.preventDefault();
            setOverCanvas(true);
          }}
          onDragLeave={() => setOverCanvas(false)}
          onDrop={(e) => {
            e.preventDefault();
            const key = e.dataTransfer.getData('text/plain') || draggingKey;
            if (key) placePart(key);
          }}
          className={`flex h-17 w-22 items-center justify-center rounded-xl border transition-all ${
            complete
              ? 'border-gold bg-gold-soft/40'
              : overCanvas
                ? 'border-purple bg-purple-soft/50 scale-[1.03]'
                : 'border-purple-border bg-purple-tint/45'
          }`}
        >
          <svg viewBox="0 0 80 76" className="h-15 w-18" aria-hidden="true">
            {scene.id === 'house' && (
              <>
                <polygon
                  points="40,10 68,34 12,34"
                  fill={has('roof') ? '#582788' : 'none'}
                  stroke={has('roof') ? '#582788' : '#C9B8E0'}
                  strokeWidth="2.2"
                  strokeDasharray={has('roof') ? undefined : '4 3'}
                  strokeLinejoin="round"
                />
                <rect
                  x="18"
                  y="34"
                  width="44"
                  height="32"
                  rx="3"
                  fill={has('wall') ? '#E6D9F6' : 'none'}
                  stroke={has('wall') ? '#582788' : '#C9B8E0'}
                  strokeWidth="2.2"
                  strokeDasharray={has('wall') ? undefined : '4 3'}
                />
                <rect
                  x="33"
                  y="45"
                  width="14"
                  height="21"
                  rx="2"
                  fill={has('door') ? '#F7BE0D' : 'none'}
                  stroke={has('door') ? '#E0A900' : '#C9B8E0'}
                  strokeWidth="2"
                  strokeDasharray={has('door') ? undefined : '3 3'}
                />
              </>
            )}

            {scene.id === 'rocket' && (
              <>
                <polygon
                  points="40,6 54,26 26,26"
                  fill={has('nose') ? '#F7BE0D' : 'none'}
                  stroke={has('nose') ? '#E0A900' : '#C9B8E0'}
                  strokeWidth="2.2"
                  strokeDasharray={has('nose') ? undefined : '4 3'}
                  strokeLinejoin="round"
                />
                <rect
                  x="26"
                  y="26"
                  width="28"
                  height="28"
                  rx="4"
                  fill={has('body') ? '#582788' : 'none'}
                  stroke={has('body') ? '#582788' : '#C9B8E0'}
                  strokeWidth="2.2"
                  strokeDasharray={has('body') ? undefined : '4 3'}
                />
                {has('body') && <circle cx="40" cy="39" r="5" fill="#FFFFFF" />}
                <polygon
                  points="32,54 48,54 40,70"
                  fill={has('flame') ? '#F7BE0D' : 'none'}
                  stroke={has('flame') ? '#582788' : '#C9B8E0'}
                  strokeWidth="2"
                  strokeDasharray={has('flame') ? undefined : '3 3'}
                  strokeLinejoin="round"
                />
              </>
            )}

            {scene.id === 'tree' && (
              <>
                <circle
                  cx="62"
                  cy="16"
                  r="8"
                  fill={has('sun') ? '#F7BE0D' : 'none'}
                  stroke={has('sun') ? '#E0A900' : '#C9B8E0'}
                  strokeWidth="2"
                  strokeDasharray={has('sun') ? undefined : '3 3'}
                />
                <rect
                  x="34"
                  y="42"
                  width="12"
                  height="24"
                  rx="2"
                  fill={has('trunk') ? '#582788' : 'none'}
                  stroke={has('trunk') ? '#582788' : '#C9B8E0'}
                  strokeWidth="2"
                  strokeDasharray={has('trunk') ? undefined : '3 3'}
                />
                <circle
                  cx="40"
                  cy="29"
                  r="17"
                  fill={has('crown') ? '#E6D9F6' : 'none'}
                  stroke={has('crown') ? '#582788' : '#C9B8E0'}
                  strokeWidth="2.2"
                  strokeDasharray={has('crown') ? undefined : '4 3'}
                />
              </>
            )}
          </svg>
        </div>

        {/* Clean Shape Tray (includes 1 decoy shape for mirror-shatter wrong feedback) */}
        <div className="flex items-center gap-1.5">
          {trayParts.map((part) => {
            const isPlaced = has(part.key);
            const isShattering = wrongKey === part.key;
            return (
              <button
                key={part.key}
                type="button"
                draggable={!isPlaced && !complete}
                onDragStart={(e) => {
                  setDraggingKey(part.key);
                  e.dataTransfer.setData('text/plain', part.key);
                  e.dataTransfer.effectAllowed = 'move';
                }}
                onDragEnd={() => {
                  setDraggingKey(null);
                  setOverCanvas(false);
                }}
                onClick={() => placePart(part.key)}
                disabled={isPlaced}
                aria-label={part.label}
                className={`relative overflow-visible flex h-9.5 w-9.5 items-center justify-center rounded-lg border transition-all ${
                  isPlaced
                    ? 'border-dashed border-purple/20 bg-purple-tint/40 opacity-30 cursor-default'
                    : isShattering
                      ? 'border-purple/50 bg-purple-soft animate-pg-shake'
                      : 'border-purple-border bg-white shadow-2xs hover:-translate-y-0.5 hover:border-purple cursor-grab active:cursor-grabbing'
                }`}
              >
                <span className={isShattering ? 'opacity-35' : ''}>
                  <PartShapeIcon partKey={part.key} />
                </span>
                {isShattering && <MirrorShatterOverlay shatterKey={shatterKey} />}
              </button>
            );
          })}
        </div>
      </div>
    </GameFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 7. Problem-Solving Skills — 3-Column Addition (drag + mirror shatter)      */
/* -------------------------------------------------------------------------- */
const SPARKS = [
  { sx: '-20px', sy: '-14px' },
  { sx: '20px', sy: '-14px' },
  { sx: '-22px', sy: '12px' },
  { sx: '22px', sy: '12px' },
  { sx: '0px', sy: '-22px' },
];

interface AddCol {
  top: number;
  bottom: number;
  expected: string;
}

interface AdditionPuzzle {
  cols: AddCol[];
  choices: string[];
}

function generateAdditionPuzzle(): AdditionPuzzle {
  const cols: AddCol[] = Array.from({ length: 3 }, () => {
    const top = 1 + Math.floor(Math.random() * 8);
    const bottom = 1 + Math.floor(Math.random() * 8);
    return { top, bottom, expected: String(top + bottom) };
  });

  const choiceSet = new Set<string>(cols.map((c) => c.expected));
  const targetCount = Math.max(4, choiceSet.size + 1);
  while (choiceSet.size < targetCount) {
    choiceSet.add(String(1 + Math.floor(Math.random() * 16)));
  }

  return { cols, choices: shuffle(Array.from(choiceSet)) };
}

function ProblemAdditionGame() {
  const [puzzle, setPuzzle] = useState<AdditionPuzzle>(() => generateAdditionPuzzle());
  const [answers, setAnswers] = useState<(string | null)[]>([null, null, null]);
  const [dragging, setDragging] = useState<string | null>(null);
  const [overIdx, setOverIdx] = useState<number | null>(null);
  const [shatterIdx, setShatterIdx] = useState<number | null>(null);
  const [shatterVal, setShatterVal] = useState<string>('');
  const [shatterKey, setShatterKey] = useState(0);
  const [wrongCount, setWrongCount] = useState(0);

  const { cols, choices } = puzzle;
  const allSolved = answers.every((a, i) => a === cols[i].expected);
  const firstEmptyIdx = answers.findIndex((a) => a === null);
  const hintVal =
    !allSolved && wrongCount >= 2 && firstEmptyIdx !== -1
      ? cols[firstEmptyIdx].expected
      : null;

  const handlePlace = (colIdx: number, val: string) => {
    if (shatterIdx !== null || allSolved || colIdx < 0 || colIdx >= cols.length) return;
    if (answers[colIdx] !== null) return;

    setDragging(null);
    setOverIdx(null);

    if (val === cols[colIdx].expected) {
      setAnswers((prev) => {
        const next = [...prev];
        next[colIdx] = val;
        return next;
      });
      setWrongCount(0);
      return;
    }

    setShatterIdx(colIdx);
    setShatterVal(val);
    setShatterKey((k) => k + 1);
    setWrongCount((c) => c + 1);

    window.setTimeout(() => {
      setShatterIdx(null);
      setShatterVal('');
    }, 680);
  };

  const reset = () => {
    setPuzzle(generateAdditionPuzzle());
    setAnswers([null, null, null]);
    setDragging(null);
    setOverIdx(null);
    setShatterIdx(null);
    setShatterVal('');
    setWrongCount(0);
  };

  return (
    <GameFrame
      status={allSolved ? 'Solved · Tap for new puzzle' : 'Drag numbers to add'}
      done={allSolved}
      onReset={reset}
    >
      <div className="flex flex-col items-center gap-2 font-display">
        {/* Vertical Addition */}
        <div className="rounded-lg border border-purple-border bg-purple-tint/45 px-3 py-1.5">
          <div className="grid grid-cols-[14px_30px_30px_30px] items-center justify-items-center gap-x-1.5 text-[0.94rem] font-bold leading-tight">
            <span />
            {cols.map((c, i) => (
              <span key={`t-${i}`} className="text-purple">
                {c.top}
              </span>
            ))}

            <span className="text-purple">+</span>
            {cols.map((c, i) => (
              <span key={`b-${i}`} className="text-gold-ink">
                {c.bottom}
              </span>
            ))}
          </div>

          <div className="my-1 h-px w-full bg-purple/25" />

          <div className="grid grid-cols-[14px_30px_30px_30px] items-center justify-items-center gap-x-1.5">
            <span />
            {cols.map((_, idx) => {
              const val = answers[idx];
              const isShattering = shatterIdx === idx;
              const isOver = overIdx === idx;
              const isFilled = val !== null;

              return (
                <div
                  key={`slot-${idx}`}
                  onDragOver={(e) => {
                    if (isFilled) return;
                    e.preventDefault();
                    setOverIdx(idx);
                  }}
                  onDragLeave={() => {
                    if (overIdx === idx) setOverIdx(null);
                  }}
                  onDrop={(e) => {
                    e.preventDefault();
                    const dropped = e.dataTransfer.getData('text/plain') || dragging;
                    if (dropped) handlePlace(idx, dropped);
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={isFilled ? `Column ${idx + 1}: ${val}` : `Drop answer for column ${idx + 1}`}
                  className={`relative flex h-7 w-7.5 items-center justify-center rounded-md border text-[0.85rem] font-bold transition-all overflow-visible ${
                    isFilled
                      ? 'border-gold bg-gold text-purple-deep'
                      : isShattering
                        ? 'border-purple/50 bg-purple-soft text-purple-deep animate-pg-shake'
                        : isOver
                          ? 'border-dashed border-purple bg-purple-soft scale-105 text-purple'
                          : 'border-dashed border-purple/35 bg-white text-ink-muted'
                  }`}
                >
                  {isShattering ? (
                    <>
                      <span className="opacity-35">{shatterVal}</span>
                      <MirrorShatterOverlay shatterKey={shatterKey} />
                    </>
                  ) : (
                    <>
                      {val ?? ''}
                      {allSolved &&
                        idx === 1 &&
                        SPARKS.map((sp, spi) => (
                          <span
                            key={`sp-${spi}`}
                            aria-hidden="true"
                            style={{ '--sx': sp.sx, '--sy': sp.sy } as CSSProperties}
                            className="pointer-events-none absolute left-1/2 top-1/2 -ml-1 -mt-1 h-2 w-2 rounded-full bg-gold animate-pg-spark"
                          />
                        ))}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Draggable Numbers */}
        <div className={`flex items-start gap-1.5 ${hintVal ? 'pb-4' : ''}`}>
          {choices.map((val) => {
            const showFinger = hintVal === val;
            return (
              <div key={val} className="relative flex flex-col items-center">
                <button
                  type="button"
                  draggable={!allSolved}
                  onDragStart={(e) => {
                    setDragging(val);
                    e.dataTransfer.setData('text/plain', val);
                    e.dataTransfer.effectAllowed = 'move';
                  }}
                  onDragEnd={() => {
                    setDragging(null);
                    setOverIdx(null);
                  }}
                  onClick={() => {
                    if (firstEmptyIdx !== -1) handlePlace(firstEmptyIdx, val);
                  }}
                  disabled={allSolved}
                  aria-label={`Drag or tap ${val}`}
                  className={`flex h-7 w-7.5 items-center justify-center rounded-lg border text-[0.82rem] font-bold transition-all ${
                    allSolved
                      ? 'border-border-subtle bg-purple-tint/40 text-ink-muted/40 cursor-default'
                      : dragging === val
                        ? 'scale-105 border-purple bg-white text-purple shadow-sm cursor-grabbing opacity-85'
                        : showFinger
                          ? 'border-gold bg-white text-purple-deep shadow-xs cursor-grab active:cursor-grabbing'
                          : 'border-purple-border bg-white text-purple-deep shadow-2xs hover:-translate-y-0.5 hover:border-purple cursor-grab active:cursor-grabbing'
                  }`}
                >
                  {val}
                </button>
                {showFinger && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-4.5 text-[0.92rem] leading-none animate-pg-finger"
                  >
                    👆
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </GameFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* 8. Visual Perception — Spot the Exact Twin                                 */
/* -------------------------------------------------------------------------- */
interface GridGlyph {
  cells: number[];
  goldIdx: number;
}

function makeVisualRound(): {
  target: GridGlyph;
  choices: { glyph: GridGlyph; isMatch: boolean; id: string }[];
} {
  const combos: number[][] = [
    [0, 1, 2],
    [0, 1, 3],
    [0, 2, 3],
    [1, 2, 3],
  ];
  const targetCells = combos[Math.floor(Math.random() * combos.length)];
  const targetGold = targetCells[Math.floor(Math.random() * targetCells.length)];
  const target: GridGlyph = { cells: targetCells, goldIdx: targetGold };

  const decoys: GridGlyph[] = [
    { cells: targetCells, goldIdx: targetCells.find((c) => c !== targetGold) ?? targetCells[0] },
  ];
  for (const c of combos) {
    if (decoys.length >= 3) break;
    if (c.join(',') !== targetCells.join(',')) {
      decoys.push({ cells: c, goldIdx: c[0] });
    }
  }

  return {
    target,
    choices: shuffle([
      { glyph: target, isMatch: true, id: 'match' },
      ...decoys.slice(0, 3).map((g, i) => ({ glyph: g, isMatch: false, id: `decoy-${i}` })),
    ]),
  };
}

function MiniGridBadge({ glyph, highlight }: { glyph: GridGlyph; highlight?: boolean }) {
  return (
    <div
      className={`grid grid-cols-2 gap-0.5 rounded-md p-1 ${
        highlight ? 'bg-gold-soft' : 'bg-white'
      }`}
    >
      {[0, 1, 2, 3].map((idx) => {
        const filled = glyph.cells.includes(idx);
        const isGold = filled && glyph.goldIdx === idx;
        return (
          <span
            key={idx}
            className={`h-3 w-3 rounded-xs ${
              isGold
                ? 'bg-gold border border-gold-hover'
                : filled
                  ? 'bg-purple'
                  : 'bg-purple-tint border border-purple-border'
            }`}
          />
        );
      })}
    </div>
  );
}

function VisualTwinGame() {
  const [round, setRound] = useState(() => makeVisualRound());
  const [solved, setSolved] = useState(false);
  const [wrongId, setWrongId] = useState<string | null>(null);
  const [shatterKey, setShatterKey] = useState(0);

  const pick = (id: string, isMatch: boolean) => {
    if (solved || wrongId !== null) return;
    if (isMatch) {
      setSolved(true);
      setWrongId(null);
      return;
    }
    setWrongId(id);
    setShatterKey((k) => k + 1);
    window.setTimeout(() => setWrongId(null), 640);
  };

  const reset = () => {
    setRound(makeVisualRound());
    setSolved(false);
    setWrongId(null);
  };

  return (
    <GameFrame
      status={solved ? 'Twin found · Tap for next' : 'Find the exact match'}
      done={solved}
      onReset={reset}
    >
      <div className="flex flex-col items-center gap-2.5">
        <div className="rounded-lg border border-purple bg-white shadow-2xs">
          <MiniGridBadge glyph={round.target} />
        </div>

        <div className="flex items-center gap-1.5">
          {round.choices.map((c) => {
            const isShattering = wrongId === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => pick(c.id, c.isMatch)}
                aria-label={c.isMatch ? 'Exact match candidate' : 'Pattern candidate'}
                className={`relative overflow-visible rounded-lg border transition-all cursor-pointer ${
                  isShattering
                    ? 'border-purple/50 bg-purple-soft animate-pg-shake'
                    : solved && c.isMatch
                      ? 'border-gold shadow-xs scale-105'
                      : 'border-purple-border hover:-translate-y-0.5 hover:border-purple'
                }`}
              >
                <span className={isShattering ? 'block opacity-35' : 'block'}>
                  <MiniGridBadge glyph={c.glyph} highlight={solved && c.isMatch} />
                </span>
                {isShattering && <MirrorShatterOverlay shatterKey={shatterKey} />}
              </button>
            );
          })}
        </div>
      </div>
    </GameFrame>
  );
}
