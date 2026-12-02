'use client';
import { Check, ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslations } from 'next-intl';
import type { Status } from '@/lib/targets';

/**
 * Status in words next to a ring or bar ("On target", "Under", "Over"), so it
 * doesn't rely on colour alone. The colour matches the bar or ring.
 */
export function StatusTag({ status, color, className = '' }: { status: Status; color: string; className?: string }) {
  const t = useTranslations();
  if (status === 'none') return null;
  const Icon = status === 'ok' ? Check : status === 'under' ? ChevronDown : ChevronUp;
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-semibold ${className}`} style={{ color }}>
      <Icon className="size-3.5" aria-hidden />
      {t(`status.${status}`)}
    </span>
  );
}
