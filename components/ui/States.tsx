'use client';
import { CloudOff } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from './Button';

export function Skeleton({ className = '' }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[rgb(var(--line)/0.06)] ${className}`} aria-hidden>
      <div className="absolute inset-0 -translate-x-full animate-shimmer bg-gradient-to-r from-transparent via-[rgb(var(--line)/0.08)] to-transparent" />
    </div>
  );
}

export function PageSkeleton() {
  return (
    <div className="space-y-4" aria-busy="true">
      <Skeleton className="h-10 w-48" />
      <Skeleton className="h-44" />
      <div className="grid grid-cols-2 gap-4"><Skeleton className="h-28" /><Skeleton className="h-28" /></div>
      <Skeleton className="h-24" />
    </div>
  );
}

/**
 * Empty state, the same everywhere: one small grey icon, one short sentence,
 * an optional hint and at most one button. No glow, no motion.
 */
export function EmptyState({ icon: Icon, title, hint, action, compact }: {
  icon: React.ComponentType<{ className?: string }>; title: string; hint?: string; action?: React.ReactNode; compact?: boolean;
}) {
  return (
    <div className={`flex flex-col items-center text-center ${compact ? 'py-6' : 'py-10'}`}>
      <div className="mb-3 grid size-12 place-items-center rounded-full bg-[rgb(var(--line)/0.05)]">
        <Icon className="size-5 text-muted" />
      </div>
      <p className="text-[15px] font-semibold">{title}</p>
      {hint && <p className="mt-1 max-w-xs text-sm text-muted">{hint}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function ErrorState({ onRetry, message }: { onRetry?: () => void; message?: string }) {
  const t = useTranslations();
  return (
    <div className="glass flex flex-col items-center rounded-3xl p-6 text-center">
      <div className="mb-3 grid size-12 place-items-center rounded-full bg-bad/10"><CloudOff className="size-5 text-bad" /></div>
      <p className="text-sm text-muted">{message ?? t('common.loadFailed')}</p>
      {onRetry && <Button className="mt-4" size="sm" onClick={onRetry}>{t('common.retry')}</Button>}
    </div>
  );
}
