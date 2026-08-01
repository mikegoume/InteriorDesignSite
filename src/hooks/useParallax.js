import { useEffect } from 'react';

export function useParallax(targetRef) {
  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;
    const section = el.closest('section');

    const apply = () => {
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const p = Math.max(-1, Math.min(1, -rect.top / (section.offsetHeight || 1)));
      el.style.transform = `translateY(${p * 8}%) scale(1.02)`;
    };

    apply();
    window.addEventListener('scroll', apply, { passive: true });
    window.addEventListener('resize', apply);

    return () => {
      window.removeEventListener('scroll', apply);
      window.removeEventListener('resize', apply);
    };
  }, [targetRef]);
}
