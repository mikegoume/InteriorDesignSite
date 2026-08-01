import { useEffect } from 'react';

export function useSmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = 'ontouchstart' in window;

    let target = window.scrollY;
    let current = window.scrollY;
    let running = false;
    let frameAt = 0;
    let watchRaf;
    let runRaf;

    const maxScroll = () => document.documentElement.scrollHeight - window.innerHeight;

    const scrollToHash = (id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const y = el.getBoundingClientRect().top + window.scrollY - 10;
      window.scrollTo({ top: y, behavior: 'smooth' });
      target = y;
      current = y;
    };

    const onClick = (e) => {
      const a = e.target.closest && e.target.closest('a[href^="#"]');
      if (!a) return;
      const id = (a.getAttribute('href') || '').slice(1);
      if (!id) return;
      e.preventDefault();
      scrollToHash(id);
    };
    document.addEventListener('click', onClick);

    if (reduced || touch) {
      return () => document.removeEventListener('click', onClick);
    }

    const watch = () => {
      frameAt = Date.now();
      watchRaf = requestAnimationFrame(watch);
    };
    watchRaf = requestAnimationFrame(watch);

    const run = () => {
      current += (target - current) * 0.1;
      const done = Math.abs(target - current) < 0.4;
      if (done) {
        current = target;
        running = false;
      }
      window.scrollTo({ top: current, behavior: 'instant' });
      if (!done) runRaf = requestAnimationFrame(run);
    };

    const onWheel = (e) => {
      if (e.ctrlKey) return;
      if (!frameAt || Date.now() - frameAt > 140) {
        target = window.scrollY;
        current = window.scrollY;
        return;
      }
      e.preventDefault();
      target = Math.max(0, Math.min(maxScroll(), target + e.deltaY * 1.05));
      if (!running) {
        running = true;
        runRaf = requestAnimationFrame(run);
      }
    };

    const onSync = () => {
      if (!running) {
        target = window.scrollY;
        current = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onSync, { passive: true });

    return () => {
      document.removeEventListener('click', onClick);
      cancelAnimationFrame(watchRaf);
      cancelAnimationFrame(runRaf);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onSync);
    };
  }, []);
}
