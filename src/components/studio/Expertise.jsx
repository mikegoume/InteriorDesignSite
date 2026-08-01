import { STUDIO_EXPERTISE } from '../../data/studio';

export default function Expertise() {
  return (
    <section data-screen-label="Expertise" style={{ padding: '20px 26px 110px' }}>
      <div style={{ textAlign: 'center', marginBottom: 56 }}>
        <h2 data-reveal="" style={{ margin: '0 0 16px', fontWeight: 300, fontSize: 'clamp(24px,2.6vw,40px)', letterSpacing: '0.01em', textTransform: 'uppercase' }}>
          Πού ειδικευόμαστε
        </h2>
        <p data-reveal="" style={{ margin: '0 auto', maxWidth: 400, fontSize: 11, lineHeight: 1.9, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#7A716A' }}>
          Σχεδιάζουμε κατοικίες και επαγγελματικούς χώρους.
        </p>
      </div>
      <div data-resp="exp2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 22 }}>
        {STUDIO_EXPERTISE.map((x) => (
          <div key={x.label} data-exp="" data-reveal="" style={{ position: 'relative', aspectRatio: '16/11', overflow: 'hidden' }}>
            <img src={x.img} alt={x.ph} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <div
              data-exp-scrim=""
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg,rgba(28,22,17,0) 40%,rgba(28,22,17,0.6) 100%)',
                opacity: 1,
                transition: 'opacity .6s ease',
                pointerEvents: 'none',
              }}
            />
            <div
              data-exp-hover=""
              style={{
                position: 'absolute',
                inset: 0,
                background: 'rgba(28,22,17,0.55)',
                opacity: 0,
                transition: 'opacity .6s ease',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                color: '#F4F0EA',
                pointerEvents: 'none',
              }}
            >
              <span style={{ padding: '11px 18px', background: 'rgba(244,240,234,0.92)', color: '#2B2622', borderRadius: 999, fontSize: 11, letterSpacing: '0.04em' }}>
                Δείτε έργα ↗
              </span>
              <div style={{ fontSize: 'clamp(46px,5.6vw,86px)', fontWeight: 200, lineHeight: 1, marginTop: 14 }}>{x.stat}</div>
              <div style={{ fontSize: 11, letterSpacing: '0.14em', textTransform: 'uppercase' }}>{x.statLabel}</div>
            </div>
            <div data-exp-label="" style={{ position: 'absolute', left: 30, bottom: 28, color: '#F4F0EA', transition: 'opacity .5s ease', pointerEvents: 'none' }}>
              <div style={{ fontSize: 'clamp(20px,2.2vw,30px)', letterSpacing: '0.02em', textTransform: 'uppercase', marginBottom: 8 }}>{x.label}</div>
              <div style={{ fontSize: 9.5, letterSpacing: '0.1em', textTransform: 'uppercase', lineHeight: 1.7, color: 'rgba(244,240,234,0.85)', whiteSpace: 'pre-line' }}>
                {x.sub}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
