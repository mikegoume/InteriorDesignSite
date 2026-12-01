import { useRef, useState } from 'react';
import { STUDIO_TESTIMONIALS } from '../../data/studio';
import { BRAND, IS_DEMO } from '../../data/brand';

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const touchStart = useRef({ x: 0, y: 0 });
  const n = STUDIO_TESTIMONIALS.length;
  const pick = (i) => setActive(((i % n) + n) % n);
  const current = STUDIO_TESTIMONIALS[active];

  const onTouchStart = (e) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };
  const onTouchEnd = (e) => {
    const dx = e.changedTouches[0].clientX - touchStart.current.x;
    const dy = e.changedTouches[0].clientY - touchStart.current.y;
    if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) pick(active + (dx < 0 ? 1 : -1));
  };

  return (
    <section data-screen-label="Testimonial" style={{ padding: '0 26px 110px' }}>
      <div style={{ textAlign: 'center', marginBottom: 52 }}>
        {IS_DEMO && (
          <div data-reveal="" data-demo-note="" style={{ marginBottom: 18 }}>
            {BRAND.demo.testimonialsNote}
          </div>
        )}
        <h2 data-reveal="" style={{ margin: '0 0 16px', fontWeight: 300, fontSize: 'clamp(24px,2.6vw,40px)', letterSpacing: '0.01em', textTransform: 'uppercase' }}>
          Τι λένε οι πελάτες μας
        </h2>
        <p data-reveal="" style={{ margin: '0 auto', maxWidth: 400, fontSize: 11, lineHeight: 1.9, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>
          Εμπειρίες από χώρους που μας εμπιστεύτηκαν.
        </p>
      </div>
      <div data-resp="testi" style={{ display: 'grid', gridTemplateColumns: '1.1fr 1fr', gap: 60, alignItems: 'center' }}>
        <div
          data-slide-l=""
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          style={{ position: 'relative', aspectRatio: '16/11', overflow: 'hidden' }}
        >
          {STUDIO_TESTIMONIALS.map((t, i) => (
            <img
              key={t.name}
              src={t.img}
              alt={t.ph}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                opacity: i === active ? 1 : 0,
                transform: i === active ? 'scale(1)' : 'scale(1.05)',
                zIndex: i === active ? 2 : 1,
                transition: 'opacity .85s cubic-bezier(.16,1,.3,1),transform 1.1s cubic-bezier(.16,1,.3,1)',
              }}
            />
          ))}
        </div>
        <div>
          <div>
            <div style={{ letterSpacing: '0.3em', fontSize: 12, color: 'var(--label)', marginBottom: 20 }}>★★★★★</div>
            <h3 style={{ margin: '0 0 20px', fontWeight: 300, fontSize: 'clamp(19px,2vw,27px)', lineHeight: 1.35 }}>{current.title}</h3>
            <p style={{ margin: '0 0 26px', fontSize: 12, lineHeight: 1.95, color: 'var(--ink-soft)', maxWidth: 520 }}>{current.text}</p>
            <div style={{ fontSize: 10.5, letterSpacing: '0.12em', textTransform: 'uppercase', lineHeight: 1.8 }}>
              {current.name}
              <br />
              <span style={{ color: 'var(--label)' }}>{current.role}</span>
            </div>
          </div>
          <div data-tbox-row="" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(132px,1fr))', gap: 10, marginTop: 38 }}>
            {STUDIO_TESTIMONIALS.map((t, i) => (
              <button
                key={t.name}
                data-tbox=""
                data-active={i === active || undefined}
                onClick={() => pick(i)}
                style={{
                  appearance: 'none',
                  textAlign: 'left',
                  background: i === active ? 'rgba(74,66,59,0.06)' : 'transparent',
                  border: '1px solid',
                  borderColor: i === active ? 'rgba(74,66,59,0.4)' : 'rgba(74,66,59,0.18)',
                  borderRadius: 2,
                  padding: '14px 13px 13px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 7,
                  transform: i === active ? 'translateY(-3px)' : 'none',
                  transition: 'background .55s cubic-bezier(.16,1,.3,1),border-color .55s ease,transform .55s cubic-bezier(.16,1,.3,1)',
                  color: 'inherit',
                  font: 'inherit',
                  minWidth: 0,
                }}
              >
                <span style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--ink-faint)' }}>0{i + 1}</span>
                <span style={{ fontSize: 10, letterSpacing: '0.12em', textTransform: 'uppercase', lineHeight: 1.35 }}>{t.name}</span>
                <span style={{ fontSize: 9, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--ink-faint)', lineHeight: 1.4 }}>{t.role}</span>
                <span style={{ display: 'block', height: 1, width: '100%', background: 'rgba(74,66,59,0.16)', position: 'relative', overflow: 'hidden', marginTop: 2 }}>
                  <span
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'var(--ink-strong)',
                      transform: i === active ? 'scaleX(1)' : 'scaleX(0)',
                      transformOrigin: 'left',
                      transition: 'transform .7s cubic-bezier(.16,1,.3,1)',
                    }}
                  />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
