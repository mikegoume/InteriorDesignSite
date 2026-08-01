import { useEffect } from 'react';

export function useCustomCursor(ringRef, dotRef, torchRef) {
  useEffect(() => {
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let mx = window.innerWidth / 2;
    let my = window.innerHeight / 2;
    let rx = mx;
    let ry = my;
    let raf;

    const onMove = (e) => {
      mx = e.clientX;
      my = e.clientY;
      dot.style.transform = `translate(${mx}px,${my}px)`;
      ring.style.opacity = '1';
      dot.style.opacity = '1';

      const torch = torchRef?.current;
      let inTorch = false;
      if (torch && parseFloat(torch.style.opacity || '1') > 0.05) {
        const r = torch.getBoundingClientRect();
        inTorch = mx >= r.left && mx <= r.right && my >= r.top && my <= r.bottom;
        if (inTorch) {
          const mask = `radial-gradient(circle 210px at ${mx - r.left}px ${my - r.top}px,transparent 0%,transparent 40%,#000 100%)`;
          torch.style.webkitMaskImage = mask;
          torch.style.maskImage = mask;
        }
      }

      const big = !inTorch && !!(e.target.closest && e.target.closest('a,button,[data-card],[data-exp],[data-proc],img'));
      if (inTorch) ring.style.opacity = '0';
      ring.style.width = big ? '62px' : '34px';
      ring.style.height = big ? '62px' : '34px';
      ring.style.margin = big ? '-31px 0 0 -31px' : '-17px 0 0 -17px';
      ring.style.background = big ? 'rgba(255,255,255,0.14)' : 'transparent';
    };

    const onLeave = () => {
      ring.style.opacity = '0';
      dot.style.opacity = '0';
    };

    const tick = () => {
      rx += (mx - rx) * 0.16;
      ry += (my - ry) * 0.16;
      ring.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    tick();

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, [ringRef, dotRef, torchRef]);
}
