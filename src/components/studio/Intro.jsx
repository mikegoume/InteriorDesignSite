import { STUDIO_INTRO_L_IMAGE, STUDIO_INTRO_R_IMAGE } from '../../data/studio';

export default function Intro() {
  return (
    <section
      id="about"
      data-resp="intro"
      data-screen-label="Intro"
      style={{ padding: '120px 26px 100px', display: 'grid', gridTemplateColumns: '1fr 1.5fr 1fr', alignItems: 'center', gap: 40 }}
    >
      <div data-slide-l="" style={{ aspectRatio: '4/3' }}>
        <img src={STUDIO_INTRO_L_IMAGE} alt="Λεπτομέρεια υφάσματος" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
      <div style={{ textAlign: 'center', padding: '0 20px' }}>
        <h2
          data-reveal=""
          style={{ margin: '0 0 22px', fontWeight: 300, fontSize: 'clamp(24px,2.5vw,38px)', lineHeight: 1.25, letterSpacing: '0.005em', textTransform: 'uppercase' }}
        >
          Διαχρονικοί χώροι
          <br />
          με σκοπό
        </h2>
        <p data-reveal="" style={{ margin: '0 auto', maxWidth: 430, fontSize: 11.5, lineHeight: 1.9, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--ink-soft)' }}>
          Προσφέρουμε ολοκληρωμένες υπηρεσίες διακόσμησης και σχεδιασμού, προσαρμοσμένες στον χώρο και το γούστο σας.
        </p>
      </div>
      <div data-slide-r="" style={{ aspectRatio: '4/5' }}>
        <img src={STUDIO_INTRO_R_IMAGE} alt="Χώρος με φυσικό φως" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
      </div>
    </section>
  );
}
