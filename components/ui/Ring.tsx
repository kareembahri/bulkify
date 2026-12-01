'use client';
import { motion } from 'framer-motion';
import { RollingNumber } from './RollingNumber';

type Props = {
  value: number;
  goal: number;
  color: string;          // any CSS colour, e.g. from scoreColor()
  size?: number;
  stroke?: number;
  label: string;
  unit?: string;
  sub?: React.ReactNode;
  format?: (n: number) => string;
};

/** Progress ring (flat, no glow). Its colour comes from the target rules (red → green). */
export function Ring({ value, goal, color, size = 168, stroke = 14, label, unit, sub, format }: Props) {
  const r = (size - stroke) / 2;
  const pct = goal > 0 ? value / goal : 0;
  const shown = Math.min(pct, 1);
  const spring = { type: 'spring' as const, stiffness: 60, damping: 18, delay: 0.1 };
  return (
    <div className="relative grid place-items-center" style={{ width: size, height: size }} role="img"
      aria-label={`${label}: ${Math.round(value)} / ${Math.round(goal)}${unit ? ' ' + unit : ''}`}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="relative -rotate-90 rtl:scale-x-[-1]">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="rgb(var(--line) / 0.08)" strokeWidth={stroke} />
        <motion.circle
          cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} strokeLinecap="round"
          style={{ stroke: color, transition: 'stroke .7s ease' }}
          initial={{ pathLength: 0 }} animate={{ pathLength: Math.max(shown, 0.0001) }} transition={spring}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="label mb-0.5">{label}</div>
          <RollingNumber value={value} format={format} className="block font-display text-[clamp(1.5rem,7vw,2.1rem)] font-semibold leading-none" />
          {sub && <div className="mt-1 text-xs text-muted">{sub}</div>}
        </div>
      </div>
    </div>
  );
}
