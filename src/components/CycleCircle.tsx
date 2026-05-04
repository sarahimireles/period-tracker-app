'use client';

import { COLORS } from '@/constants/colors';
import type { Phase } from '@/types';

interface CycleCircleProps {
  day:        number;
  totalDays:  number;
  phase:      Phase;
}

const PHASE_SVG: Record<string, React.ReactNode> = {
  period: (
    <svg width="60" height="50" viewBox="0 0 60 50" aria-hidden="true">
      <ellipse cx="30" cy="38" rx="18" ry="10" fill="#f9c5d5" opacity="0.6" />
      <circle  cx="30" cy="22" r="12"          fill="#F296BD" opacity="0.7" />
      <text x="30" y="27" textAnchor="middle" fontSize="14">😌</text>
    </svg>
  ),
  follicular: (
    <svg width="60" height="50" viewBox="0 0 60 50" aria-hidden="true">
      <ellipse cx="30" cy="38" rx="18" ry="10" fill="#fdefc4" opacity="0.6" />
      <circle  cx="30" cy="22" r="12"          fill="#FCCA59" opacity="0.7" />
      <text x="30" y="27" textAnchor="middle" fontSize="14">🌱</text>
    </svg>
  ),
  ovulation: (
    <svg width="60" height="50" viewBox="0 0 60 50" aria-hidden="true">
      <ellipse cx="30" cy="38" rx="20" ry="12" fill="#b8e0ca" opacity="0.5" />
      <ellipse cx="30" cy="28" rx="14" ry="10" fill="#267F53" opacity="0.25" />
      <text x="30" y="32" textAnchor="middle" fontSize="16">💙</text>
    </svg>
  ),
  luteal: (
    <svg width="60" height="50" viewBox="0 0 60 50" aria-hidden="true">
      <ellipse cx="30" cy="38" rx="18" ry="10" fill="#c8d8f8" opacity="0.5" />
      <circle  cx="30" cy="22" r="12"          fill="#99B7F5" opacity="0.5" />
      <text x="30" y="27" textAnchor="middle" fontSize="14">😑</text>
    </svg>
  ),
};

export function CycleCircle({ day, totalDays, phase }: CycleCircleProps) {
  const r           = 90;
  const cx = 110, cy = 110;
  const circumference = 2 * Math.PI * r;
  const progress    = day / totalDays;
  const strokeDash  = progress * circumference;

  const fertileStart  = 11 / totalDays;
  const fertileEnd    = 17 / totalDays;
  const fertileOffset = circumference * (1 - fertileEnd + 0.25);
  const fertileLen    = (fertileEnd - fertileStart) * circumference;
  const mainOffset    = circumference * 0.25;

  return (
    <figure
      aria-label={`Cycle progress: Day ${day} of ${totalDays}, ${phase.name}`}
      className="m-0 p-0"
    >
      <svg width="220" height="220" viewBox="0 0 220 220" role="img">
        <title>Cycle Day {day} of {totalDays} — {phase.name}</title>

        {/* Background blob */}
        <ellipse cx="110" cy="130" rx="65" ry="50" fill={phase.blob} opacity="0.5" />

        {/* Track */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#e8e8e8" strokeWidth="8" />

        {/* Fertile window arc */}
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={COLORS.pink}
          strokeWidth="8"
          strokeDasharray={`${fertileLen} ${circumference - fertileLen}`}
          strokeDashoffset={fertileOffset}
          strokeLinecap="round"
          opacity="0.5"
        />

        {/* Progress arc */}
        <circle
          cx={cx} cy={cy} r={r}
          fill="none"
          stroke={phase.accent}
          strokeWidth="8"
          strokeDasharray={`${strokeDash} ${circumference - strokeDash}`}
          strokeDashoffset={mainOffset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dasharray 0.6s ease' }}
        />

        {/* Center text */}
        <text x={cx} y={cy - 12} textAnchor="middle" fontSize="38" fontWeight="700"
          fontFamily="var(--font-dm-sans)" fill={COLORS.dark}>
          Day {day}
        </text>
        <text x={cx} y={cy + 12} textAnchor="middle" fontSize="13"
          fontFamily="var(--font-dm-sans)" fill="#767676">
          {phase.name}
        </text>

        {/* Phase illustration */}
        <foreignObject x="75" y="125" width="70" height="55">
          <div>
            {PHASE_SVG[phase.key]}
          </div>
        </foreignObject>
      </svg>
    </figure>
  );
}
