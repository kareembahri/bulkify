'use client';
import { motion } from 'framer-motion';
import { Crown, Medal, Trophy } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';
import { Panel, SectionTitle } from '@/components/ui/Panel';
import { EmptyState } from '@/components/ui/States';
import { useExercises } from '@/lib/catalog';
import { useFmt } from '@/lib/format';
import { topLifts } from '@/lib/gym';
import type { Workout } from '@/lib/types';

// First place uses the accent colour, the next two a neutral medal. No gold gradients.
const PODIUM = [
  { text: 'text-accent', icon: Crown },
  { text: 'text-muted', icon: Medal },
  { text: 'text-muted', icon: Medal },
];

/** Leaderboard of the 5 heaviest sets ever: weight × reps, exercise, date and which set it was. */
export function TopLifts({ workouts }: { workouts: Workout[] }) {
  const t = useTranslations();
  const f = useFmt();
  const ex = useExercises();
  const top = useMemo(() => topLifts(workouts, 5), [workouts]);
  return (
    <Panel edge>
      <SectionTitle><span className="inline-flex items-center gap-2"><Trophy className="size-3.5" />{t('progress.topLifts')}</span></SectionTitle>
      {top.length === 0 ? <EmptyState compact icon={Trophy} title={t('progress.noLifts')} hint={t('progress.noLiftsHint')} /> : (
        <ol className="space-y-1.5 sm:space-y-2">
          {top.map((l, i) => {
            const p = PODIUM[i];
            const Icon = p?.icon;
            return (
              <motion.li key={`${l.date}-${l.exercise_id}-${l.set_number}`}
                initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}
                transition={{ duration: 0.25, delay: i * 0.04 }}
                className={`relative flex items-center gap-2.5 overflow-hidden rounded-2xl border p-2.5 sm:gap-3 sm:p-3 ${i === 0 ? 'border-accent/30 bg-accent/[0.05]' : 'border-[rgb(var(--line)/0.08)] bg-[rgb(var(--line)/0.03)]'}`}>
                <div className="relative grid size-9 shrink-0 place-items-center rounded-full sm:size-11">
                  <div className="grid size-full place-items-center rounded-full bg-[rgb(var(--line)/0.06)]">
                    {Icon ? <Icon className={`size-4 sm:size-5 ${p.text}`} /> : <span className="num text-sm font-bold text-muted">{i + 1}</span>}
                  </div>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold sm:text-base">{ex.name(ex.byId.get(l.exercise_id))}</p>
                  <p className="num text-xs text-muted">{f.dayMonthYear(l.date)} · {t('progress.setN', { n: l.set_number })}</p>
                </div>
                <div className="text-end">
                  <p className="num font-display text-xl font-semibold leading-none sm:text-2xl">{f.n1(l.weight_kg)}<span className="text-sm text-muted"> kg</span></p>
                  <p className="num text-xs text-muted">× {l.reps} {t('workout.reps').toLowerCase()}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>
      )}
    </Panel>
  );
}
