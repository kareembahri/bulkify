'use client';
import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useFmt } from '@/lib/format';
import type { Totals } from '@/lib/nutrition';
import { StatusTag } from '@/components/ui/StatusTag';
import { GREEN_FROM, GREEN_TO, rangeOf, ratioOf, score, scoreColor, statusOf, type Mode } from '@/lib/targets';
import type { Profile } from '@/lib/types';

type Key = 'kcal' | 'protein' | 'carbs' | 'fat';

/**
 * Calories and macros eaten vs. the daily targets from Settings. The target is
 * the middle of a range (minimum 90 %, maximum 110 %). The bar runs from 0 to the
 * maximum: it starts red, is green inside the range, and past the maximum stays
 * full with only the number and (on a cut or maintain) the colour changing.
 */
export function MacroBars({ totals, profile, compact }: { totals: Totals; profile: Profile; compact?: boolean }) {
  const t = useTranslations();
  const f = useFmt();
  const mode = (profile.goal ?? 'maintain') as Mode;
  const g = f.ar ? ' غ' : ' g';
  const rows: { key: Key; value: number; goal: number | null; unit: string }[] = [
    { key: 'kcal', value: totals.kcal, goal: profile.kcal_goal, unit: ` ${t('common.kcal')}` },
    { key: 'protein', value: totals.protein_g, goal: profile.protein_goal, unit: g },
    { key: 'carbs', value: totals.carbs_g, goal: profile.carbs_goal, unit: g },
    { key: 'fat', value: totals.fat_g, goal: profile.fat_goal, unit: g },
  ];

  return (
    <div className={compact ? 'space-y-4' : 'space-y-6'}>
      {rows.map((r, i) => {
        const ratio = ratioOf(r.value, r.goal);
        const s = score(ratio, mode);
        const color = scoreColor(s);
        // The bar ends at the maximum (110 % of the target). Going over only changes
        // the number and, on a cut or maintain, the colour. The tick marks the target.
        const scaleMax = GREEN_TO;
        const w = Math.min(ratio / scaleMax, 1) * 100;
        const tickAt = (1 / scaleMax) * 100;
        const zoneFrom = (GREEN_FROM / scaleMax) * 100;
        const zoneTo = 100;
        const range = rangeOf(r.goal);
        const state = s >= 1 ? 'ok' : ratio > 1 ? 'over' : 'under';
        return (
          <div key={r.key}>
            {/* small label + status in words */}
            <div className="flex items-center justify-between gap-2">
              <span className="label">{t(`macros.${r.key}`)}</span>
              <StatusTag status={statusOf(ratio, !!r.goal)} color={color} />
            </div>
            {/* the key number, big */}
            <p className="num mb-2 mt-0.5 flex items-baseline gap-1.5">
              <span className={`font-semibold leading-none text-ink ${compact ? 'text-xl' : 'text-[1.75rem]'}`}>{f.n0(r.value)}</span>
              <span className="text-sm text-muted">{r.goal ? <>/ {f.n0(r.goal)}</> : null}{r.unit}</span>
              {r.goal ? <span className="ms-auto text-sm font-semibold text-muted">{f.n0(ratio * 100)}%</span> : null}
            </p>
            <div className={`relative overflow-hidden rounded-full bg-[rgb(var(--line)/0.08)] ${compact ? 'h-1.5' : 'h-2'}`}
              role="meter" aria-valuemin={0} aria-valuenow={Math.round(ratio * 100)} aria-label={`${t(`macros.${r.key}`)} · ${t(`food.state.${state}`)}`}>
              <motion.div className="absolute inset-y-0 start-0 overflow-hidden rounded-full" style={{ background: color, transition: 'background-color .7s' }}
                initial={{ width: 0 }} animate={{ width: `${w}%` }} transition={{ type: 'spring', stiffness: 70, damping: 18, delay: i * 0.06 }} />
              {r.goal ? <div className="absolute inset-y-0 bg-good/15" style={{ insetInlineStart: `${zoneFrom}%`, width: `${zoneTo - zoneFrom}%` }} aria-hidden /> : null}
              <div className="absolute inset-y-0 w-0.5 bg-ink/40" style={{ insetInlineStart: `${tickAt}%` }} aria-hidden />
            </div>
            {range && (
              <p className="num mt-1 flex justify-between text-[11px] text-muted">
                <span>{t('targets.min')} {f.n0(range.min)}{r.unit}</span>
                <span>{t('targets.max')} {f.n0(range.max)}{r.unit}</span>
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
