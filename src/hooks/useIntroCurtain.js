import { useEffect } from 'react';

export function useIntroCurtain(curtainRef) {
  useEffect(() => {
    const el = curtainRef.current;
    if (!el) return;
    const t1 = setTimeout(() => { el.style.opacity = '0'; }, 380);
    const t2 = setTimeout(() => { el.style.visibility = 'hidden'; }, 1300);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [curtainRef]);
}
