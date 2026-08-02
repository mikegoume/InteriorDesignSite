import { useEffect } from "react";

// Drives the pinned/shrinking hero on the studio homepage: as the tall hero section
// scrolls past, the full-bleed image card shrinks into a rounded card and the side
// detail images slide in, before the section releases into the next one.
export function useHeroPin({
  sectionRef,
  cardRef,
  copyRef,
  scrimRef,
  torchRef,
  sideLRef,
  sideRRef,
}) {
  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    if (!section || !card) return;
    if (window.matchMedia("(max-width: 860px)").matches) return;

    const apply = () => {
      const rect = section.getBoundingClientRect();
      const span = section.offsetHeight - window.innerHeight;
      const raw = Math.max(0, Math.min(1, -rect.top / (span || 1)));
      // shrink finishes at 55% of the pin, side cards land by 78% — the rest of the
      // pin holds the trio centred before the section releases into the next one.
      const p = Math.max(0, Math.min(1, raw / 0.55));
      const eased = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      const sideP = Math.max(0, Math.min(1, (raw - 0.42) / 0.36));
      const narrow = window.innerWidth < 860;

      card.style.width = `${100 - (narrow ? 14 : 46) * eased}%`;
      card.style.height = `${100 - (narrow ? 22 : 36) * eased}%`;
      card.style.borderRadius = `${2 + 4 * eased}px`;

      if (copyRef?.current)
        copyRef.current.style.opacity = String(Math.max(0, 1 - eased * 3));
      if (scrimRef?.current)
        scrimRef.current.style.opacity = String(
          Math.max(0.15, 1 - eased * 1.6),
        );
      if (torchRef?.current)
        torchRef.current.style.opacity = String(Math.max(0, 1 - eased * 3));

      [
        [sideLRef, -1],
        [sideRRef, 1],
      ].forEach(([ref, dir]) => {
        const el = ref?.current;
        if (!el) return;
        el.style.opacity = String(sideP);
        el.style.transform = `translateX(${dir * (1 - sideP) * 70}px)`;
      });
    };

    apply();
    window.addEventListener("scroll", apply, { passive: true });
    window.addEventListener("resize", apply);
    return () => {
      window.removeEventListener("scroll", apply);
      window.removeEventListener("resize", apply);
    };
  }, [sectionRef, cardRef, copyRef, scrimRef, torchRef, sideLRef, sideRRef]);
}
