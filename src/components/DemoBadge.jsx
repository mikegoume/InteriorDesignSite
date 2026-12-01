import { BRAND, IS_DEMO } from '../data/brand';

// Small "this is a demo" credit, bottom-right on desktop, in the page flow on mobile
// (see [data-demo-badge] in global.css). Turned off with BRAND.demo.enabled = false.
export default function DemoBadge() {
  if (!IS_DEMO) return null;
  return (
    <a data-demo-badge="" href={BRAND.demo.url} target="_blank" rel="noopener noreferrer">
      {BRAND.demo.label}
    </a>
  );
}
