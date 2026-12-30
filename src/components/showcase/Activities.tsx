import { Fragment, useEffect, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Lightbulb, RotateCcw, X } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* 1. Memory Games — Safe Fisher-Yates shuffle & ref-cleaned timeouts         */
/* -------------------------------------------------------------------------- */

const MEMORY_GLYPHS = [
  { id: 'fan', label: 'Fan' },
  { id: 'car', label: 'Car' },
  { id: 'cup', label: 'Cup' },
  { id: 'bus', label: 'Bus' },
  { id: 'cat', label: 'Cat' },
  { id: 'bag', label: 'Bag' },
] as const;

type GlyphId = (typeof MEMORY_GLYPHS)[number]['id'];

function GlyphShape({ id }: { id: GlyphId }) {
  return (
    <div className="flex flex-col items-center justify-center gap-1">
      <svg viewBox="0 0 40 40" className="h-9 w-9" aria-hidden="true">
        {id === 'fan' && (
          <>
            <circle cx="20" cy="17" r="3" fill="#F7BE0D" stroke="#582788" strokeWidth="1.6" />
            <ellipse cx="20" cy="9.5" rx="3" ry="5.5" fill="#582788" />
            <ellipse cx="26.5" cy="20.8" rx="5.5" ry="3" transform="rotate(-30 26.5 20.8)" fill="#582788" />
            <ellipse cx="13.5" cy="20.8" rx="5.5" ry="3" transform="rotate(30 13.5 20.8)" fill="#582788" />
            <path d="M20 20v12M14 33h12" stroke="#2B0F47" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}
        {id === 'car' && (
          <>
            <path d="M8 21l3-7h14l4 7h3a2 2 0 0 1 2 2v5H6v-5a2 2 0 0 1 2-2z" fill="#582788" />
            <path d="M12.5 15.5h5v4.5h-6.5l1.5-4.5zm7 0h4.8l2 4.5h-6.8v-4.5z" fill="#F2EBF9" />
            <circle cx="12.5" cy="28.5" r="3.4" fill="#F7BE0D" stroke="#2B0F47" strokeWidth="1.8" />
            <circle cx="27.5" cy="28.5" r="3.4" fill="#F7BE0D" stroke="#2B0F47" strokeWidth="1.8" />
          </>
        )}
        {id === 'cup' && (
          <>
            <path d="M10 14h15v9.5a6.5 6.5 0 0 1-6.5 6.5h-2a6.5 6.5 0 0 1-6.5-6.5V14z" fill="#582788" />
            <path d="M25 16.5h3a3 3 0 0 1 0 6h-3" fill="none" stroke="#582788" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M14.5 10c0-1.8 1.8-2.2 1.8-4M19.5 10c0-1.8 1.8-2.2 1.8-4" fill="none" stroke="#F7BE0D" strokeWidth="2" strokeLinecap="round" />
          </>
        )}
        {id === 'bus' && (
          <>
            <rect x="6" y="10" width="28" height="17" rx="3.5" fill="#F7BE0D" stroke="#582788" strokeWidth="2" />
            <rect x="9.5" y="13.5" width="6" height="6" rx="1" fill="#FFFFFF" stroke="#582788" strokeWidth="1.2" />
            <rect x="17" y="13.5" width="6" height="6" rx="1" fill="#FFFFFF" stroke="#582788" strokeWidth="1.2" />
            <rect x="24.5" y="13.5" width="6" height="6" rx="1" fill="#FFFFFF" stroke="#582788" strokeWidth="1.2" />
            <circle cx="12.5" cy="28.5" r="3.2" fill="#582788" />
            <circle cx="27.5" cy="28.5" r="3.2" fill="#582788" />
          </>
        )}
        {id === 'cat' && (
          <>
            <polygon points="10,16 12,7 18,13" fill="#582788" />
            <polygon points="30,16 28,7 22,13" fill="#582788" />
            <circle cx="20" cy="22" r="10" fill="#FFF8DD" stroke="#582788" strokeWidth="2.2" />
            <circle cx="16.5" cy="20.5" r="1.5" fill="#2B0F47" />
            <circle cx="23.5" cy="20.5" r="1.5" fill="#2B0F47" />
            <polygon points="20,23.5 18.2,21.8 21.8,21.8" fill="#F7BE0D" />
            <path d="M8 22h4M8 25h4M28 22h4M28 25h4" stroke="#582788" strokeWidth="1.4" strokeLinecap="round" />
          </>
        )}
        {id === 'bag' && (
          <>
            <path d="M15 13v-2a5 5 0 0 1 10 0v2" fill="none" stroke="#582788" strokeWidth="2.4" strokeLinecap="round" />
            <rect x="9" y="13" width="22" height="19" rx="4" fill="#582788" />
            <path d="M9 19h22" stroke="#F7BE0D" strokeWidth="2.4" />
            <rect x="17" y="17.5" width="6" height="4" rx="1" fill="#F7BE0D" />
          </>
        )}
      </svg>
      <span className="font-display text-[0.72rem] font-semibold text-purple-deep capitalize">
        {id}
      </span>
    </div>
  );
}

interface MemoryCard {
  uid: string;
  glyph: (typeof MEMORY_GLYPHS)[number];
}

function createShuffledDeck(): MemoryCard[] {
  const deck: MemoryCard[] = MEMORY_GLYPHS.flatMap((g) => [
    { uid: `${g.id}-a`, glyph: g },
    { uid: `${g.id}-b`, glyph: g },
  ]);
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [deck[i], deck[j]] = [deck[j], deck[i]];
  }
  return deck;
}

