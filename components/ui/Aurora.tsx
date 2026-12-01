// Background: a plain, flat canvas in the theme's background colour. The old
// moving heart-rate line, glowing waves and coloured light were removed for a
// calmer, professional look. (The name is kept so the layout import still works.)
export function Aurora() {
  return <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-bg" />;
}
