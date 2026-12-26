import { useState } from 'react';

export const DEFAULT_SHARPBRAIN_BENEFITS: string[] = [
  'Better concentration',
  'Improved memory',
  'Stronger logical thinking',
  'Enhanced creativity',
  'Independent problem-solving',
  'Improved confidence',
];

export interface SharpBrainStaircaseProps {
  totalSteps?: number;
  stepHeight?: number;
  climbingStepIndex?: number;
  benefits?: string[];
  staggerMs?: number;
}

/**
 * Dynamic, editable normal steady 10-step staircase for the "With SharpBrain IQ" card.
 * Edit `totalSteps`, `stepHeight`, `climbingStepIndex`, `benefits`, or `staggerMs`
 * — all geometry, trophy position, boy placement, and benefit badges adapt automatically.
 */
export function SharpBrainStaircase({
  totalSteps = 10,
  stepHeight = 45,
  climbingStepIndex = 4,
  benefits = DEFAULT_SHARPBRAIN_BENEFITS,
  staggerMs = 80,
}: SharpBrainStaircaseProps) {
  const [runId, setRunId] = useState(0);

  const safeSteps = Math.max(2, totalSteps);
  const baseY = 592;
  const leftX = 34;
  const topWidth = 135;
  const bottomMaxSpan = 306;
  const stepOffset = bottomMaxSpan / Math.max(1, safeSteps - 1);

  const blocks = Array.from({ length: safeSteps }, (_, idx) => {
    const y = baseY - (idx + 1) * stepHeight;
    const w = topWidth + (safeSteps - 1 - idx) * stepOffset;
    return { idx, y, w, h: stepHeight };
  });

  const bottomBlock = blocks[0];
  const topBlock = blocks[blocks.length - 1];
  const cupCx = leftX + topBlock.w / 2 + 4;
  const cupBaseY = topBlock.y - 4;
  const trophyDelayMs = safeSteps * staggerMs + 40;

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

  const clampedClimbIdx = Math.min(Math.max(0, climbingStepIndex), blocks.length - 1);
  const climbStep = blocks[clampedClimbIdx];
  const boyX = leftX + climbStep.w - 18;
  const boyY = climbStep.y;

  // Center benefits vertically along the right column
  const benefitRowGap = 64;
  const totalBenefitsH = Math.max(0, benefits.length - 1) * benefitRowGap + 48;
  const benefitsStartY = Math.max(72, Math.round((baseY - totalBenefitsH) / 2) + 40);

  return (
    <svg
      key={runId}
      viewBox="0 0 840 640"
      onClick={() => setRunId((n) => n + 1)}
      role="img"
      aria-label="Animated even 10-step staircase with a child climbing upward and 6 key cognitive benefits listed on the right"
      className="w-full h-auto cursor-pointer select-none"
    >
      <title>Tap to replay staircase animation</title>
      <defs>
        <linearGradient id="sb-even-front" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F1E7FA" />
          <stop offset="65%" stopColor="#E3D3F4" />
          <stop offset="100%" stopColor="#CDB4EB" />
        </linearGradient>
        <pattern
          id="sb-even-hatch"
          width="8"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(35)"
        >
          <rect width="8" height="8" fill="#A985D4" />
          <line x1="0" y1="0" x2="0" y2="8" stroke="#582788" strokeWidth="1.5" opacity="0.5" />
          <line x1="4" y1="0" x2="4" y2="8" stroke="#582788" strokeWidth="1" opacity="0.35" />
        </pattern>
        <radialGradient id="sb-even-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE875" stopOpacity="0.92" />
          <stop offset="55%" stopColor="#F7BE0D" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#F7BE0D" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sb-even-cup" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#FFE47A" />
          <stop offset="50%" stopColor="#F7BE0D" />
          <stop offset="100%" stopColor="#C48A00" />
        </linearGradient>
      </defs>

      {/* Dynamic ground shadow under staircase */}
      <ellipse
        cx={leftX + bottomBlock.w / 2 + 10}
        cy={baseY + 4}
        rx={bottomBlock.w / 2 + 14}
        ry="11"
        fill="#2B0F47"
        opacity="0.12"
      />

      {/* Normal Uniform Steps rising cleanly */}
      {blocks.map((b) => {
        const dx = 12;
        const dy = -9;
        return (
          <g
            key={b.idx}
            className="animate-stair-step"
            style={{ animationDelay: `${b.idx * staggerMs}ms` }}
          >
            <polygon
              points={`${leftX},${b.y} ${leftX + dx},${b.y + dy} ${leftX + b.w + dx},${b.y + dy} ${leftX + b.w},${b.y}`}
              fill="#FAF5FF"
              stroke="#4A2772"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <polygon
              points={`${leftX + b.w},${b.y} ${leftX + b.w + dx},${b.y + dy} ${leftX + b.w + dx},${b.y + b.h + dy} ${leftX + b.w},${b.y + b.h}`}
              fill="url(#sb-even-hatch)"
              stroke="#4A2772"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />
            <rect
              x={leftX}
              y={b.y}
              width={b.w}
              height={b.h}
              rx="2"
              fill="url(#sb-even-front)"
              stroke="#4A2772"
              strokeWidth="2.2"
            />
            <line
              x1={leftX + 10}
              y1={b.y + b.h - 5}
              x2={leftX + b.w - 14}
              y2={b.y + b.h - 5}
              stroke="#9D7CC9"
              strokeWidth="1"
              opacity="0.45"
            />
          </g>
        );
      })}

      {/* Trophy Glow + Rays + Floating Cup */}
      <g className="animate-stair-trophy" style={{ animationDelay: `${trophyDelayMs}ms` }}>
        <circle
          cx={cupCx}
          cy={cupBaseY - 40}
          r="64"
          fill="url(#sb-even-glow)"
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
              opacity="0.92"
            />
          ))}
        </g>

        <g className="animate-trophy-float">
          <g transform={`translate(${cupCx}, ${cupBaseY})`}>
            <rect x="-18" y="-10" width="36" height="9" rx="2" fill="#8C5E00" stroke="#4A3423" strokeWidth="2" />
            <rect x="-12" y="-16" width="24" height="7" rx="1.5" fill="#D99B00" stroke="#4A3423" strokeWidth="1.8" />
            <rect x="-5" y="-29" width="10" height="14" fill="url(#sb-even-cup)" stroke="#4A3423" strokeWidth="1.8" />
            <path d="M-21,-58 C-34,-58 -34,-36 -18,-35" fill="none" stroke="#D99B00" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M-21,-58 C-34,-58 -34,-36 -18,-35" fill="none" stroke="#4A3423" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M21,-58 C34,-58 34,-36 18,-35" fill="none" stroke="#D99B00" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M21,-58 C34,-58 34,-36 18,-35" fill="none" stroke="#4A3423" strokeWidth="1.8" strokeLinecap="round" />
            <path
              d="M-22,-64 L22,-64 L19,-39 C17,-29 8,-25 0,-25 C-8,-25 -17,-29 -19,-39 Z"
              fill="url(#sb-even-cup)"
              stroke="#4A3423"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M-14,-58 L-12,-38" stroke="#FFF9D6" strokeWidth="3" strokeLinecap="round" opacity="0.85" />
          </g>
        </g>
      </g>

      {/* Happy Boy Climbing Up Easily */}
      <g className="animate-stair-trophy" style={{ animationDelay: `${Math.max(200, clampedClimbIdx * staggerMs + 180)}ms` }}>
        <g transform={`translate(${boyX}, ${boyY})`}>
          <path d="M4,-32 L14,-32 L17,-5 L7,-5 Z" fill="#4B5563" stroke="#1F2937" strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="13" cy="-3" rx="10" ry="4.5" fill="#FFFFFF" stroke="#2D2D2D" strokeWidth="2" />
          <path d="M-12,-34 L2,-34 L-8,-40 L-19,-38 Z" fill="#374151" stroke="#1F2937" strokeWidth="2" strokeLinejoin="round" />
          <ellipse cx="-16" cy="-39" rx="10" ry="4.5" fill="#FFFFFF" stroke="#2D2D2D" strokeWidth="2" />
          <path
            d="M-14,-62 L14,-62 L19,-44 L12,-43 L12,-32 L-12,-32 L-12,-43 L-19,-44 Z"
            fill="#582788"
            stroke="#2B0F47"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M-14,-56 L-24,-67" fill="none" stroke="#2D2D2D" strokeWidth="3" strokeLinecap="round" />
          <circle cx="-25" cy="-68" r="3.5" fill="#F3C5A2" stroke="#2D2D2D" strokeWidth="1.5" />
          <path d="M14,-54 L23,-45" fill="none" stroke="#2D2D2D" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="-44" r="3.5" fill="#F3C5A2" stroke="#2D2D2D" strokeWidth="1.5" />
          <rect x="-4" y="-68" width="8" height="7" fill="#F3C5A2" />
          <circle cx="0" cy="-79" r="14" fill="#F3C5A2" stroke="#2D2D2D" strokeWidth="2" />
          <circle cx="-6" cy="-80" r="1.8" fill="#1F2937" />
          <path d="M-10,-75 Q-6,-70 -1,-74" fill="none" stroke="#2D2D2D" strokeWidth="1.7" strokeLinecap="round" />
          <path
            d="M-13,-83 C-16,-92 -8,-98 -2,-94 C2,-100 10,-97 12,-91 C18,-90 17,-80 12,-76 C10,-84 4,-86 -4,-85 C-8,-85 -11,-83 -13,-83 Z"
            fill="#1F2937"
            stroke="#111827"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* Dynamic Benefit Points along the right side */}
      <g>
        {benefits.map((label, idx) => {
          const py = benefitsStartY + idx * benefitRowGap;
          const px = 492;
          return (
            <g
              key={label}
              className="animate-stair-step"
              style={{ animationDelay: `${260 + idx * staggerMs}ms` }}
            >
              <rect
                x={px}
                y={py}
                width="318"
                height="48"
                rx="12"
                fill="#FAF7FD"
                stroke="#DFD2EE"
                strokeWidth="1.5"
              />
              <circle cx={px + 24} cy={py + 24} r="11" fill="#582788" />
              <path
                d={`M${px + 19} ${py + 24} L${px + 22.5} ${py + 27.5} L${px + 29.5} ${py + 20.5}`}
                fill="none"
                stroke="#F7BE0D"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <text
                x={px + 44}
                y={py + 29}
                fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                fontWeight="700"
                fontSize="16"
                fill="#2B0F47"
              >
                {label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}
