import { STUDIO_CTA_IMAGE } from '../../data/studio';

export default function CTABand() {
  return (
    <section data-screen-label="CTA" style={{ padding: '0 26px 110px' }}>
      <div data-reveal="" data-resp="cta" style={{ position: 'relative', aspectRatio: '21/8', minHeight: 340, overflow: 'hidden' }}>
        <img
          src={STUDIO_CTA_IMAGE}
          alt="Ατμοσφαιρική λήψη — εξωτερικός ή ενιαίος χώρος"
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }}
        />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg,rgba(28,22,17,0.6) 0%,rgba(28,22,17,0.12) 60%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: 34, left: 34, color: 'var(--cream)', maxWidth: 480, pointerEvents: 'none' }}>
          <div style={{ fontSize: 'clamp(15px,1.6vw,22px)', letterSpacing: '0.06em', textTransform: 'uppercase', lineHeight: 1.45 }}>
            Ο χώρος πρέπει να μιλάει για τον άνθρωπο που τον ζει.
          </div>
        </div>
        <div style={{ position: 'absolute', right: 34, bottom: 30, display: 'flex', gap: 10 }}>
          <a href="#contact" style={{ padding: '12px 20px', borderRadius: 999, background: 'var(--cream)', color: 'var(--ink-deep)', fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase' }}>
            Κλείστε ραντεβού
          </a>
          <a
            href="#projects"
            style={{ padding: '12px 20px', borderRadius: 999, border: '1px solid rgba(244,240,234,0.6)', color: 'var(--cream)', fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase' }}
          >
            Δείτε τα έργα
          </a>
        </div>
      </div>
    </section>
  );
}
