import React from 'react';
import { Languages, Palette, Sparkles, UtensilsCrossed, Cpu, Zap, Scissors } from 'lucide-react';
import type { ProgramCategoryId } from '../data/programs';

interface DomainVisualProps {
  categoryId: ProgramCategoryId;
  label: string;
  compact?: boolean;
}

const VISUAL_MAP: Record<
  ProgramCategoryId,
  {
    bg: string;
    accent: string;
    iconColor: string;
    motif: string;
    Icon: React.ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;
  }
> = {
  'hotellerie-restauration': {
    bg: 'bg-[#0B1F3A]',
    accent: 'border-[#D9B44A]/30',
    iconColor: 'text-[#D9B44A]',
    motif: '01',
    Icon: UtensilsCrossed,
  },
  'informatique-maintenance': {
    bg: 'bg-[#102A4C]',
    accent: 'border-[#60A5FA]/30',
    iconColor: 'text-[#93C5FD]',
    motif: '02',
    Icon: Cpu,
  },
  'electricite-technique': {
    bg: 'bg-[#0D213D]',
    accent: 'border-[#D9B44A]/30',
    iconColor: 'text-[#D9B44A]',
    motif: '03',
    Icon: Zap,
  },
  'mode-stylisme': {
    bg: 'bg-[#14253D]',
    accent: 'border-[#D9B44A]/30',
    iconColor: 'text-[#E2C269]',
    motif: '04',
    Icon: Scissors,
  },
  'beaute-esthetique': {
    bg: 'bg-[#172C4A]',
    accent: 'border-white/20',
    iconColor: 'text-[#E2C269]',
    motif: '05',
    Icon: Sparkles,
  },
  graphisme: {
    bg: 'bg-[#0F294E]',
    accent: 'border-[#60A5FA]/30',
    iconColor: 'text-[#93C5FD]',
    motif: '06',
    Icon: Palette,
  },
  langues: {
    bg: 'bg-[#0B1F3A]',
    accent: 'border-[#D9B44A]/30',
    iconColor: 'text-[#D9B44A]',
    motif: '07',
    Icon: Languages,
  },
};

export function DomainVisual({ categoryId, label, compact = false }: DomainVisualProps) {
  const { bg, accent, iconColor, motif, Icon } = VISUAL_MAP[categoryId];

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden ${bg} ${
        compact ? 'p-5' : 'p-6'
      } text-white`}
      aria-hidden="true"
    >
      <div
        className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full border ${accent}`}
      />
      <div
        className={`pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full border ${accent}`}
      />
      <div className="relative flex items-center justify-between">
        <span className="text-xs font-medium tracking-wider text-white/65 tabular-nums">
          Domaine {motif}
        </span>
        <Icon className={`h-5 w-5 ${iconColor}`} aria-hidden={true} />
      </div>
      <div className="relative pt-6">
        <div className="mb-2.5 h-px w-10 bg-[#D9B44A]" />
        <p className={`font-display font-medium leading-snug text-white ${compact ? 'text-lg' : 'text-xl'}`}>
          {label}
        </p>
      </div>
    </div>
  );
}
