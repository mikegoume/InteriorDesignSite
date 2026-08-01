import { STUDIO_PROCESS } from '../../data/studio';

export default function Process() {
  return (
    <section data-screen-label="Process" style={{ padding: '0 26px 110px' }}>
      <div style={{ textAlign: 'center', marginBottom: 52 }}>
        <h2 data-reveal="" style={{ margin: '0 0 16px', fontWeight: 300, fontSize: 'clamp(24px,2.6vw,40px)', letterSpacing: '0.01em', textTransform: 'uppercase' }}>
          Ξεκάθαρη διαδικασία
        </h2>
        <p data-reveal="" style={{ margin: '0 auto', maxWidth: 400, fontSize: 11, lineHeight: 1.9, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#7A716A' }}>
          Συνεργασία σε κάθε βήμα, από το concept στην υλοποίηση.
        </p>
      </div>
      <div data-reveal="" data-proc-row="" data-resp="proc" style={{ display: 'flex', gap: 16, height: '44vh', minHeight: 330 }}>
        {STUDIO_PROCESS.map((p) => (
          <div key={p.num} data-proc="" style={{ position: 'relative', flex: 1, overflow: 'hidden', transition: 'flex .7s cubic-bezier(.16,1,.3,1)' }}>
            <img src={p.img} alt={p.ph} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
            <div
              style={{
                position: 'absolute',
                inset: 0,
                background: 'linear-gradient(180deg,rgba(28,22,17,0.12) 30%,rgba(28,22,17,0.62) 100%)',
                pointerEvents: 'none',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 18,
                left: 18,
                right: 18,
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-start',
                color: '#F4F0EA',
                fontSize: 9.5,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                pointerEvents: 'none',
              }}
            >
              <span>{p.num}</span>
              <span data-proc-tag="" style={{ opacity: 0, transition: 'opacity .5s ease' }}>
                {p.tag}
              </span>
            </div>
            <div style={{ position: 'absolute', left: 20, right: 20, bottom: 20, color: '#F4F0EA', pointerEvents: 'none' }}>
              <div style={{ fontSize: 15, letterSpacing: '0.1em', textTransform: 'uppercase', marginBottom: 8 }}>{p.title}</div>
              <div
                data-proc-text=""
                style={{
                  fontSize: 10.5,
                  lineHeight: 1.75,
                  color: 'rgba(244,240,234,0.85)',
                  maxWidth: 330,
                  opacity: 0,
                  maxHeight: 0,
                  overflow: 'hidden',
                  transition: 'opacity .5s ease,max-height .6s cubic-bezier(.16,1,.3,1)',
                }}
              >
                {p.text}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
