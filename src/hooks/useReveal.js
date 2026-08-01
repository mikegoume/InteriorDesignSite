import { useEffect } from 'react';

export function useReveal(containerRef) {
  useEffect(() => {
    const root = containerRef?.current || document;
    const show = (el) => el.classList.add('in');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            show(entry.target);
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.01 }
    );

    const selector = '[data-reveal]:not(.in),[data-slide-l]:not(.in),[data-slide-r]:not(.in)';

    const scan = () => {
      root.querySelectorAll(selector).forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.94) show(el);
        else io.observe(el);
      });
    };

    scan();
    window.addEventListener('resize', scan);

    const failsafe = setTimeout(() => {
      root.querySelectorAll(selector).forEach(show);
    }, 1200);

    return () => {
      io.disconnect();
      window.removeEventListener('resize', scan);
      clearTimeout(failsafe);
    };
  }, [containerRef]);
}
