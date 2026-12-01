'use client';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { LoaderCircle } from 'lucide-react';
import { forwardRef } from 'react';
import { tick } from '@/lib/haptics';

type Variant = 'primary' | 'ghost' | 'soft' | 'danger' | 'plain';
type Size = 'sm' | 'md' | 'lg' | 'icon';

const variants: Record<Variant, string> = {
  primary: 'bg-accent text-on-accent font-semibold hover:brightness-105',
  soft: 'bg-[rgb(var(--line)/0.06)] border border-[rgb(var(--line)/0.12)] hover:bg-[rgb(var(--line)/0.1)]',
  ghost: 'hover:bg-[rgb(var(--line)/0.06)]',
  danger: 'bg-bad/10 text-bad border border-bad/30 hover:bg-bad/20',
  plain: '',
};
const sizes: Record<Size, string> = {
  sm: 'h-9 px-3.5 text-sm rounded-xl gap-1.5',
  md: 'h-11 px-5 text-[15px] rounded-2xl gap-2',
  lg: 'h-14 px-6 text-base rounded-2xl gap-2.5',
  icon: 'size-11 rounded-2xl',
};

export type ButtonProps = Omit<HTMLMotionProps<'button'>, 'children'> & {
  variant?: Variant; size?: Size; loading?: boolean; children?: React.ReactNode;
};

/** Button with a light press and a haptic tick. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'soft', size = 'md', loading, className = '', children, disabled, onClick, onPointerDown, type = 'button', ...rest }, ref,
) {
  const off = disabled || loading;
  return (
    <motion.button
      ref={ref}
      type={type}
      whileTap={off ? undefined : { scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 600, damping: 28 }}
      disabled={off}
      onPointerDown={onPointerDown}
      onClick={(e) => { tick(); onClick?.(e); }}
      className={`relative isolate inline-flex select-none items-center justify-center overflow-hidden whitespace-nowrap transition-[background,filter,opacity,box-shadow] disabled:cursor-not-allowed disabled:opacity-40 ${variants[variant]} ${sizes[size]} ${className}`}
      {...rest}
    >
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : children}
    </motion.button>
  );
});
