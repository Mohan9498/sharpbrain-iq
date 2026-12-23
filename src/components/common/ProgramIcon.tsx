import {
  Compass,
  Eye,
  GitBranch,
  Grid2x2,
  Layers,
  Puzzle,
  Sparkles,
  Target,
} from 'lucide-react';
import type { ProgramAccent, ProgramIconName } from '../../types/cms';

export const ACCENT_STYLES: Record<
  ProgramAccent,
  { bg: string; text: string; border: string; softBg: string }
> = {
  navy: {
    bg: 'bg-purple',
    text: 'text-purple',
    border: 'border-[#DFD2EE]',
    softBg: 'bg-purple-soft',
  },
  slate: {
    bg: 'bg-[#6F3CA3]',
    text: 'text-purple',
    border: 'border-purple-border',
    softBg: 'bg-[#F5F0FA]',
  },
  lavender: {
    bg: 'bg-[#7A49AE]',
    text: 'text-[#4F217D]',
    border: 'border-[#DDD0EB]',
    softBg: 'bg-[#F0E8F8]',
  },
  coral: {
    bg: 'bg-gold',
    text: 'text-[#8A6500]',
    border: 'border-gold-border',
    softBg: 'bg-[#FFF8DD]',
  },
  sage: {
    bg: 'bg-[#3D8A65]',
    text: 'text-[#2C6C4D]',
    border: 'border-[#CBE3D6]',
    softBg: 'bg-[#EAF4EE]',
  },
};

const ICON_MAP = {
  compass: Compass,
  layers: Layers,
  gitBranch: GitBranch,
  target: Target,
  grid: Grid2x2,
  sparkles: Sparkles,
  puzzle: Puzzle,
  eye: Eye,
};

interface ProgramIconProps {
  name: ProgramIconName;
  accent: ProgramAccent;
  size?: 'sm' | 'md' | 'lg';
}

export function ProgramIcon({ name, accent, size = 'md' }: ProgramIconProps) {
  const Icon = ICON_MAP[name] ?? Compass;
  const styles = ACCENT_STYLES[accent] ?? ACCENT_STYLES.navy;

  const wrapperClass =
    size === 'sm'
      ? 'h-9 w-9 rounded-lg'
      : size === 'lg'
        ? 'h-12 w-12 rounded-xl'
        : 'h-10 w-10 rounded-xl';

  const iconClass =
    size === 'sm' ? 'h-4 w-4' : size === 'lg' ? 'h-6 w-6' : 'h-5 w-5';

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border ${styles.border} ${styles.softBg} ${styles.text} ${wrapperClass}`}
      aria-hidden="true"
    >
      <Icon className={iconClass} strokeWidth={1.8} />
    </span>
  );
}
