import { STUDIO_SERVICES } from '../../data/studio';

export default function Services() {
  return (
    <section id="services" data-screen-label="Services" style={{ padding: '100px 26px 110px' }}>
      <div style={{ textAlign: 'center', marginBottom: 60 }}>
        <h2 data-reveal="" style={{ margin: '0 0 16px', fontWeight: 300, fontSize: 'clamp(24px,2.6vw,40px)', letterSpacing: '0.01em', textTransform: 'uppercase' }}>
          Οι υπηρεσίες μας
        </h2>
        <p data-reveal="" style={{ margin: '0 auto', maxWidth: 380, fontSize: 11, lineHeight: 1.9, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#7A716A' }}>
          Από την ιδέα έως την τελευταία λεπτομέρεια.
        </p>
      </div>
      <div data-reveal="">
        {STUDIO_SERVICES.map((s) => (
          <div
            key={s.title}
            data-srow=""
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              padding: '26px 0',
              borderBottom: '1px solid rgba(74,66,59,0.22)',
              transition: 'padding .5s cubic-bezier(.16,1,.3,1)',
            }}
          >
            <div
              data-sthumb=""
              style={{
                width: 0,
                height: 0,
                flexShrink: 0,
                overflow: 'hidden',
                transition: 'width .6s cubic-bezier(.16,1,.3,1),height .6s cubic-bezier(.16,1,.3,1),opacity .5s ease',
                opacity: 0,
              }}
            >
              <div style={{ width: 200, height: 125 }}>
                <img src={s.img} alt={s.ph} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <h3 style={{ margin: '0 0 8px', fontWeight: 300, fontSize: 'clamp(20px,2.1vw,30px)', letterSpacing: '0.005em' }}>{s.title}</h3>
              <p style={{ margin: 0, maxWidth: 560, fontSize: 11.5, lineHeight: 1.8, color: '#7A716A' }}>{s.text}</p>
            </div>
            <a
              href="#contact"
              style={{
                flexShrink: 0,
                width: 32,
                height: 32,
                border: '1px solid rgba(74,66,59,0.4)',
                borderRadius: 999,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 11,
                overflow: 'hidden',
              }}
            >
              <span data-arrow="" style={{ display: 'block' }}>
                ↗
              </span>
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}