export function MemoryPreview() {
  const [deck, setDeck] = useState<MemoryCard[]>(() => createShuffledDeck());
  const [flipped, setFlipped] = useState<string[]>([]);
  const [matched, setMatched] = useState<string[]>([]);
  const [moves, setMoves] = useState(0);
  const timerRef = useRef<number | null>(null);

  const clearPendingTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => () => clearPendingTimer(), []);

  const allMatched = matched.length === deck.length;

  const handleFlip = (card: MemoryCard) => {
    if (timerRef.current !== null) return;
    if (flipped.includes(card.uid) || matched.includes(card.uid)) return;

    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const [firstUid, secondUid] = nextFlipped;
      const first = deck.find((c) => c.uid === firstUid);
      const second = deck.find((c) => c.uid === secondUid);

      if (first && second && first.glyph.id === second.glyph.id) {
        setMatched((prev) => [...prev, firstUid, secondUid]);
        setFlipped([]);
      } else {
        timerRef.current = window.setTimeout(() => {
          setFlipped([]);
          timerRef.current = null;
        }, 680);
      }
    }
  };

  const reset = () => {
    clearPendingTimer();
    setDeck(createShuffledDeck());
    setFlipped([]);
    setMatched([]);
    setMoves(0);
  };

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center justify-between ">
        <p className="text-[0.9rem] text-ink-secondary">
          Select two tiles to uncover matching picture pairs (fan, car, cup, bus, cat, bag).
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex shrink-0 items-center gap-0.5 rounded-lg border border-border-warm bg-white px-3 py-1.5 text-[0.82rem] font-medium text-purple hover:bg-purple-soft transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Shuffle
        </button>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-4 max-w-md mx-auto w-full">
        {deck.map((card) => {
          const isOpen = flipped.includes(card.uid) || matched.includes(card.uid);
          const isMatched = matched.includes(card.uid);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card)}
              aria-label={isOpen ? card.glyph.label : 'Hidden memory tile'}
              className={`aspect-square rounded-xl border transition-all duration-200 flex items-center justify-center ${
                isMatched
                  ? 'border-[#BBD9C8] bg-[#EAF4EE]'
                  : isOpen
                    ? 'border-purple bg-white shadow-sm'
                    : 'border-purple bg-purple hover:bg-purple-hover'
              }`}
            >
              {isOpen ? (
                <GlyphShape id={card.glyph.id} />
              ) : (
                <span className="h-2.5 w-2.5 rounded-full bg-gold" />
              )}
            </button>
          );
        })}
      </div>

      <div className="min-h-7 flex items-center justify-center">
        {allMatched ? (
          <p className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4EE] px-3.5 py-1 text-[0.84rem] font-medium text-[#2C6C4D]">
            <Check className="h-4 w-4" />
            All six pairs matched in {moves} attempts — nicely observed.
          </p>
        ) : (
          <p className="text-[0.83rem] text-ink-muted">
            Matched: {matched.length / 2} of {MEMORY_GLYPHS.length} · Attempts: {moves}
          </p>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 2. Dot Joining — Drag to connect matching vertical dot pairs               */
/* -------------------------------------------------------------------------- */

interface DotPair {
  id: number;
  x: number;
  topY: number;
  bottomY: number;
}

const DOT_PAIRS: DotPair[] = [
  { id: 1, x: 74, topY: 48, bottomY: 202 },
  { id: 2, x: 160, topY: 48, bottomY: 202 },
  { id: 3, x: 246, topY: 48, bottomY: 202 },
];

export function DotJoiningPreview() {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [connectedPairs, setConnectedPairs] = useState<number[]>([]);
  const [dragging, setDragging] = useState<{
    pairId: number;
    fromEnd: 'top' | 'bottom';
    startX: number;
    startY: number;
    curX: number;
    curY: number;
  } | null>(null);
  const [wrongPair, setWrongPair] = useState<number | null>(null);
  const [status, setStatus] = useState<'info' | 'warn' | 'done'>('info');
  const [message, setMessage] = useState<string>('Drag from one dot to its matching dot to build the path.');
  const wrongTimerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (wrongTimerRef.current !== null) window.clearTimeout(wrongTimerRef.current);
    },
    []
  );

  const complete = connectedPairs.length === DOT_PAIRS.length;

  const toSvgCoords = (clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 0, y: 0 };
    const rect = svg.getBoundingClientRect();
    return {
      x: ((clientX - rect.left) / rect.width) * 320,
      y: ((clientY - rect.top) / rect.height) * 250,
    };
  };

  const completePair = (pairId: number) => {
    setConnectedPairs((prev) => {
      if (prev.includes(pairId)) return prev;
      const next = [...prev, pairId];
      if (next.length === DOT_PAIRS.length) {
        setStatus('done');
        setMessage('All 3 dot pairs connected — steady hand-eye tracking!');
      } else {
        setStatus('info');
        setMessage(`Great! ${next.length} of ${DOT_PAIRS.length} paths joined — drag the next pair.`);
      }
      return next;
    });
    setWrongPair(null);
  };

  const handleStartDrag = (
    e: React.PointerEvent<SVGGElement>,
    pair: DotPair,
    fromEnd: 'top' | 'bottom'
  ) => {
    if (complete || connectedPairs.includes(pair.id)) return;
    e.preventDefault();
    e.currentTarget.setPointerCapture?.(e.pointerId);
    const startY = fromEnd === 'bottom' ? pair.bottomY : pair.topY;
    setDragging({
      pairId: pair.id,
      fromEnd,
      startX: pair.x,
      startY,
      curX: pair.x,
      curY: startY,
    });
    setWrongPair(null);
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging) return;
    const pt = toSvgCoords(e.clientX, e.clientY);
    const clampedX = Math.max(20, Math.min(300, pt.x));
    const clampedY = Math.max(20, Math.min(230, pt.y));

    const activePair = DOT_PAIRS.find((p) => p.id === dragging.pairId);
    if (activePair) {
      const targetY = dragging.fromEnd === 'bottom' ? activePair.topY : activePair.bottomY;
      const distToTarget = Math.hypot(clampedX - activePair.x, clampedY - targetY);
      if (distToTarget <= 24) {
        setDragging(null);
        completePair(activePair.id);
        return;
      }
    }

    setDragging((prev) => (prev ? { ...prev, curX: clampedX, curY: clampedY } : null));
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    const activePair = DOT_PAIRS.find((p) => p.id === dragging.pairId);
    if (activePair) {
      const targetY = dragging.fromEnd === 'bottom' ? activePair.topY : activePair.bottomY;
      const distToTarget = Math.hypot(dragging.curX - activePair.x, dragging.curY - targetY);
      if (distToTarget <= 28) {
        setDragging(null);
        completePair(activePair.id);
        return;
      }

      // Check if user dropped onto a different column's dot
      const hitWrong = DOT_PAIRS.find(
        (p) =>
          p.id !== activePair.id &&
          (Math.hypot(dragging.curX - p.x, dragging.curY - p.topY) <= 24 ||
            Math.hypot(dragging.curX - p.x, dragging.curY - p.bottomY) <= 24)
      );
      if (hitWrong) {
        setWrongPair(hitWrong.id);
        setStatus('warn');
        setMessage('Oops — drag straight between the two dots in the same column.');
        if (wrongTimerRef.current !== null) window.clearTimeout(wrongTimerRef.current);
        wrongTimerRef.current = window.setTimeout(() => setWrongPair(null), 650);
      }
    }
    setDragging(null);
  };

  const reset = () => {
    if (wrongTimerRef.current !== null) {
      window.clearTimeout(wrongTimerRef.current);
      wrongTimerRef.current = null;
    }
    setConnectedPairs([]);
    setDragging(null);
    setWrongPair(null);
    setStatus('info');
    setMessage('Drag from one dot to its matching dot to build the path.');
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-3">
        <p
          className={`text-[0.9rem] font-medium ${
            status === 'done'
              ? 'text-[#2C6C4D]'
              : status === 'warn'
                ? 'text-[#9F4300]'
                : 'text-ink-secondary'
          }`}
        >
          {message}
        </p>
        <button
          type="button"
          onClick={reset}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-warm bg-white px-3 py-1.5 text-[0.82rem] font-medium text-purple hover:bg-purple-soft transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restart
        </button>
      </div>

      <div className="mx-auto w-full max-w-md rounded-2xl border border-border-warm bg-white p-3 dot-paper">
        <svg
          ref={svgRef}
          viewBox="0 0 320 250"
          className="w-full h-auto touch-none select-none"
          role="img"
          aria-label="Dot joining drag puzzle canvas"
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          {DOT_PAIRS.map((pair) => {
            const isConnected = connectedPairs.includes(pair.id);
            const isDraggingThis = dragging?.pairId === pair.id;
            const isWrong = wrongPair === pair.id;

            return (
              <g key={pair.id}>
                {/* Subtle guide rail */}
                <line
                  x1={pair.x}
                  y1={pair.topY}
                  x2={pair.x}
                  y2={pair.bottomY}
                  stroke="#E8DFF2"
                  strokeWidth="18"
                  strokeLinecap="round"
                />
                <line
                  x1={pair.x}
                  y1={pair.topY}
                  x2={pair.x}
                  y2={pair.bottomY}
                  stroke="#D8C8EC"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                />

                {/* Connected road track */}
                {isConnected && (
                  <g>
                    <line
                      x1={pair.x}
                      y1={pair.topY}
                      x2={pair.x}
                      y2={pair.bottomY}
                      stroke="#E9D8A6"
                      strokeWidth="26"
                      strokeLinecap="round"
                    />
                    <line
                      x1={pair.x}
                      y1={pair.topY}
                      x2={pair.x}
                      y2={pair.bottomY}
                      stroke="#4B2274"
                      strokeWidth="20"
                      strokeLinecap="round"
                    />
                    <line
                      x1={pair.x}
                      y1={pair.topY + 6}
                      x2={pair.x}
                      y2={pair.bottomY - 6}
                      stroke="#F7BE0D"
                      strokeWidth="2.4"
                      strokeDasharray="7 7"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                {/* Active drag road track */}
                {isDraggingThis && dragging && (
                  <g>
                    <line
                      x1={dragging.startX}
                      y1={dragging.startY}
                      x2={dragging.curX}
                      y2={dragging.curY}
                      stroke="#E9D8A6"
                      strokeWidth="24"
                      strokeLinecap="round"
                    />
                    <line
                      x1={dragging.startX}
                      y1={dragging.startY}
                      x2={dragging.curX}
                      y2={dragging.curY}
                      stroke="#582788"
                      strokeWidth="18"
                      strokeLinecap="round"
                    />
                    <line
                      x1={dragging.startX}
                      y1={dragging.startY}
                      x2={dragging.curX}
                      y2={dragging.curY}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                      strokeLinecap="round"
                    />
                  </g>
                )}

                {/* Top button / dot */}
                <g
                  onPointerDown={(e) => handleStartDrag(e, pair, 'top')}
                  className={isConnected ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'}
                >
                  <circle cx={pair.x} cy={pair.topY} r="22" fill="transparent" />
                  <circle
                    cx={pair.x}
                    cy={pair.topY}
                    r="13"
                    fill={isWrong ? '#DF4B38' : isConnected ? '#F7BE0D' : '#8B5CF6'}
                    stroke={isWrong ? '#B91C1C' : isConnected ? '#C68B00' : '#582788'}
                    strokeWidth="2.8"
                  />
                  {isConnected ? (
                    <path
                      d={`M${pair.x - 4.5} ${pair.topY} l3 3 l6 -6`}
                      fill="none"
                      stroke="#2B0F47"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  ) : (
                    <circle cx={pair.x} cy={pair.topY} r="4.5" fill="#F7BE0D" opacity={isDraggingThis ? 1 : 0.75} />
                  )}
                </g>

                {/* Bottom button / dot */}
                <g
                  onPointerDown={(e) => handleStartDrag(e, pair, 'bottom')}
                  className={isConnected ? 'cursor-default' : 'cursor-grab active:cursor-grabbing'}
                >
                  <circle cx={pair.x} cy={pair.bottomY} r="22" fill="transparent" />
                  <circle
                    cx={pair.x}
                    cy={pair.bottomY}
                    r="13"
                    fill={isWrong ? '#DF4B38' : isConnected ? '#582788' : '#8B5CF6'}
                    stroke={isWrong ? '#B91C1C' : isConnected ? '#F7BE0D' : '#582788'}
                    strokeWidth="2.8"
                  />
                  <circle
                    cx={pair.x}
                    cy={pair.bottomY}
                    r="4.5"
                    fill={isConnected ? '#F7BE0D' : '#FFFFFF'}
                    opacity="0.9"
                  />
                </g>

                {/* Draggable handle puck following pointer */}
                {isDraggingThis && dragging && (
                  <g className="pointer-events-none">
                    <circle
                      cx={dragging.curX}
                      cy={dragging.curY}
                      r="14"
                      fill="#F7BE0D"
                      stroke="#2B0F47"
                      strokeWidth="2.6"
                    />
                    <circle cx={dragging.curX} cy={dragging.curY} r="5" fill="#2B0F47" />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <p className="text-center text-[0.83rem] text-ink-muted">
        Pairs joined: {connectedPairs.length} of {DOT_PAIRS.length}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 3. Pattern Recognition — 3 verified multi-round sequences                  */
/* -------------------------------------------------------------------------- */

type ShapeToken = { shape: 'circle' | 'triangle' | 'square'; color: string; name: string };

const PATTERN_PUZZLES: {
  prompt: string;
  explanation: string;
  hint: string;
  sequence: ShapeToken[];
  options: (ShapeToken & { correct: boolean })[];
}[] = [
  {
    prompt: 'Purple circles alternate with another shape. Which token completes the row?',
    explanation: 'Yes! Purple circle alternates with gold triangle, then green square.',
    hint: 'Look at every second shape: triangle, square, triangle…',
    sequence: [
      { shape: 'circle', color: '#582788', name: 'Purple circle' },
      { shape: 'triangle', color: '#E0A900', name: 'Gold triangle' },
      { shape: 'circle', color: '#582788', name: 'Purple circle' },
      { shape: 'square', color: '#3D8A65', name: 'Green square' },
      { shape: 'circle', color: '#582788', name: 'Purple circle' },
      { shape: 'triangle', color: '#E0A900', name: 'Gold triangle' },
      { shape: 'circle', color: '#582788', name: 'Purple circle' },
    ],
    options: [
      { shape: 'circle', color: '#582788', name: 'Purple circle', correct: false },
      { shape: 'triangle', color: '#E0A900', name: 'Gold triangle', correct: false },
      { shape: 'square', color: '#3D8A65', name: 'Green square', correct: true },
      { shape: 'square', color: '#7A49AE', name: 'Violet square', correct: false },
    ],
  },
  {
    prompt: 'Spot the repeating group size. Which shape fits the blank slot?',
    explanation: 'Right! Two purple squares are followed by one gold circle, repeating.',
    hint: 'Count how many purple squares appear between each gold circle.',
    sequence: [
      { shape: 'square', color: '#582788', name: 'Purple square' },
      { shape: 'square', color: '#582788', name: 'Purple square' },
      { shape: 'circle', color: '#E0A900', name: 'Gold circle' },
      { shape: 'square', color: '#582788', name: 'Purple square' },
      { shape: 'square', color: '#582788', name: 'Purple square' },
      { shape: 'circle', color: '#E0A900', name: 'Gold circle' },
      { shape: 'square', color: '#582788', name: 'Purple square' },
    ],
    options: [
      { shape: 'circle', color: '#E0A900', name: 'Gold circle', correct: false },
      { shape: 'square', color: '#582788', name: 'Purple square', correct: true },
      { shape: 'triangle', color: '#3D8A65', name: 'Green triangle', correct: false },
      { shape: 'square', color: '#E0A900', name: 'Gold square', correct: false },
    ],
  },
  {
    prompt: 'Follow the repeating trio from left to right. What comes next?',
    explanation: 'Exact match! Triangle → Circle → Square repeats cleanly.',
    hint: 'Read it aloud in groups of three: triangle, circle, square.',
    sequence: [
      { shape: 'triangle', color: '#582788', name: 'Purple triangle' },
      { shape: 'circle', color: '#E0A900', name: 'Gold circle' },
      { shape: 'square', color: '#3D8A65', name: 'Green square' },
      { shape: 'triangle', color: '#582788', name: 'Purple triangle' },
      { shape: 'circle', color: '#E0A900', name: 'Gold circle' },
      { shape: 'square', color: '#3D8A65', name: 'Green square' },
      { shape: 'triangle', color: '#582788', name: 'Purple triangle' },
    ],
    options: [
      { shape: 'circle', color: '#E0A900', name: 'Gold circle', correct: true },
      { shape: 'square', color: '#3D8A65', name: 'Green square', correct: false },
      { shape: 'triangle', color: '#582788', name: 'Purple triangle', correct: false },
      { shape: 'circle', color: '#582788', name: 'Purple circle', correct: false },
    ],
  },
];

function TokenSvg({ shape, color }: { shape: ShapeToken['shape']; color: string }) {
  return (
    <svg viewBox="0 0 36 36" className="h-8 w-8" aria-hidden="true">
      {shape === 'circle' && <circle cx="18" cy="18" r="10" fill={color} />}
      {shape === 'triangle' && <polygon points="18,7 29,27 7,27" fill={color} />}
      {shape === 'square' && <rect x="8" y="8" width="20" height="20" rx="4" fill={color} />}
    </svg>
  );
}

export function PatternPreview() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const puzzle = PATTERN_PUZZLES[puzzleIdx];
  const pickedOption = selected !== null ? puzzle.options[selected] : null;

  const go = (dir: -1 | 1) => {
    setPuzzleIdx((idx) => (idx + dir + PATTERN_PUZZLES.length) % PATTERN_PUZZLES.length);
    setSelected(null);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-center justify-between gap-3">
        <p className="text-[0.9rem] text-ink-secondary">{puzzle.prompt}</p>
        <div className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-border-warm bg-white p-1">
          <button
            type="button"
            onClick={() => go(-1)}
            className="p-1 rounded hover:bg-purple-soft text-purple"
            aria-label="Previous pattern puzzle"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-1.5 text-[0.78rem] font-semibold text-purple">
            {puzzleIdx + 1}/{PATTERN_PUZZLES.length}
          </span>
          <button
            type="button"
            onClick={() => go(1)}
            className="p-1 rounded hover:bg-purple-soft text-purple"
            aria-label="Next pattern puzzle"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-border-warm bg-white px-4 py-6 dot-paper">
        {puzzle.sequence.map((tok, i) => (
          <div
            key={`${puzzleIdx}-${i}`}
            className="flex h-12 w-12 items-center justify-center rounded-xl border border-border-subtle bg-cream"
            aria-label={tok.name}
          >
            <TokenSvg shape={tok.shape} color={tok.color} />
          </div>
        ))}
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 border-dashed font-display font-bold text-[1.1rem] ${
            pickedOption?.correct
              ? 'border-[#3D8A65] bg-[#EAF4EE]'
              : 'border-purple bg-purple-soft text-purple'
          }`}
          aria-label="Missing pattern slot"
        >
          {pickedOption?.correct ? (
            <TokenSvg shape={pickedOption.shape} color={pickedOption.color} />
          ) : (
            '?'
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-lg mx-auto w-full">
        {puzzle.options.map((opt, idx) => {
          const active = selected === idx;
          return (
            <button
              key={opt.name}
              type="button"
              onClick={() => setSelected(idx)}
              className={`flex flex-col items-center gap-2 rounded-xl border px-3 py-3.5 transition-all ${
                active && opt.correct
                  ? 'border-[#3D8A65] bg-[#EAF4EE]'
                  : active && !opt.correct
                    ? 'border-gold-hover bg-gold-soft'
                    : 'border-border-warm bg-white hover:border-purple'
              }`}
            >
              <TokenSvg shape={opt.shape} color={opt.color} />
              <span className="text-[0.78rem] font-medium text-ink-secondary">{opt.name}</span>
            </button>
          );
        })}
      </div>

      <div className="min-h-7 text-center text-[0.87rem]">
        {pickedOption === null && (
          <span className="text-ink-muted">Select an option above to check the rule.</span>
        )}
        {pickedOption?.correct && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4EE] px-3.5 py-1 font-medium text-[#2C6C4D]">
            <Check className="h-4 w-4" />
            {puzzle.explanation}
          </span>
        )}
        {pickedOption && !pickedOption.correct && (
          <span className="text-gold-ink font-medium">{puzzle.hint}</span>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 4. Number Puzzles — Live dynamic row & column sum verification             */
/* -------------------------------------------------------------------------- */

const NUMBER_GRIDS = [
  {
    target: 12,
    cells: [5, 3, 4, 2, null, 4, 5, 3, null] as (number | null)[],
    answers: { 4: 6, 8: 4 } as Record<number, number>,
    hint: 'Middle row has 2 + ? + 4 = 12, so ? = 6.',
  },
  {
    target: 10,
    cells: [4, 3, 3, 2, null, 3, 4, 2, null] as (number | null)[],
    answers: { 4: 5, 8: 4 } as Record<number, number>,
    hint: 'Middle column has 3 + ? + 2 = 10, so ? = 5.',
  },
  {
    target: 15,
    cells: [6, 4, 5, 3, null, 5, 6, 4, null] as (number | null)[],
    answers: { 4: 7, 8: 5 } as Record<number, number>,
    hint: 'Last row has 6 + 4 + ? = 15, so ? = 5.',
  },
];

export function NumberPuzzlePreview() {
  const [gridIdx, setGridIdx] = useState(0);
  const [inputs, setInputs] = useState<Record<number, string>>({});
  const [showHint, setShowHint] = useState(false);

  const grid = NUMBER_GRIDS[gridIdx];

  const getVal = (index: number): number => {
    const fixed = grid.cells[index];
    if (fixed !== null) return fixed;
    const parsed = parseInt(inputs[index] ?? '', 10);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const rowSums = [0, 1, 2].map(
    (r) => getVal(r * 3) + getVal(r * 3 + 1) + getVal(r * 3 + 2)
  );
  const colSums = [0, 1, 2].map(
    (c) => getVal(c) + getVal(c + 3) + getVal(c + 6)
  );

  const allFilled = Object.keys(grid.answers).every((k) => {
    const v = inputs[Number(k)];
    return v !== undefined && v.trim() !== '';
  });

  const allBalanced =
    allFilled &&
    rowSums.every((s) => s === grid.target) &&
    colSums.every((s) => s === grid.target);

  const switchGrid = (dir: -1 | 1) => {
    setGridIdx((idx) => (idx + dir + NUMBER_GRIDS.length) % NUMBER_GRIDS.length);
    setInputs({});
    setShowHint(false);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[0.9rem] text-ink-secondary">
          Fill the blank tiles so every row and column adds up to{' '}
          <strong className="text-purple">{grid.target}</strong>.
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHint((h) => !h)}
            className="inline-flex items-center gap-1 rounded-lg border border-gold-border bg-gold-soft px-2.5 py-1.5 text-[0.8rem] font-medium text-gold-ink"
          >
            <Lightbulb className="h-3.5 w-3.5" />
            Hint
          </button>
          <button
            type="button"
            onClick={() => {
              setInputs({});
              setShowHint(false);
            }}
            className="inline-flex items-center gap-1 rounded-lg border border-border-warm bg-white px-2.5 py-1.5 text-[0.8rem] font-medium text-purple hover:bg-purple-soft"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Clear
          </button>
          <div className="inline-flex items-center gap-0.5 rounded-lg border border-border-warm bg-white p-0.5">
            <button
              type="button"
              onClick={() => switchGrid(-1)}
              className="p-1 rounded hover:bg-purple-soft text-purple"
              aria-label="Previous number puzzle"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-1 text-[0.76rem] font-semibold text-purple">
              {gridIdx + 1}/{NUMBER_GRIDS.length}
            </span>
            <button
              type="button"
              onClick={() => switchGrid(1)}
              className="p-1 rounded hover:bg-purple-soft text-purple"
              aria-label="Next number puzzle"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid grid-cols-4 gap-2.5 max-w-xs w-full items-center">
        {[0, 1, 2].map((r) => (
          <Fragment key={`row-${r}`}>
            {[0, 1, 2].map((c) => {
              const idx = r * 3 + c;
              const fixed = grid.cells[idx];
              if (fixed !== null) {
                return (
                  <div
                    key={idx}
                    className="flex h-14 items-center justify-center rounded-xl border border-border-warm bg-white font-display text-lg font-semibold text-purple-deep"
                  >
                    {fixed}
                  </div>
                );
              }
              const raw = inputs[idx] ?? '';
              const correct = raw !== '' && Number(raw) === grid.answers[idx];
              return (
                <input
                  key={idx}
                  type="number"
                  inputMode="numeric"
                  min={0}
                  max={grid.target}
                  value={raw}
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === '' || (Number(v) >= 0 && Number(v) <= grid.target)) {
                      setInputs((prev) => ({ ...prev, [idx]: v }));
                    }
                  }}
                  aria-label={`Missing value row ${r + 1} column ${c + 1}`}
                  placeholder="?"
                  className={`h-14 w-full rounded-xl border-2 text-center font-display text-lg font-bold outline-none transition-colors [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${
                    raw === ''
                      ? 'border-purple bg-purple-soft text-purple-deep'
                      : correct
                        ? 'border-[#3D8A65] bg-[#EAF4EE] text-[#2C6C4D]'
                        : 'border-gold-hover bg-gold-soft text-gold-ink'
                  }`}
                />
              );
            })}
            <div
              key={`rsum-${r}`}
              className={`flex h-14 items-center justify-center text-[0.78rem] font-semibold ${
                rowSums[r] === grid.target ? 'text-[#2C6C4D]' : 'text-ink-muted'
              }`}
            >
              {rowSums[r] === grid.target ? `${grid.target} ✓` : `${rowSums[r]}/${grid.target}`}
            </div>
          </Fragment>
        ))}

        {colSums.map((sum, c) => (
          <div
            key={`csum-${c}`}
            className={`text-center text-[0.78rem] font-semibold ${
              sum === grid.target ? 'text-[#2C6C4D]' : 'text-ink-muted'
            }`}
          >
            {sum === grid.target ? `${grid.target} ✓` : `${sum}/${grid.target}`}
          </div>
        ))}
        <div />
      </div>

      <div className="min-h-7 text-center text-[0.86rem]">
        {allBalanced ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4EE] px-3.5 py-1 font-medium text-[#2C6C4D]">
            <Check className="h-4 w-4" />
            Balanced! Every row and column sums to {grid.target}.
          </span>
        ) : showHint ? (
          <span className="text-gold-ink font-medium">{grid.hint}</span>
        ) : (
          <span className="text-ink-muted">
            Watch the live row and column totals update as you type.
          </span>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 5. Logical Challenges — Fixed closure bug + drag-and-drop + live clues     */
/* -------------------------------------------------------------------------- */

const BLOCKS = [
  { id: 'purple', label: 'Purple', hex: '#582788' },
  { id: 'gold', label: 'Gold', hex: '#F7BE0D' },
  { id: 'sage', label: 'Green', hex: '#3D8A65' },
] as const;

type BlockId = (typeof BLOCKS)[number]['id'];

export function LogicPreview() {
  const [slots, setSlots] = useState<(BlockId | null)[]>([null, null, null]);
  const [activeSlot, setActiveSlot] = useState<number>(0);
  const [dragBlock, setDragBlock] = useState<BlockId | null>(null);

  const goldIdx = slots.indexOf('gold');
  const purpleIdx = slots.indexOf('purple');
  const sageIdx = slots.indexOf('sage');

  // Evaluate each clue independently & accurately once relevant blocks are placed
  const clue1Pass = goldIdx !== -1 && goldIdx !== 1;
  const clue1Fail = goldIdx === 1;
  const clue2Pass = purpleIdx !== -1 && sageIdx !== -1 && sageIdx > purpleIdx;
  const clue2Fail = purpleIdx !== -1 && sageIdx !== -1 && sageIdx < purpleIdx;
  const clue3Pass = purpleIdx === 1;
  const clue3Fail = purpleIdx !== -1 && purpleIdx !== 1;

  const isSolved = clue1Pass && clue2Pass && clue3Pass;

  const assignBlockToSlot = (blockId: BlockId, targetSlot: number) => {
    const next = slots.map((b) => (b === blockId ? null : b));
    next[targetSlot] = blockId;
    setSlots(next);
    const nextEmpty = next.findIndex((s) => s === null);
    setActiveSlot(nextEmpty === -1 ? targetSlot : nextEmpty);
  };

  const handleSlotClick = (idx: number) => {
    if (slots[idx] !== null && activeSlot === idx) {
      // Second tap on active filled slot clears it cleanly
      const next = [...slots];
      next[idx] = null;
      setSlots(next);
      return;
    }
    setActiveSlot(idx);
  };

  const reset = () => {
    setSlots([null, null, null]);
    setActiveSlot(0);
  };

  const clues = [
    { label: 'Gold is not in the middle.', pass: clue1Pass, fail: clue1Fail },
    { label: 'Green sits to the right of Purple.', pass: clue2Pass, fail: clue2Fail },
    { label: 'Purple sits directly between the other two.', pass: clue3Pass, fail: clue3Fail },
  ];

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start justify-between gap-3">
        <ul className="space-y-2 text-[0.88rem]">
          {clues.map((clue, i) => (
            <li key={i} className="flex items-center gap-2">
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[0.7rem] font-bold ${
                  clue.pass
                    ? 'bg-[#EAF4EE] text-[#2C6C4D]'
                    : clue.fail
                      ? 'bg-gold-soft text-gold-ink'
                      : 'bg-purple-soft text-purple'
                }`}
              >
                {clue.pass ? <Check className="h-3 w-3" /> : clue.fail ? <X className="h-3 w-3" /> : i + 1}
              </span>
              <span className={clue.pass ? 'text-[#2C6C4D] font-medium' : clue.fail ? 'text-gold-ink' : 'text-ink-secondary'}>
                {clue.label}
              </span>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={reset}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border-warm bg-white px-3 py-1.5 text-[0.82rem] font-medium text-purple hover:bg-purple-soft transition-colors"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Slots — supports both click-to-select & drop target */}
      <div className="grid grid-cols-3 gap-3 max-w-md mx-auto w-full">
        {slots.map((blockId, idx) => {
          const blk = BLOCKS.find((b) => b.id === blockId);
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleSlotClick(idx)}
              onDragOver={(e) => e.preventDefault()}
              onDrop={() => {
                if (dragBlock) {
                  assignBlockToSlot(dragBlock, idx);
                  setDragBlock(null);
                }
              }}
              className={`flex flex-col items-center justify-center gap-2 rounded-xl border-2 p-4 min-h-26.5 transition-all ${
                activeSlot === idx
                  ? 'border-purple bg-purple-tint shadow-sm'
                  : 'border-dashed border-[#D6C6E8] bg-white hover:border-purple'
              }`}
            >
              <span className="text-[0.72rem] font-semibold uppercase tracking-[0.06em] text-ink-muted">
                Slot {idx + 1}
              </span>
              {blk ? (
                <span className="flex flex-col items-center gap-1">
                  <span
                    className="h-9 w-9 rounded-lg shadow-sm"
                    style={{ backgroundColor: blk.hex }}
                  />
                  <span className="text-[0.82rem] font-semibold text-purple-deep">{blk.label}</span>
                </span>
              ) : (
                <span className="text-[0.8rem] text-[#8F80A2]">Drop or click</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Draggable / clickable token tray */}
      <div className="flex flex-wrap items-center justify-center gap-2.5">
        {BLOCKS.map((blk) => {
          const used = slots.includes(blk.id);
          return (
            <button
              key={blk.id}
              type="button"
              draggable
              onDragStart={() => setDragBlock(blk.id)}
              onDragEnd={() => setDragBlock(null)}
              onClick={() => assignBlockToSlot(blk.id, activeSlot)}
              className={`inline-flex cursor-grab active:cursor-grabbing items-center gap-2 rounded-lg border px-4 py-2 text-[0.86rem] font-medium transition-all ${
                used
                  ? 'border-border-warm bg-purple-soft text-purple'
                  : 'border-[#D6C6E8] bg-white text-purple-deep hover:border-purple shadow-xs'
              }`}
            >
              <span className="h-3.5 w-3.5 rounded" style={{ backgroundColor: blk.hex }} />
              {blk.label}
            </button>
          );
        })}
      </div>

      <div className="min-h-7 text-center text-[0.86rem]">
        {isSolved ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4EE] px-3.5 py-1 font-medium text-[#2C6C4D]">
            <Check className="h-4 w-4" />
            All three clues match: Gold · Purple · Green!
          </span>
        ) : (
          <span className="text-ink-muted">
            Drag any colored tile onto a slot, or click a slot then click a tile.
          </span>
        )}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* 6. Visual Intelligence — Multi-round with smooth live rotation compare     */
/* -------------------------------------------------------------------------- */

const VISUAL_ROUNDS = [
  {
    instruction: 'Find the tile that matches the Reference simply by rotating it 90° clockwise (not flipped like a mirror).',
    targetRotate: 90,
    candidates: [
      { id: 'a', label: 'Tile A', rotate: 0, flip: true, correct: false },
      { id: 'b', label: 'Tile B', rotate: 90, flip: false, correct: true },
      { id: 'c', label: 'Tile C', rotate: 180, flip: true, correct: false },
      { id: 'd', label: 'Tile D', rotate: 270, flip: true, correct: false },
    ],
  },
  {
    instruction: 'Round 2: Rotate the Reference 180° — which option is an exact rotation (not mirrored)?',
    targetRotate: 180,
    candidates: [
      { id: 'a', label: 'Tile A', rotate: 90, flip: true, correct: false },
      { id: 'b', label: 'Tile B', rotate: 180, flip: true, correct: false },
      { id: 'c', label: 'Tile C', rotate: 180, flip: false, correct: true },
      { id: 'd', label: 'Tile D', rotate: 0, flip: true, correct: false },
    ],
  },
];

function LShapeGlyph({
  rotate = 0,
  flip = false,
  fill = '#582788',
  animate = false,
}: {
  rotate?: number;
  flip?: boolean;
  fill?: string;
  animate?: boolean;
}) {
  return (
    <svg viewBox="0 0 60 60" className="h-14 w-14" aria-hidden="true">
      <g
        style={{
          transform: `rotate(${rotate}deg) scaleX(${flip ? -1 : 1})`,
          transformOrigin: '30px 30px',
          transition: animate ? 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)' : undefined,
        }}
      >
        <path d="M16 12 H28 V34 H46 V46 H16 Z" fill={fill} strokeLinejoin="round" />
        <circle cx="22" cy="19" r="3.4" fill="#F7BE0D" />
      </g>
    </svg>
  );
}

export function VisualPreview() {
  const [roundIdx, setRoundIdx] = useState(0);
  const [choice, setChoice] = useState<string | null>(null);
  const [previewRotated, setPreviewRotated] = useState(false);

  const round = VISUAL_ROUNDS[roundIdx];
  const picked = round.candidates.find((c) => c.id === choice);

  const switchRound = (dir: -1 | 1) => {
    setRoundIdx((i) => (i + dir + VISUAL_ROUNDS.length) % VISUAL_ROUNDS.length);
    setChoice(null);
    setPreviewRotated(false);
  };

  return (
    <div className="flex flex-col gap-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[0.9rem] text-ink-secondary">{round.instruction}</p>
        <div className="inline-flex shrink-0 items-center gap-0.5 rounded-lg border border-border-warm bg-white p-0.5">
          <button
            type="button"
            onClick={() => switchRound(-1)}
            className="p-1 rounded hover:bg-purple-soft text-purple"
            aria-label="Previous visual puzzle"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <span className="px-1 text-[0.76rem] font-semibold text-purple">
            {roundIdx + 1}/{VISUAL_ROUNDS.length}
          </span>
          <button
            type="button"
            onClick={() => switchRound(1)}
            className="p-1 rounded hover:bg-purple-soft text-purple"
            aria-label="Next visual puzzle"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
        <button
          type="button"
          onClick={() => setPreviewRotated((r) => !r)}
          className="flex flex-col items-center gap-2 rounded-2xl border border-purple-border bg-purple-soft px-7 py-4 hover:border-purple transition-colors"
          title="Click to rotate reference shape"
        >
          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.07em] text-purple">
            Reference ({previewRotated ? `${round.targetRotate}°` : '0°'})
          </span>
          <LShapeGlyph
            rotate={previewRotated ? round.targetRotate : 0}
            flip={false}
            fill="#582788"
            animate
          />
          <span className="text-[0.72rem] text-ink-muted">Tap to test rotation</span>
        </button>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {round.candidates.map((cand) => {
            const active = choice === cand.id;
            return (
              <button
                key={cand.id}
                type="button"
                onClick={() => {
                  setChoice(cand.id);
                  setPreviewRotated(cand.correct);
                }}
                className={`flex flex-col items-center gap-1.5 rounded-xl border p-3.5 transition-all ${
                  active && cand.correct
                    ? 'border-[#3D8A65] bg-[#EAF4EE]'
                    : active && !cand.correct
                      ? 'border-gold-hover bg-gold-soft'
                      : 'border-border-warm bg-white hover:border-purple'
                }`}
              >
                <LShapeGlyph rotate={cand.rotate} flip={cand.flip} fill="#6F3CA3" />
                <span className="text-[0.78rem] font-medium text-ink-secondary">{cand.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="min-h-7 text-center text-[0.86rem]">
        {!picked && (
          <span className="text-ink-muted">Follow the golden dot — or tap the Reference tile to check the rotation.</span>
        )}
        {picked?.correct && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF4EE] px-3.5 py-1 font-medium text-[#2C6C4D]">
            <Check className="h-4 w-4" />
            Exact match — {picked.label} rotates {round.targetRotate}° cleanly without flipping.
          </span>
        )}
        {picked && !picked.correct && (
          <span className="text-gold-ink font-medium">
            {picked.label} is a mirror image (flipped). Tap the Reference tile to see the true rotation.
          </span>
        )}
      </div>
    </div>
  );
}
