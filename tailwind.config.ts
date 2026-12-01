import type { Config } from 'tailwindcss';

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  darkMode: ['selector', '[data-theme="dark"]'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: v('bg'), surface: v('surface'), ink: v('ink'), muted: v('muted'), line: v('line'),
        accent: v('accent'), 'on-accent': v('on-accent'), cyan: v('cyan'), violet: v('violet'),
        bad: v('bad'), good: v('good'), warn: v('warn'),
      },
      fontFamily: {
        display: ['var(--font-display)', 'var(--font-arabic)', 'system-ui', 'sans-serif'],
        sans: ['var(--font-sans)', 'var(--font-arabic)', 'system-ui', 'sans-serif'],
      },
      borderRadius: { '4xl': '2rem' },
      boxShadow: {
        // flat look: a thin outline instead of a glow
        glow: '0 0 0 1px rgb(var(--accent) / .45)',
        'glow-bad': '0 0 0 1px rgb(var(--bad) / .45)',
        lift: '0 4px 16px -8px rgb(0 0 0 / .35)',
      },
      keyframes: {
        shimmer: { '100%': { transform: 'translateX(100%)' } },
      },
      animation: {
        shimmer: 'shimmer 1.6s infinite',
        // glow pulse and breathing were removed for a calmer look
        prglow: 'none',
        breathe: 'none',
      },
    },
  },
  plugins: [],
} satisfies Config;
