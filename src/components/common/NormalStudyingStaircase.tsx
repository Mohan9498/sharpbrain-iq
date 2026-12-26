import { useState } from 'react';

export interface StairStepConfig {
  w: number;
  h: number;
  label?: string;
}

export const DEFAULT_NORMAL_STEPS: StairStepConfig[] = [
  { w: 540, h: 88, label: 'STEP 1' },
  { w: 492, h: 24, label: 'STEP 2' },
  { w: 462, h: 24, label: 'STEP 3' },
  { w: 416, h: 80, label: 'STEP 4' },
  { w: 386, h: 24, label: 'STEP 5' },
  { w: 356, h: 24, label: 'STEP 6' },
  { w: 312, h: 80, label: 'STEP 7' },
  { w: 282, h: 24, label: 'STEP 8' },
  { w: 252, h: 24, label: 'STEP 9' },
  { w: 210, h: 80, label: 'STEP 10' },
];

export interface NormalStudyingStaircaseProps {
  steps?: StairStepConfig[];
  showLabels?: boolean;
  staggerMs?: number;
  boyX?: number;
}

/**
 * Dynamic, editable hand-drawn stacked staircase for the "Normal Studying Children" card.
 * Edit `steps` (width, height, optional label), `showLabels`, or `staggerMs`—all block
 * positions, trophy placement, and animation timings recalculate automatically.
 */
