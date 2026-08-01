import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// React Router doesn't scroll to a URL hash on navigation the way a full page load
// does, so cross-page links like "/studio#contact" would otherwise land at the top.
export function useHashScroll() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.slice(1);
    const t = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 650);
    return () => clearTimeout(t);
  }, [hash]);
}
