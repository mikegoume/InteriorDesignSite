import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { useHeroPin } from '../../hooks/useHeroPin';
import { STUDIO_HERO_IMAGE, STUDIO_SIDE_L_IMAGE, STUDIO_SIDE_R_IMAGE } from '../../data/studio';

export default function Hero({ torchRef }) {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const copyRef = useRef(null);
  const scrimRef = useRef(null);
  const sideLRef = useRef(null);
  const sideRRef = useRef(null);

  useHeroPin({ sectionRef, cardRef, copyRef, scrimRef, torchRef, sideLRef, sideRRef });

  return (
    <section id="top" ref={sectionRef} data-resp="hero" data-screen-label="Hero" style={{ position: 'relative', height: '300vh' }}>
      <div
        data-resp="herostick"
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
          padding: '56px 22px 22px',
        }}
      >
        <div id="heroSideL" ref={sideLRef} style={{ position: 'absolute', left: '2.4%', width: '11.5%', aspectRatio: '3/4', opacity: 0 }}>
          <img src={STUDIO_SIDE_L_IMAGE} alt="Λεπτομέρεια" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>
        <div id="heroSideR" ref={sideRRef} style={{ position: 'absolute', right: '2.4%', width: '11.5%', aspectRatio: '3/4', opacity: 0 }}>
          <img src={STUDIO_SIDE_R_IMAGE} alt="Λεπτομέρεια" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
        </div>

        <div id="heroCard" ref={cardRef} style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden', willChange: 'width,height,border-radius' }}>
          <img
            src={STUDIO_HERO_IMAGE}
            alt="Κύρια φωτογραφία — καθιστικό, ζεστό φως"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block', }}
          />
          <div
            id="heroTorch"
            ref={torchRef}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(22,16,11,0.66)',
              pointerEvents: 'none',
              transition: 'opacity .5s ease',
              WebkitMaskImage: 'radial-gradient(circle 200px at 50% 50%,transparent 0%,transparent 42%,#000 100%)',
              maskImage: 'radial-gradient(circle 200px at 50% 50%,transparent 0%,transparent 42%,#000 100%)',
            }}
          />
          <div
            ref={scrimRef}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(180deg,rgba(28,22,17,0.34) 0%,rgba(28,22,17,0.04) 45%,rgba(28,22,17,0.52) 100%)',
              pointerEvents: 'none',
            }}
          />
          <div
            ref={copyRef}
            data-resp="herocopy"
            style={{
              position: 'absolute',
              left: 0,
              right: 0,
              bottom: 0,
              padding: '0 46px 46px',
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: 48,
              color: 'var(--cream)',
              pointerEvents: 'none',
            }}
          >
            <h1 style={{ margin: 0, fontWeight: 300, fontSize: 'clamp(30px,3.6vw,54px)', lineHeight: 1.12, letterSpacing: '-0.01em', maxWidth: 620, textWrap: 'pretty' }}>
              Χώροι που
              <br />
              σας μοιάζουν
            </h1>
            <div style={{ maxWidth: 400, display: 'flex', flexDirection: 'column', gap: 20, alignItems: 'flex-end' }}>
              <p style={{ margin: 0, fontSize: 12, lineHeight: 1.85, textAlign: 'right', color: 'rgba(244,240,234,0.88)' }}>
                Στο studio μας σχεδιάζουμε εσωτερικούς χώρους με φρέσκες ιδέες, προσοχή στη λεπτομέρεια και σεβασμό στον τρόπο που ζείτε.
              </p>
              <div style={{ display: 'flex', gap: 10, pointerEvents: 'auto' }}>
                <Link
                  to="/projects"
                  style={{ padding: '12px 20px', borderRadius: 999, background: 'var(--cream)', color: 'var(--ink-deep)', fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase' }}
                >
                  Δείτε τα έργα
                </Link>
                <a
                  href="#contact"
                  style={{ padding: '12px 20px', borderRadius: 999, border: '1px solid rgba(244,240,234,0.6)', fontSize: 9.5, letterSpacing: '0.16em', textTransform: 'uppercase' }}
                >
                  Κλείστε ραντεβού
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