export function NormalStudyingStaircase({
  steps = DEFAULT_NORMAL_STEPS,
  showLabels = false,
  staggerMs = 90,
  boyX = 606,
}: NormalStudyingStaircaseProps) {
  const [runId, setRunId] = useState(0);

  const leftX = 40;
  const baseY = 592;
  let curY = baseY;

  const blocks = steps.map((s, idx) => {
    const y = curY - s.h;
    curY = y;
    return { ...s, y, idx };
  });

  const bottomBlock = blocks[0] ?? { w: 540 };
  const topBlock = blocks[blocks.length - 1] ?? { y: 200, w: 210 };
  const cupCx = leftX + topBlock.w / 2 + 4;
  const cupBaseY = topBlock.y - 4;
  const trophyDelayMs = blocks.length * staggerMs;

  const rays = Array.from({ length: 12 }, (_, i) => {
    const angle = (i * 30 * Math.PI) / 180;
    const r1 = 36;
    const r2 = i % 2 === 0 ? 58 : 48;
    return {
      x1: cupCx + Math.cos(angle) * r1,
      y1: cupBaseY - 40 + Math.sin(angle) * r1,
      x2: cupCx + Math.cos(angle) * r2,
      y2: cupBaseY - 40 + Math.sin(angle) * r2,
    };
  });

  return (
    <svg
      key={runId}
      viewBox="0 0 840 640"
      onClick={() => setRunId((n) => n + 1)}
      role="img"
      aria-label="Animated stacked stone staircase with a child at the bottom right looking up toward a glowing gold trophy at the top left"
      className="w-full h-auto cursor-pointer select-none"
    >
      <title>Tap to replay staircase animation</title>
      <defs>
        <linearGradient id="sb-stone-front" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#EAD2B0" />
          <stop offset="65%" stopColor="#DFC198" />
          <stop offset="100%" stopColor="#CEAB7E" />
        </linearGradient>
        <pattern
          id="sb-hatch"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <rect width="8" height="8" fill="#BA976B" />
          <line x1="0" y1="0" x2="0" y2="8" stroke="#6E4F32" strokeWidth="1.6" opacity="0.55" />
          <line x1="4" y1="0" x2="4" y2="8" stroke="#6E4F32" strokeWidth="1.1" opacity="0.4" />
        </pattern>
        <radialGradient id="sb-trophy-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE875" stopOpacity="0.9" />
          <stop offset="55%" stopColor="#F7BE0D" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#F7BE0D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sb-gold-cup" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE47A" />
          <stop offset="50%" stopColor="#F7BE0D" />
          <stop offset="100%" stopColor="#C48A00" />
        </linearGradient>
      </defs>

      {/* Dynamic ground shadows */}
      <ellipse
        cx={leftX + bottomBlock.w / 2 + 10}
        cy={baseY + 4}
        rx={bottomBlock.w / 2 + 15}
        ry="11"
        fill="#3E2716"
        opacity="0.14"
      />
      <ellipse cx={boyX} cy={baseY + 4} rx="34" ry="7" fill="#3E2716" opacity="0.16" />

      {/* Stacked steps rising in sequence */}
      {blocks.map((b) => {
        const dx = 14;
        const dy = -10;
        const fontSize = b.h >= 50 ? 22 : 14;
        const textY = b.y + b.h / 2 + fontSize * 0.35;

        return (
          <g
            key={b.idx}
            className="animate-stair-step"
            style={{ animationDelay: `${b.idx * staggerMs}ms` }}
          >
            <polygon
              points={`${leftX},${b.y} ${leftX + dx},${b.y + dy} ${leftX + b.w + dx},${b.y + dy} ${leftX + b.w},${b.y}`}
              fill="#F5E5CB"
              stroke="#4A3423"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <polygon
              points={`${leftX + b.w},${b.y} ${leftX + b.w + dx},${b.y + dy} ${leftX + b.w + dx},${b.y + b.h + dy} ${leftX + b.w},${b.y + b.h}`}
              fill="url(#sb-hatch)"
              stroke="#4A3423"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <rect
              x={leftX}
              y={b.y}
              width={b.w}
              height={b.h}
              rx="2"
              fill="url(#sb-stone-front)"
              stroke="#4A3423"
              strokeWidth="2.4"
            />
            <line
              x1={leftX + 12}
              y1={b.y + b.h - 5}
              x2={leftX + b.w - 18}
              y2={b.y + b.h - 5}
              stroke="#B89B74"
              strokeWidth="1"
              opacity="0.55"
            />
            {showLabels && b.label && (
              <text
                x={leftX + b.w / 2}
                y={textY}
                textAnchor="middle"
                fontFamily="Arial, Helvetica, sans-serif"
                fontWeight="800"
                fontSize={fontSize}
                letterSpacing="1.2"
                fill="#3E2716"
              >
                {b.label}
              </text>
            )}
          </g>
        );
      })}

      {/* Trophy Glow + Rays + Floating Cup */}
      <g className="animate-stair-trophy" style={{ animationDelay: `${trophyDelayMs}ms` }}>
        <circle
          cx={cupCx}
          cy={cupBaseY - 40}
          r="64"
          fill="url(#sb-trophy-glow)"
          className="animate-stair-rays"
        />
        <g className="animate-stair-rays" style={{ transformOrigin: `${cupCx}px ${cupBaseY - 40}px` }}>
          {rays.map((r, i) => (
            <line
              key={i}
              x1={r.x1}
              y1={r.y1}
              x2={r.x2}
              y2={r.y2}
              stroke="#F7BE0D"
              strokeWidth="2.6"
              strokeLinecap="round"
              opacity="0.9"
            />
          ))}
        </g>

        <g className="animate-trophy-float">
          <g transform={`translate(${cupCx}, ${cupBaseY})`}>
            <rect x="-18" y="-10" width="36" height="9" rx="2" fill="#8C5E00" stroke="#4A3423" strokeWidth="2" />
            <rect x="-12" y="-16" width="24" height="7" rx="1.5" fill="#D99B00" stroke="#4A3423" strokeWidth="1.8" />
            <rect x="-5" y="-29" width="10" height="14" fill="url(#sb-gold-cup)" stroke="#4A3423" strokeWidth="1.8" />
            <path d="M-21,-58 C-34,-58 -34,-36 -18,-35" fill="none" stroke="#D99B00" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M-21,-58 C-34,-58 -34,-36 -18,-35" fill="none" stroke="#4A3423" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M21,-58 C34,-58 34,-36 18,-35" fill="none" stroke="#D99B00" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M21,-58 C34,-58 34,-36 18,-35" fill="none" stroke="#4A3423" strokeWidth="1.8" strokeLinecap="round" />
            <path
              d="M-22,-64 L22,-64 L19,-39 C17,-29 8,-25 0,-25 C-8,-25 -17,-29 -19,-39 Z"
              fill="url(#sb-gold-cup)"
              stroke="#4A3423"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M-14,-58 L-12,-38" stroke="#FFF9D6" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          </g>
        </g>
      </g>

      {/* Static 5-year-old boy hanging by both hands from the top edge of Step 1 */}
      <g transform={`translate(${boyX}, ${baseY}) scale(0.86)`}>
        {/* Arms stretched straight up gripping the top ledge of Step 1 (world y ≈ 504) */}
        <path d="M-12,-70 L-26,-102" fill="none" stroke="#2D2D2D" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="-26" cy="-103" r="3.6" fill="#F3C5A2" stroke="#2D2D2D" strokeWidth="1.6" />
        <path d="M10,-70 L-12,-101" fill="none" stroke="#2D2D2D" strokeWidth="3.2" strokeLinecap="round" />
        <circle cx="-12" cy="-102" r="3.6" fill="#F3C5A2" stroke="#2D2D2D" strokeWidth="1.6" />

        {/* Sneakers dangling off the ground (above baseY) */}
        <ellipse cx="-8" cy="-16" rx="9" ry="4.2" transform="rotate(14 -8 -16)" fill="#FFFFFF" stroke="#2D2D2D" strokeWidth="2" />
        <ellipse cx="9" cy="-19" rx="9" ry="4.2" transform="rotate(20 9 -19)" fill="#FFFFFF" stroke="#2D2D2D" strokeWidth="2" />

        {/* Dark Grey Jeans (dangling legs) */}
        <path
          d="M-12,-46 L11,-46 L13,-21 L3,-20 L0,-34 L-4,-18 L-14,-19 Z"
          fill="#4B5563"
          stroke="#1F2937"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* White T-Shirt */}
        <path
          d="M-14,-73 L13,-73 L16,-56 L11,-55 L11,-45 L-11,-45 L-11,-55 L-16,-56 Z"
          fill="#FFFFFF"
          stroke="#2D2D2D"
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Head looking up toward Step 1 / Trophy */}
        <rect x="-4" y="-79" width="8" height="7" fill="#F3C5A2" />
        <circle cx="-1" cy="-90" r="13.5" fill="#F3C5A2" stroke="#2D2D2D" strokeWidth="2" />
        <circle cx="-6.5" cy="-91" r="1.8" fill="#1F2937" />
        <path d="M-9,-84 Q-6,-86 -3,-84" fill="none" stroke="#2D2D2D" strokeWidth="1.5" strokeLinecap="round" />

        {/* Spiky Black Hair */}
        <path
          d="M-14,-94 C-17,-103 -9,-109 -3,-105 C1,-111 9,-108 11,-102 C17,-101 16,-91 11,-87 C9,-95 3,-97 -5,-96 C-9,-96 -12,-94 -14,-94 Z"
          fill="#1F2937"
          stroke="#111827"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  );
}
